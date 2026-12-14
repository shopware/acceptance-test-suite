import { test, expect } from "../src/index";

test.describe("AdminPage with an expired session", () => {
    // Both tests have to run in the same worker, because the session is shared per worker.
    test.describe.configure({ mode: "serial" });

    test("The session of the worker loses its token", async ({ AdminSession }) => {
        // The Administration keeps its token in a cookie that expires with the token.
        await AdminSession.context.clearCookies();

        expect(await AdminSession.context.cookies()).toHaveLength(0);
    });

    test("AdminPage logs in again", async ({ AdminPage, AdminSession }) => {
        expect(new URL(AdminPage.url()).hash).not.toContain("login");
        await expect(AdminPage.getByText(`${AdminSession.user.firstName} ${AdminSession.user.lastName}`).first()).toBeVisible();
    });
});
