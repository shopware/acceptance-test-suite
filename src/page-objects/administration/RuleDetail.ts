import type { Page, Locator } from "playwright-core";
import type { PageObject } from "../../types/PageObject";
import { RuleCreate } from "./RuleCreate";
import type { HelperFixtureTypes } from "../../fixtures/HelperFixtures";
import { satisfies } from "compare-versions";
import { translate } from "../../services/LanguageHelper";

export class RuleDetail extends RuleCreate implements PageObject {
    public readonly contentView: Locator;
    public readonly shippingMethodAvailabilityRulesCard: Locator;
    public readonly shippingMethodAvailabilityRulesCardLink: Locator;
    public readonly shippingMethodAvailabilityRulesCardTable: Locator;
    public readonly shippingMethodAvailabilityRulesCardEmptyState: Locator;
    public readonly shippingMethodAvailabilityRulesCardSearchField: Locator;
    public readonly taxProviderRulesCard: Locator;
    public readonly taxProviderRulesCardEmptyState: Locator;
    public readonly paymentMethodsAvailabilityRulesCard: Locator;
    public readonly paymentMethodsAvailabilityRulesCardEmptyState: Locator;
    public readonly paymentMethodsAvailabilityRulesCardLink: Locator;
    public readonly promotionOrderRulesCard: Locator;
    public readonly promotionOrderRulesCardEmptyState: Locator;
    public readonly promotionCustomerRulesCard: Locator;
    public readonly promotionCustomerRulesCardEmptyState: Locator;
    public readonly promotionCartRulesCard: Locator;
    public readonly promotionCartRulesCardEmptyState: Locator;
    public readonly assignmentModal: Locator;
    public readonly assignmentModalAddButton: Locator;
    public readonly assignmentModalSearchField: Locator;
    public readonly conditionSelectField: Locator;
    public readonly conditionLineItemGoodsTotalOperator: Locator;
    public readonly conditionLineItemGoodsTotalValue: Locator;
    public readonly conditionDateRangeOperator: Locator;
    public readonly conditionDateRangeDateFieldFirst: Locator;
    public readonly conditionDateRangeDateFieldSecond: Locator;
    public readonly conditionCustomerSurnameOperator: Locator;
    public readonly conditionCustomerSurnameValue: Locator;
    public readonly conditionCartLineItemTaxationMatchOperator: Locator;
    public readonly conditionCartLineItemTaxationOperator: Locator;
    public readonly conditionCartLineItemTaxationValue: Locator;
    public readonly conditionTimeRangeValueFirst: Locator;
    public readonly conditionTimeRangeValueSecond: Locator;
    public readonly conditionOrderCreatedByAdminValue: Locator;
    public readonly conditionLineItemGoodsTotalFilter: Locator;
    public readonly conditionFilterModal: Locator;
    public readonly conditionCartLineItemInStockOperator: Locator;
    public readonly conditionCartLineItemInStockValue: Locator;
    public readonly conditionFilterModalCloseButtonX: Locator;
    public readonly conditionORContainer: Locator;
    public readonly adminMenuAvatar: Locator;
    public readonly conditionDateRangeUseTimeOperator: Locator | undefined;
    public readonly conditionDateRangeTimezoneOperator: Locator | undefined;

    constructor(page: Page, instanceMeta: HelperFixtureTypes["InstanceMeta"]) {
        super(page, instanceMeta);
        this.contentView = page.locator(".sw-desktop__content");
        this.shippingMethodAvailabilityRulesCard = page.locator(".sw-settings-rule-detail-assignments__card-shipping_method_availability_rule");
        this.shippingMethodAvailabilityRulesCardLink = this.shippingMethodAvailabilityRulesCard.getByRole("link");
        this.shippingMethodAvailabilityRulesCardTable = page.locator(".sw-settings-rule-detail-assignments__entity-listing-shipping_method_availability_rule");
        if (satisfies(instanceMeta.version, "<6.7.3")) {
            this.shippingMethodAvailabilityRulesCardEmptyState = this.shippingMethodAvailabilityRulesCard.getByRole("alert");
        } else {
            this.shippingMethodAvailabilityRulesCardEmptyState = this.shippingMethodAvailabilityRulesCard.getByRole("heading", {
                name: translate("administration:rule:text.ruleNotInUse"),
                level: 2,
            });
        }
        this.shippingMethodAvailabilityRulesCardSearchField = this.shippingMethodAvailabilityRulesCard.getByRole("textbox");
        this.taxProviderRulesCard = page.locator(".sw-settings-rule-detail-assignments__card-tax_provider");
        if (satisfies(instanceMeta.version, "<6.7.3")) {
            this.taxProviderRulesCardEmptyState = this.taxProviderRulesCard.getByRole("alert");
        } else {
            this.taxProviderRulesCardEmptyState = this.taxProviderRulesCard.getByRole("heading", { name: translate("administration:rule:text.ruleNotInUse"), level: 2 });
        }
        this.paymentMethodsAvailabilityRulesCard = page.locator(".sw-settings-rule-detail-assignments__card-payment_method");
        if (satisfies(instanceMeta.version, "<6.7.3")) {
            this.paymentMethodsAvailabilityRulesCardEmptyState = this.paymentMethodsAvailabilityRulesCard.getByRole("alert");
        } else {
            this.paymentMethodsAvailabilityRulesCardEmptyState = this.paymentMethodsAvailabilityRulesCard.getByRole("heading", {
                name: translate("administration:rule:text.ruleNotInUse"),
                level: 2,
            });
        }
        this.paymentMethodsAvailabilityRulesCardLink = page.locator(".sw-settings-rule-detail-assignments__card-payment_method").getByRole("link");
        this.promotionOrderRulesCard = page.locator(".sw-settings-rule-detail-assignments__card-promotion_order_rule");
        if (satisfies(instanceMeta.version, "<6.7.3")) {
            this.promotionOrderRulesCardEmptyState = this.promotionOrderRulesCard.getByRole("alert");
        } else {
            this.promotionOrderRulesCardEmptyState = this.promotionOrderRulesCard.getByRole("heading", { name: translate("administration:rule:text.ruleNotInUse"), level: 2 });
        }
        this.promotionCustomerRulesCard = page.locator(".sw-settings-rule-detail-assignments__card-promotion_customer_rule");
        if (satisfies(instanceMeta.version, "<6.7.3")) {
            this.promotionCustomerRulesCardEmptyState = this.promotionCustomerRulesCard.getByRole("alert");
        } else {
            this.promotionCustomerRulesCardEmptyState = this.promotionCustomerRulesCard.getByRole("heading", {
                name: translate("administration:rule:text.ruleNotInUse"),
                level: 2,
            });
        }
        this.promotionCartRulesCard = page.locator(".sw-settings-rule-detail-assignments__card-promotion_cart_rule");
        if (satisfies(instanceMeta.version, "<6.7.3")) {
            this.promotionCartRulesCardEmptyState = this.promotionCartRulesCard.getByRole("alert");
        } else {
            this.promotionCartRulesCardEmptyState = this.promotionCartRulesCard.getByRole("heading", { name: translate("administration:rule:text.ruleNotInUse"), level: 2 });
        }
        this.assignmentModal = page.locator(".sw-settings-rule-add-assignment-modal");
        this.assignmentModalSearchField = this.assignmentModal.getByRole("textbox");
        this.adminMenuAvatar = page.locator(".sw-admin-menu__avatar");
        this.conditionSelectField = page.locator(".sw-condition-tree").locator(".sw-condition-type-select");
        this.conditionLineItemGoodsTotalOperator = page.locator(".sw-condition-line-item-goods-total").locator(".sw-single-select__selection-text");
        this.conditionLineItemGoodsTotalValue = page.locator(".sw-condition-line-item-goods-total").getByRole("textbox");
        this.conditionLineItemGoodsTotalFilter = page.locator(".sw-condition-line-item-goods-total__filter").getByRole("button");
        this.conditionDateRangeOperator = page.locator(".sw-condition-date-range").locator(".sw-single-select__selection-text");

        if (satisfies(instanceMeta.version, ">=6.7.6")) {
            this.conditionDateRangeUseTimeOperator = page.locator(".sw-condition-date-range__use-time").locator(".sw-single-select__selection-text");
            this.conditionDateRangeTimezoneOperator = page.locator(".sw-condition-date-range__timezone").locator(".sw-single-select__selection-text");
        }

        if (satisfies(instanceMeta.version, "<6.7.3")) {
            this.conditionDateRangeDateFieldFirst = page.locator(".sw-condition-date-range").locator(".flatpickr-input").first();
            this.conditionDateRangeDateFieldSecond = page.locator(".sw-condition-date-range").locator(".flatpickr-input").last();
        } else {
            this.conditionDateRangeDateFieldFirst = page.locator(".mt-datepicker__wrapper").locator(".dp__input").first();
            this.conditionDateRangeDateFieldSecond = page.locator(".mt-datepicker__wrapper").locator(".dp__input").nth(1);
        }
        this.conditionCustomerSurnameOperator = page.locator(".sw-condition__condition-type-customerLastName").locator(".sw-single-select__selection-text");
        this.conditionCustomerSurnameValue = page.locator(".sw-condition__condition-type-customerLastName").getByRole("textbox");
        this.conditionCartLineItemTaxationMatchOperator = page.locator(".sw-condition-base-line-item__matches-all");
        this.conditionCartLineItemTaxationOperator = page.locator(".sw-condition__condition-type-cartLineItemTaxation").locator(".sw-single-select__selection-text");
        this.conditionCartLineItemTaxationValue = page.locator(".sw-condition__condition-type-cartLineItemTaxation").locator(".sw-select-selection-list__item");

        // Accept both components: SaaS runs trunk code while it still reports the last released version.
        const legacyTimeRangeFields = page.locator(".sw-condition-time-range").getByRole("textbox");
        const genericTimeRangeFields = page.locator(".sw-condition__condition-type-timeRange").getByRole("textbox");
        this.conditionTimeRangeValueFirst = legacyTimeRangeFields.first().or(genericTimeRangeFields.first());
        // The generic condition has a third textbox for the time zone.
        this.conditionTimeRangeValueSecond = legacyTimeRangeFields.last().or(genericTimeRangeFields.nth(1));

        if (satisfies(instanceMeta.version, "<6.7.4.1")) {
            this.conditionOrderCreatedByAdminValue = page.locator(".sw-condition__condition-type-orderCreatedByAdmin").locator(".sw-select__selection");
        } else {
            this.conditionOrderCreatedByAdminValue = page.locator(".sw-condition__condition-type-orderCreatedByAdmin").locator(".mt-select-selection-list__input");
        }
        this.conditionFilterModal = page.locator(".sw-modal__header").getByText(translate("administration:rule:text.filter"));
        this.conditionFilterModalCloseButtonX = page.locator(".sw-modal__header").getByRole("button");
        if (satisfies(instanceMeta.version, "<6.7.10.0")) {
            this.conditionCartLineItemInStockOperator = page.locator(".sw-condition__condition-type-cartLineItemStock").locator(".sw-single-select__selection-text");
            this.conditionCartLineItemInStockValue = page.locator(".sw-condition__condition-type-cartLineItemStock").getByRole("textbox");
        } else {
            this.conditionCartLineItemInStockOperator = page.locator(".sw-condition__condition-type-cartLineItemActualStock").locator(".sw-single-select__selection-text");
            this.conditionCartLineItemInStockValue = page.locator(".sw-condition__condition-type-cartLineItemActualStock").getByRole("textbox");
        }
        if (satisfies(instanceMeta.version, "<6.7")) {
            this.assignmentModalAddButton = this.assignmentModal.locator(".sw-button--primary").getByText(translate("administration:rule:buttons.add"));
        } else {
            this.assignmentModalAddButton = this.assignmentModal.locator(".mt-button--primary").getByText(translate("administration:rule:buttons.add"));
        }
        this.conditionORContainer = page.locator(".sw-condition-or-container");
    }

    async getEntityCard(cardLocator: Locator): Promise<Record<string, Locator>> {
        return {
            addAssignmentButton: cardLocator.getByText(translate("administration:rule:buttons.addAssignment")),
        };
    }

    url(ruleId?: string, tabName = "base") {
        return `#/sw/settings/rule/detail/${ruleId}/${tabName}`;
    }
}
