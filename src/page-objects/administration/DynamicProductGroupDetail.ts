import type { Locator, Page } from "playwright-core";
import type { PageObject } from "../../types/PageObject";
import { translate } from "../../services/LanguageHelper";
import { satisfies } from "compare-versions";
import type { HelperFixtureTypes } from "../../fixtures/HelperFixtures";

export class DynamicProductGroupDetail implements PageObject {
    public readonly page: Page;
    public readonly nameInput: Locator;
    public readonly productSelection: Locator;
    public readonly productInput: Locator;
    public readonly saveButton: Locator;
    public readonly detailUrl = /#\/sw\/product\/stream\/detail\/[0-9a-f]{32}(?:\?.*)?$/;

    constructor(page: Page, instanceMeta: HelperFixtureTypes["InstanceMeta"]) {
        this.page = page;
        const name = translate("administration:dynamicProductGroup:name");
        let conditions: Locator;
        if (satisfies(instanceMeta.version, "<6.7")) {
            // Shopware 6.6 puts the required marker in the label and doesn't expose its cards as articles.
            this.nameInput = page.getByRole("textbox", { name: `${name} *`, exact: true });
            conditions = page.locator(".sw-product-stream-detail__condition_container");
        } else {
            this.nameInput = page.getByRole("textbox", { name, exact: true });
            conditions = page.getByRole("article", { name: translate("administration:dynamicProductGroup:conditions"), exact: true });
        }
        // The search input is zero-width until its select expands, so click the selection first.
        this.productSelection = conditions.locator(".sw-entity-single-select__selection");
        this.productInput = conditions.locator(".sw-entity-single-select__selection-input");
        this.saveButton = page.getByRole("button", { name: translate("administration:dynamicProductGroup:save"), exact: true });
    }

    url(dynamicProductGroupId?: string) {
        return dynamicProductGroupId ? `#/sw/product/stream/detail/${dynamicProductGroupId}` : "#/sw/product/stream/create";
    }

    productOption(name: string) {
        return this.page
            .locator(".sw-select-result-list__content")
            .getByRole("listitem")
            .filter({ has: this.page.getByText(name, { exact: true }) });
    }
}
