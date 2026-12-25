import { test as base } from "@playwright/test";
import type { Task } from "../../../types/Task";
import type { FixtureTypes } from "../../../types/FixtureTypes";
import type { Product } from "../../../types/ShopwareTypes";

export const CreateDynamicProductGroup = base.extend<
    {
        CreateDynamicProductGroup: Task<[name: string, product: Pick<Product, "name" | "productNumber">]>;
    },
    FixtureTypes
>({
    CreateDynamicProductGroup: async ({ ShopAdmin, AdminDynamicProductGroupDetail, TestDataService }, use) => {
        const task = (name: string, product: Pick<Product, "name" | "productNumber">) => {
            return async function CreateDynamicProductGroup() {
                // The create page replaces its entity once the product custom fields load, which clears an earlier name.
                // Shopware 6.7.17 and later load them from custom-field, older versions from custom-field-set.
                const customFieldsLoaded = ShopAdmin.page.waitForResponse((response) => {
                    const request = response.request();
                    const path = new URL(response.url()).pathname;
                    if (request.method() !== "POST" || !/\/api\/search\/custom-field(-set)?$/.test(path)) {
                        return false;
                    }
                    const filters = (request.postDataJSON() as { filter?: { field?: string; value?: unknown }[] } | null)?.filter ?? [];
                    return filters.some((filter) => filter.field?.endsWith("relations.entityName") && filter.value === "product");
                });
                await ShopAdmin.goesTo(AdminDynamicProductGroupDetail.url());
                ShopAdmin.expects((await customFieldsLoaded).ok()).toBeTruthy();
                await ShopAdmin.fillsIn(AdminDynamicProductGroupDetail.nameInput, name);
                // New groups start with the platform's "Product is equal to" condition.
                await AdminDynamicProductGroupDetail.productSelection.click();
                await ShopAdmin.fillsIn(AdminDynamicProductGroupDetail.productInput, product.productNumber);
                await AdminDynamicProductGroupDetail.productOption(product.name).click();
                await ShopAdmin.expects(AdminDynamicProductGroupDetail.nameInput).toHaveValue(name);
                await ShopAdmin.presses(AdminDynamicProductGroupDetail.saveButton);
                await ShopAdmin.expects(ShopAdmin.page).toHaveURL(AdminDynamicProductGroupDetail.detailUrl);

                const dynamicProductGroupId = new URL(ShopAdmin.page.url()).hash.split("/").at(-1)!.split("?")[0];
                TestDataService.addCreatedRecord("product_stream", dynamicProductGroupId);
            };
        };

        await use(task);
    },
});
