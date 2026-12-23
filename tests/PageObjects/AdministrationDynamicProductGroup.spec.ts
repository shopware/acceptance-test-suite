import { test } from "../../src";

test("Dynamic product group - Create page", async ({ ShopAdmin, AdminDynamicProductGroupDetail }) => {
    await ShopAdmin.goesTo(AdminDynamicProductGroupDetail.url());
    await ShopAdmin.expects(AdminDynamicProductGroupDetail.nameInput).toBeVisible();
    await ShopAdmin.expects(AdminDynamicProductGroupDetail.productSelection).toBeVisible();
    await ShopAdmin.expects(AdminDynamicProductGroupDetail.saveButton).toBeVisible();
});

test("Dynamic product group - Create with a product condition", async ({ ShopAdmin, TestDataService, IdProvider, AdminDynamicProductGroupDetail, CreateDynamicProductGroup }) => {
    const product = await TestDataService.createBasicProduct();
    const name = `Dynamic product group ${IdProvider.getIdPair().uuid}`;

    await ShopAdmin.attemptsTo(CreateDynamicProductGroup(name, product));

    await ShopAdmin.expects(AdminDynamicProductGroupDetail.nameInput).toHaveValue(name);
    await ShopAdmin.expects(AdminDynamicProductGroupDetail.productSelection).toContainText(product.name);
});
