import { test as base, expect } from "@playwright/test";
import type { Page, BrowserContext } from "playwright-core";
import type { FixtureTypes } from "../types/FixtureTypes";
import type { User } from "../types/ShopwareTypes";
import { isThemeCompiled } from "../services/ShopInfo";
import { clearDelayedCache } from "../services/Cache";
import { createNewAdminPageContext, hideSymfonyToolbarOnReload, loginToAdministration } from "../services/AdminLoginHelper";
import { LanguageHelper, setCurrentContext, translate } from "../services/LanguageHelper";
import { getLocale } from "../services/ShopwareDataHelpers";

/** Reserved so the fixture fails with its own message before Playwright's generic fixture timeout. */
const THEME_SETUP_SAFETY_MARGIN = 15_000;

/** Attempts for the theme assign request while the shop answers with a server error. */
const THEME_ASSIGN_MAX_ATTEMPTS = 5;

/** Attempts for the admin user creation while the shop answers with a server error. */
const USER_CREATE_MAX_ATTEMPTS = 5;

export interface AdminSession {
    context: BrowserContext;
    user: User;
}

export interface PageContextTypes {
    AdminSession: AdminSession;
    AdminPage: Page;
    StorefrontPage: Page;
    InstallPage: Page;
    page: Page;
    context: BrowserContext;
}

type PageContextWorkerFixtures = Pick<FixtureTypes, "AdminSession" | "IdProvider" | "AdminApiContext" | "SalesChannelBaseConfig" | "storefrontTarget">;

export const test = base.extend<Omit<FixtureTypes, "AdminSession">, PageContextWorkerFixtures>({
    AdminSession: [
        async ({ IdProvider, AdminApiContext, SalesChannelBaseConfig, browser, storefrontTarget }, use) => {
            if (storefrontTarget.mode === "existing")
                throw new Error("AdminSession provisions an Admin user and is unavailable in existing storefront mode. Use a separate generated project for Administration tests.");
            const { id, uuid } = IdProvider.getIdPair();

            const adminUser: User = {
                id: uuid,
                username: `admin_${id}`,
                firstName: `${id} admin`,
                lastName: `${id} admin`,
                localeId: SalesChannelBaseConfig.currentLocaleId,
                email: `admin_${id}@example.com`,
                timeZone: "Europe/Berlin",
                password: "shopware",
                admin: true,
            };

            // Creating a user revokes its refresh tokens, and on MariaDB that delete can fail (HTTP 500, error 1020)
            // while other workers log in. The conflict rolls back the insert, so retry server errors with a short backoff.
            let response = await AdminApiContext.post("user", { data: adminUser });
            for (let attempt = 1; attempt < USER_CREATE_MAX_ATTEMPTS && response.status() >= 500; attempt++) {
                console.warn(`[Warning] Creating admin user ${adminUser.username} failed with HTTP ${response.status()} (attempt ${attempt}), retrying: ${(await response.text()).slice(0, 500)}`);
                await new Promise((resolve) => setTimeout(resolve, 250 * 2 ** (attempt - 1)));
                response = await AdminApiContext.post("user", { data: adminUser });
            }

            if (!response.ok()) {
                throw new Error(`Creating admin user ${adminUser.username} failed with HTTP ${response.status()}: ${(await response.text()).slice(0, 500)}`);
            }

            // Log in through the UI once per worker. Tests get fresh pages within this
            // authenticated context instead of repeating the expensive admin login.
            const loginPage = await loginToAdministration(await createNewAdminPageContext(browser, SalesChannelBaseConfig), adminUser, AdminApiContext);
            const context = loginPage.context();
            await loginPage.close();

            await use({ context, user: adminUser });

            await context.close();

            // Cleanup created user
            await AdminApiContext.delete(`user/${uuid}`);
        },
        { scope: "worker" },
    ],

    AdminPage: async ({ AdminSession, AdminApiContext, CustomTranslationResources }, use) => {
        const locale = getLocale();
        const languageHelper = await LanguageHelper.createInstance(locale, CustomTranslationResources);

        // A new page within the shared worker context reuses the session and the browser
        // cache, but still gives every test an isolated DOM and JavaScript world.
        const page = await AdminSession.context.newPage();
        hideSymfonyToolbarOnReload(page);

        LanguageHelper.setForContext(page.context() as unknown as Record<string, unknown>, languageHelper);
        setCurrentContext(page.context() as unknown as Record<string, unknown>);

        await page.goto("./");

        // The Administration only renews its token while one of its pages is open. When the worker ran without
        // one for longer than the token lives (10 minutes by default), the session is gone and the login page shows.
        const userName = page.getByText(AdminSession.user.firstName + " " + AdminSession.user.lastName).first();
        const loginButton = page.getByRole("button", { name: translate("administration:login:loginButton"), exact: true });
        await expect(userName.or(loginButton)).toBeVisible({ timeout: 60000 });
        if (await loginButton.isVisible()) {
            await loginToAdministration(page, AdminSession.user, AdminApiContext);
        }

        await page.waitForURL((url) => url.hash.startsWith("#/") && !url.hash.startsWith("#/login"));
        await expect(userName).toBeVisible({ timeout: 60000 });
        await expect(page.locator(".sw-skeleton")).toHaveCount(0);

        await use(page);
        await page.close();
        setCurrentContext(null);
    },

    StorefrontPage: async (
        {
            DefaultSalesChannel,
            SalesChannelBaseConfig,
            browser,
            AdminApiContext,
            StoreApiContext,
            ExistingStorefront,
            CustomTranslationResources,
            contextOptions,
            httpCredentials,
            userAgent,
        },
        use
    ) => {
        const { url, salesChannel } = DefaultSalesChannel;
        const locale = ExistingStorefront?.language.translationCode.code ?? getLocale();
        if (ExistingStorefront) LanguageHelper.assertSupportedLanguage(locale, CustomTranslationResources);
        const languageHelper = await LanguageHelper.createInstance(locale, CustomTranslationResources);

        const context = await browser.newContext({
            ...(ExistingStorefront ? { ...contextOptions, httpCredentials, userAgent } : {}),
            baseURL: url,
            locale,
            extraHTTPHeaders: { ...(ExistingStorefront ? contextOptions.extraHTTPHeaders : {}), "Accept-Language": locale },
        });

        LanguageHelper.setForContext(context as unknown as Record<string, unknown>, languageHelper);

        // Set context for this execution thread
        setCurrentContext(context as unknown as Record<string, unknown>);

        try {
            let page;
            if (!ExistingStorefront && !(await isThemeCompiled(StoreApiContext, DefaultSalesChannel.url))) {
                base.slow();

                // One deadline for assigning and compiling the theme, inside the (tripled) test timeout.
                const deadline = Date.now() + (base.info().timeout || 180_000) - THEME_SETUP_SAFETY_MARGIN;
                const assignUrl = `./_action/theme/${SalesChannelBaseConfig.defaultThemeId}/assign/${salesChannel.id}`;

                // Parallel workers can cause transient server errors during theme assignment.
                let response = await AdminApiContext.post(assignUrl);
                for (let attempt = 1; attempt < THEME_ASSIGN_MAX_ATTEMPTS && response.status() >= 500 && Date.now() < deadline; attempt++) {
                    console.warn(
                        `[Warning] Theme assign for sales channel ${salesChannel.id} failed with HTTP ${response.status()} (attempt ${attempt}), retrying: ${(await response.text()).slice(0, 500)}`
                    );
                    await new Promise((resolve) => setTimeout(resolve, 2_000 * attempt));
                    response = await AdminApiContext.post(assignUrl);
                }
                if (!response.ok()) {
                    throw new Error(`Theme assign for sales channel ${salesChannel.id} failed with HTTP ${response.status()}: ${(await response.text()).slice(0, 500)}`);
                }
                await clearDelayedCache(AdminApiContext);
                page = await context.newPage();

                // Compilation may finish after assignment on any deployment type.
                await expect
                    .poll(
                        async () => {
                            const compiled = await isThemeCompiled(StoreApiContext, DefaultSalesChannel.url);
                            if (!compiled) await clearDelayedCache(AdminApiContext);
                            return compiled;
                        },
                        {
                            intervals: [4000],
                            timeout: Math.max(1, deadline - Date.now()),
                            message: `Theme for sales channel ${salesChannel.id} is still not compiled within the test timeout (${DefaultSalesChannel.url}).`,
                        }
                    )
                    .toBe(true);
            } else {
                page = await context.newPage();
            }

            await page.goto("./", { waitUntil: "load" });

            await use(page);

            await page.close();
        } finally {
            setCurrentContext(null);
            await context.close();
        }
    },

    // A page without an admin or storefront session, for the web installer of a shop that is not installed yet.
    // shopware/shopware's Install acceptance project uses it.
    InstallPage: async ({ browser, CustomTranslationResources }, use) => {
        const locale = getLocale();
        const languageHelper = await LanguageHelper.createInstance(locale, CustomTranslationResources);

        const context = await browser.newContext({
            baseURL: process.env["APP_URL"],
            locale,
            extraHTTPHeaders: { "Accept-Language": locale },
        });

        LanguageHelper.setForContext(context as unknown as Record<string, unknown>, languageHelper);
        setCurrentContext(context as unknown as Record<string, unknown>);

        const page = await context.newPage();

        await use(page);
        await page.close();
        setCurrentContext(null);
        await context.close();
    },

    page: async ({ AdminPage }, use) => {
        await use(AdminPage);
    },

    context: async ({ AdminPage }, use) => {
        await use(AdminPage.context());
    },
});
