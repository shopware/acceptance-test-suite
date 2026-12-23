import type { Locator, Page } from "playwright-core";
import type { PageObject } from "../../types/PageObject";
import { translate } from "../../services/LanguageHelper";

export class DynamicProductGroupDetail implements PageObject {
    public readonly page: Page;
    public readonly nameInput: Locator;
    public readonly productSelection: Locator;
    public readonly productInput: Locator;
    public readonly saveButton: Locator;
    public readonly detailUrl = /#\/sw\/product\/stream\/detail\/[0-9a-f]{32}(?:\?.*)?$/;

    constructor(page: Page) {
        this.page = page;
        this.nameInput = page.getByRole("textbox", { name: translate("administration:dynamicProductGroup:name"), exact: true });
        const conditions = page.getByRole("article", { name: translate("administration:dynamicProductGroup:conditions"), exact: true });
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
