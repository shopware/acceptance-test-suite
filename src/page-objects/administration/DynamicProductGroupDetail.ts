import type { Locator, Page } from "playwright-core";
import type { PageObject } from "../../types/PageObject";
import { translate } from "../../services/LanguageHelper";

export class DynamicProductGroupDetail implements PageObject {
    public readonly page: Page;
    public readonly nameInput: Locator;
    public readonly productInput: Locator;
    public readonly saveButton: Locator;
    public readonly detailUrl = /#\/sw\/product\/stream\/detail\/[0-9a-f]{32}(?:\?.*)?$/;

    constructor(page: Page) {
        this.page = page;
        this.nameInput = page.getByRole("textbox", { name: translate("administration:dynamicProductGroup:name"), exact: true });
        this.productInput = page.getByRole("article", { name: translate("administration:dynamicProductGroup:conditions"), exact: true }).getByRole("textbox");
        this.saveButton = page.getByRole("button", { name: translate("administration:dynamicProductGroup:save"), exact: true });
    }

    url(dynamicProductGroupId?: string) {
        return dynamicProductGroupId ? `#/sw/product/stream/detail/${dynamicProductGroupId}` : "#/sw/product/stream/create";
    }

    productOption(name: string) {
        return this.page.getByRole("listitem").filter({ has: this.page.getByText(name, { exact: true }) });
    }
}
