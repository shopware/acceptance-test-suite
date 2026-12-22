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
                await ShopAdmin.goesTo(AdminDynamicProductGroupDetail.url());
                await ShopAdmin.fillsIn(AdminDynamicProductGroupDetail.nameInput, name);
                // New groups start with the platform's "Product is equal to" condition.
                await AdminDynamicProductGroupDetail.productSelection.click();
                await ShopAdmin.fillsIn(AdminDynamicProductGroupDetail.productInput, product.productNumber);
                await AdminDynamicProductGroupDetail.productOption(product.name).click();
                await ShopAdmin.presses(AdminDynamicProductGroupDetail.saveButton);
                await ShopAdmin.expects(ShopAdmin.page).toHaveURL(AdminDynamicProductGroupDetail.detailUrl);

                const dynamicProductGroupId = new URL(ShopAdmin.page.url()).hash.split("/").at(-1)!.split("?")[0];
                TestDataService.addCreatedRecord("product_stream", dynamicProductGroupId);
            };
        };

        await use(task);
    },
});
