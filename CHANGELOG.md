# Changelog

## [12.28.3](https://github.com/shopware/acceptance-test-suite/compare/v12.28.2...v12.28.3) (2026-12-23)


### Bug Fixes

* log the admin session in again when its token expired ([#761](https://github.com/shopware/acceptance-test-suite/issues/761)) ([6c81e37](https://github.com/shopware/acceptance-test-suite/commit/6c81e37022b65902f837226e03b69dec65b9e470))
* **page-objects:** find the rule time range fields in both components ([#767](https://github.com/shopware/acceptance-test-suite/issues/767)) ([722f685](https://github.com/shopware/acceptance-test-suite/commit/722f685e0a52a96c546fa9c8af1d99258e6f9f36))
* replaced outdated Bootstrap 4 class selector ([#764](https://github.com/shopware/acceptance-test-suite/issues/764)) ([aea50b0](https://github.com/shopware/acceptance-test-suite/commit/aea50b01c180ec934582fef1be9b9556c8f0054e))

## [12.28.2](https://github.com/shopware/acceptance-test-suite/compare/v12.28.1...v12.28.2) (2026-12-15)


### Bug Fixes

* **page-objects:** accept the Meteor radio ids on the customer group page ([#759](https://github.com/shopware/acceptance-test-suite/issues/759)) ([2971d0a](https://github.com/shopware/acceptance-test-suite/commit/2971d0a65d13d7ffaa666a2996a4197fa87ebd8e))
* **storefront:** accept the "Buy now" label on the order button ([#757](https://github.com/shopware/acceptance-test-suite/issues/757)) ([ad47274](https://github.com/shopware/acceptance-test-suite/commit/ad47274bffa35ab72c4fdd3d2944784dd829d5f4))
* update time range selectors for the generic rule condition ([#762](https://github.com/shopware/acceptance-test-suite/issues/762)) ([d741b02](https://github.com/shopware/acceptance-test-suite/commit/d741b02c9e6694e742b7d1e956a92bf3e429b61a))

## [12.28.1](https://github.com/shopware/acceptance-test-suite/compare/v12.28.0...v12.28.1) (2026-12-01)


### Bug Fixes

* **deps:** restore Dependabot npm updates and use ranges for runtime dependencies ([#754](https://github.com/shopware/acceptance-test-suite/issues/754)) ([2643ab9](https://github.com/shopware/acceptance-test-suite/commit/2643ab92524eb5f2967a1d9a335ca7973d15ada7))

## [12.28.0](https://github.com/shopware/acceptance-test-suite/compare/v12.27.0...v12.28.0) (2026-11-25)


### Features

* add product document support for acceptance tests ([#751](https://github.com/shopware/acceptance-test-suite/issues/751)) ([115fa6a](https://github.com/shopware/acceptance-test-suite/commit/115fa6a8969a89e79582c0ed971e494f2e9e9297))

## [12.27.0](https://github.com/shopware/acceptance-test-suite/compare/v12.26.0...v12.27.0) (2026-11-20)


### Features

* support existing storefront sales channels ([#741](https://github.com/shopware/acceptance-test-suite/issues/741)) ([7dda091](https://github.com/shopware/acceptance-test-suite/commit/7dda09197978a1aebb0b8fb8ca624b776bd90377))


### Bug Fixes

* assert locators are visible before proceeding with Checkout tasks ([#748](https://github.com/shopware/acceptance-test-suite/issues/748)) ([89f1468](https://github.com/shopware/acceptance-test-suite/commit/89f146847db7fb0de5e2e758f09ea5ef548ab7e9))
* **fixtures:** give each shard its own worker-derived ids ([#740](https://github.com/shopware/acceptance-test-suite/issues/740)) ([7804984](https://github.com/shopware/acceptance-test-suite/commit/78049849f3f406813f60cc2b300e5f7b61947a83))
* retry the admin user creation in AdminSession on server errors ([#739](https://github.com/shopware/acceptance-test-suite/issues/739)) ([0c34340](https://github.com/shopware/acceptance-test-suite/commit/0c343406dac1fde9fa7c93767289d50a065dbb4f))

## [12.26.0](https://github.com/shopware/acceptance-test-suite/compare/v12.25.0...v12.26.0) (2026-11-05)


### Features

* add duplicate product listing locator and task ([#744](https://github.com/shopware/acceptance-test-suite/issues/744)) ([04a8a91](https://github.com/shopware/acceptance-test-suite/commit/04a8a91b4a6e0ad497ded50814e4e9ee428c9aaa))


### Bug Fixes

* delete rules in a separate cleanup sync and assert the final sync ([#745](https://github.com/shopware/acceptance-test-suite/issues/745)) ([86147d9](https://github.com/shopware/acceptance-test-suite/commit/86147d9e5d51f67e7a124d393f0000e14657a6b0))
* **page-objects:** disambiguate custom field creation action ([#742](https://github.com/shopware/acceptance-test-suite/issues/742)) ([1bf9f1a](https://github.com/shopware/acceptance-test-suite/commit/1bf9f1a140d82f9864be790a27f8a62f582be46b))

## [12.25.0](https://github.com/shopware/acceptance-test-suite/compare/v12.24.1...v12.25.0) (2026-10-22)


### Features

* Wishlist locators for cookie consent and listing items ([#737](https://github.com/shopware/acceptance-test-suite/issues/737)) ([4a6c6df](https://github.com/shopware/acceptance-test-suite/commit/4a6c6df24286eefc6a1f3b22e9f8359ca23df8d8))

## [12.24.1](https://github.com/shopware/acceptance-test-suite/compare/v12.24.0...v12.24.1) (2026-10-19)


### Bug Fixes

* delete order documents before deleting created orders in cleanup ([#735](https://github.com/shopware/acceptance-test-suite/issues/735)) ([4334504](https://github.com/shopware/acceptance-test-suite/commit/4334504c51ddc40aa6fb48eaef96c23c93f1a244))

## [12.24.0](https://github.com/shopware/acceptance-test-suite/compare/v12.23.2...v12.24.0) (2026-10-19)


### Features

* create landing page and assign layout ([#732](https://github.com/shopware/acceptance-test-suite/issues/732)) ([560a48a](https://github.com/shopware/acceptance-test-suite/commit/560a48a4180b951473918f3e056b0f7b65041649))


### Bug Fixes

* **fixtures:** fail fast when the theme assign fails in StorefrontPage ([#727](https://github.com/shopware/acceptance-test-suite/issues/727)) ([9c1f6a9](https://github.com/shopware/acceptance-test-suite/commit/9c1f6a90bc7550cfcf84afa1176445e9610b12aa))
* **page-objects:** scope customer group request banner locator ([#728](https://github.com/shopware/acceptance-test-suite/issues/728)) ([edc0ffe](https://github.com/shopware/acceptance-test-suite/commit/edc0ffe5a9a16380ff1a365efc01aaade15ce7d1))

## [12.23.2](https://github.com/shopware/acceptance-test-suite/compare/v12.23.1...v12.23.2) (2026-10-16)


### Bug Fixes

* add an author to the default product review ([#731](https://github.com/shopware/acceptance-test-suite/issues/731)) ([f35d58d](https://github.com/shopware/acceptance-test-suite/commit/f35d58ddfd9a89bb41198485b064b3602224ff3d))

## [12.23.1](https://github.com/shopware/acceptance-test-suite/compare/v12.23.0...v12.23.1) (2026-10-15)


### Bug Fixes

* relax Playwright peerDependencies from exact pin to caret range ([#729](https://github.com/shopware/acceptance-test-suite/issues/729)) ([83a7715](https://github.com/shopware/acceptance-test-suite/commit/83a7715422201e8ff2fe410a5c93253544c022e6))

## [12.23.0](https://github.com/shopware/acceptance-test-suite/compare/v12.22.1...v12.23.0) (2026-10-14)


### Features

* **product:** add administration product CRUD page objects and tasks ([#707](https://github.com/shopware/acceptance-test-suite/issues/707)) ([9e52ed4](https://github.com/shopware/acceptance-test-suite/commit/9e52ed49bce2fa9d1e00b501ac899dc92385c0cb))

## [12.22.1](https://github.com/shopware/acceptance-test-suite/compare/v12.22.0...v12.22.1) (2026-10-13)


### Bug Fixes

* support Meteor editor in customer group create view ([#724](https://github.com/shopware/acceptance-test-suite/issues/724)) ([eb14a91](https://github.com/shopware/acceptance-test-suite/commit/eb14a917575a9e20b43ea725617114aa51257272))

## [12.22.0](https://github.com/shopware/acceptance-test-suite/compare/v12.21.3...v12.22.0) (2026-10-08)


### Features

* **page-objects:** add customer group tax display and price basis radio locators ([#706](https://github.com/shopware/acceptance-test-suite/issues/706)) ([f6ad054](https://github.com/shopware/acceptance-test-suite/commit/f6ad0540ad361a1e59761ece4a27921663bcb6f2))


### Bug Fixes

* **flow:** wait for tag search responses in CreateFlow tag modal and BulkEditProducts tag step ([#721](https://github.com/shopware/acceptance-test-suite/issues/721)) ([53269e2](https://github.com/shopware/acceptance-test-suite/commit/53269e2504ef177c61e4204cfe92a186bdaf0f5c))

## [12.21.3](https://github.com/shopware/acceptance-test-suite/compare/v12.21.2...v12.21.3) (2026-10-02)


### Bug Fixes

* **ci:** only repeat changed spec files in the test workflow ([#717](https://github.com/shopware/acceptance-test-suite/issues/717)) ([5b38ae7](https://github.com/shopware/acceptance-test-suite/commit/5b38ae77026ff8a487d8b03d7a7d235f96068a75))
* **flow:** retry create-flow navigation when router push is swallowed ([#716](https://github.com/shopware/acceptance-test-suite/issues/716)) ([f1a2e34](https://github.com/shopware/acceptance-test-suite/commit/f1a2e34b0f88ba8e9ff9389bfdcd5105834cd7f1))

## [12.21.2](https://github.com/shopware/acceptance-test-suite/compare/v12.21.1...v12.21.2) (2026-09-29)


### Bug Fixes

* **order:** update order state selectors for order details polish ([#714](https://github.com/shopware/acceptance-test-suite/issues/714)) ([aa3ac4b](https://github.com/shopware/acceptance-test-suite/commit/aa3ac4baf1ce1ac9278a2cc015c66c4588c70b2b))

## [12.21.1](https://github.com/shopware/acceptance-test-suite/compare/v12.21.0...v12.21.1) (2026-09-28)


### Bug Fixes

* **bulk-edit:** update customer custom-field selectors for mt-tabs ([#708](https://github.com/shopware/acceptance-test-suite/issues/708)) ([44d0202](https://github.com/shopware/acceptance-test-suite/commit/44d0202366c980c31f301825d6d1223bd78931a2))

## [12.21.0](https://github.com/shopware/acceptance-test-suite/compare/v12.20.1...v12.21.0) (2026-09-25)


### Features

* add the create newsletter recipient request ([#648](https://github.com/shopware/acceptance-test-suite/issues/648)) ([8cf5970](https://github.com/shopware/acceptance-test-suite/commit/8cf597068f429d8f8a55a152855b29190e17796b))


### Bug Fixes

* **customer:** scope the bulk edit language select and match exactly ([#711](https://github.com/shopware/acceptance-test-suite/issues/711)) ([35bcecc](https://github.com/shopware/acceptance-test-suite/commit/35bceccc8bd3116ea90bb9e723bab38a2b7f842b))

## [12.20.1](https://github.com/shopware/acceptance-test-suite/compare/v12.20.0...v12.20.1) (2026-09-15)


### Bug Fixes

* **flow:** wait for createFlowButton to be enabled before navigating ([#703](https://github.com/shopware/acceptance-test-suite/issues/703)) ([fd838c0](https://github.com/shopware/acceptance-test-suite/commit/fd838c0479ea2d8d2df41a0fa6d8abf497d73299))
* **frw:** match meteor popover locator; add SelectExtensionCategory task ([#702](https://github.com/shopware/acceptance-test-suite/issues/702)) ([9962906](https://github.com/shopware/acceptance-test-suite/commit/99629063723fc5a83ab0205c72af3391b708081f))

## [12.20.0](https://github.com/shopware/acceptance-test-suite/compare/v12.19.0...v12.20.0) (2026-09-10)


### Features

* add consumer facing agent skill ([#695](https://github.com/shopware/acceptance-test-suite/issues/695)) ([ab0e8c8](https://github.com/shopware/acceptance-test-suite/commit/ab0e8c8dece320074f0dbd20455f4a48c88b8a1a))
* add optional boolean to selectsRadioButton for exact string matching ([#682](https://github.com/shopware/acceptance-test-suite/issues/682)) ([5aa2fb0](https://github.com/shopware/acceptance-test-suite/commit/5aa2fb0bf9d5b563e9933063e8b2f70ca5bc9763))


### Bug Fixes

* **flow:** make CreateFlow tag select robust to a large tag catalog ([#699](https://github.com/shopware/acceptance-test-suite/issues/699)) ([edea18e](https://github.com/shopware/acceptance-test-suite/commit/edea18eae4ce3ac3493e4e6229c33882b1c4a4eb))
* **flow:** use mt-tabs locators for flow detail tabs behind v6.8.0.0 ([#698](https://github.com/shopware/acceptance-test-suite/issues/698)) ([913392b](https://github.com/shopware/acceptance-test-suite/commit/913392b5d7b0087b8da6757a1aee2d6fbd1368ec))

## [12.19.0](https://github.com/shopware/acceptance-test-suite/compare/v12.18.3...v12.19.0) (2026-09-01)


### Features

* update playwright to 1.62.1 ([#687](https://github.com/shopware/acceptance-test-suite/issues/687)) ([273a8f5](https://github.com/shopware/acceptance-test-suite/commit/273a8f536b0b18a6b56784cd15c02e2e051ce04b))

## [12.18.3](https://github.com/shopware/acceptance-test-suite/compare/v12.18.2...v12.18.3) (2026-08-31)


### Bug Fixes

* assign domain currencies to sales channels ([#691](https://github.com/shopware/acceptance-test-suite/issues/691)) ([062d4f7](https://github.com/shopware/acceptance-test-suite/commit/062d4f7e147d0f0080dd7724de89a190f4fadf31))
* use pw role-based selector for assignToSelectionList   ([#693](https://github.com/shopware/acceptance-test-suite/issues/693)) ([5f713eb](https://github.com/shopware/acceptance-test-suite/commit/5f713ebe0bdc164fcc37ad2d6dfd71548a740dee))

## [12.18.2](https://github.com/shopware/acceptance-test-suite/compare/v12.18.1...v12.18.2) (2026-08-27)


### Bug Fixes

* scope LayoutCreate backButton to the wizard container ([#688](https://github.com/shopware/acceptance-test-suite/issues/688)) ([8421f0b](https://github.com/shopware/acceptance-test-suite/commit/8421f0bfe9830994eebd5f36a4e0e9ff317e6b4c))

## [12.18.1](https://github.com/shopware/acceptance-test-suite/compare/v12.18.0...v12.18.1) (2026-08-26)


### Bug Fixes

* expand admin sidebar via the store action, not a localStorage key ([#685](https://github.com/shopware/acceptance-test-suite/issues/685)) ([1592df1](https://github.com/shopware/acceptance-test-suite/commit/1592df110b10e3b8ac1d74f75b38f64fb0fe4dad))

## [12.18.0](https://github.com/shopware/acceptance-test-suite/compare/v12.17.0...v12.18.0) (2026-08-25)


### Features

* add expandAdminMenu visual test helper ([#684](https://github.com/shopware/acceptance-test-suite/issues/684)) ([04a5980](https://github.com/shopware/acceptance-test-suite/commit/04a598098c0b6cd7ded7636b50488572664dd111))
* add function to set primary order references ([#678](https://github.com/shopware/acceptance-test-suite/issues/678)) ([799f8a7](https://github.com/shopware/acceptance-test-suite/commit/799f8a75f50ecf734454a9321e2411f51a6594da))


### Bug Fixes

* **flow:** wait for flow-actions.json before opening action select ([#680](https://github.com/shopware/acceptance-test-suite/issues/680)) ([446a1e0](https://github.com/shopware/acceptance-test-suite/commit/446a1e0660948378105dff62896d5e5acd42a16b))

## [12.17.0](https://github.com/shopware/acceptance-test-suite/compare/v12.16.0...v12.17.0) (2026-08-13)


### Features

* add adminMenuAutomation locator to admin menu page object ([#675](https://github.com/shopware/acceptance-test-suite/issues/675)) ([26003e7](https://github.com/shopware/acceptance-test-suite/commit/26003e77c4ace8828d3e51b0f071a14d0707c097))

## [12.16.0](https://github.com/shopware/acceptance-test-suite/compare/v12.15.1...v12.16.0) (2026-08-07)


### Features

* add task SelectProductReviewOption ([#669](https://github.com/shopware/acceptance-test-suite/issues/669)) ([8331055](https://github.com/shopware/acceptance-test-suite/commit/83310553fa6062a38f6c9fc4cf11c4c337d51d8c))
* EU guarantee label  ([#673](https://github.com/shopware/acceptance-test-suite/issues/673)) ([844c5ce](https://github.com/shopware/acceptance-test-suite/commit/844c5ce10d444618ec737a165b548e731f30ed36))

## [12.15.1](https://github.com/shopware/acceptance-test-suite/compare/v12.15.0...v12.15.1) (2026-08-04)


### Bug Fixes

* adjust sidebar locator for product list layout in admin ([#670](https://github.com/shopware/acceptance-test-suite/issues/670)) ([8be3686](https://github.com/shopware/acceptance-test-suite/commit/8be368663a081a74e74e6c84be047dc14341c426))
* resolve price before opening cart offcanvas ([#668](https://github.com/shopware/acceptance-test-suite/issues/668)) ([58ae563](https://github.com/shopware/acceptance-test-suite/commit/58ae563e48560ff4446d69b38f1ba7eeae9370e1))

## [12.15.0](https://github.com/shopware/acceptance-test-suite/compare/v12.14.1...v12.15.0) (2026-07-31)


### Features

* reuse one admin session per worker ([#666](https://github.com/shopware/acceptance-test-suite/issues/666)) ([d754212](https://github.com/shopware/acceptance-test-suite/commit/d7542123a29b55cb5f1557a3298400151c6a1388))


### Bug Fixes

* expose is-download state from createDigitalProduct for 6.5/6.6 detection ([#665](https://github.com/shopware/acceptance-test-suite/issues/665)) ([17d58ca](https://github.com/shopware/acceptance-test-suite/commit/17d58ca510bdee9d6eed468d8ed05b68fad58ef1))

## [12.14.1](https://github.com/shopware/acceptance-test-suite/compare/v12.14.0...v12.14.1) (2026-07-27)


### Bug Fixes

* **checkout:** await terms section render in ConfirmTermsAndConditions ([#664](https://github.com/shopware/acceptance-test-suite/issues/664)) ([04991d9](https://github.com/shopware/acceptance-test-suite/commit/04991d9e06dee04b14d4e1737d46f4ecfebaf509))
* default digital products to maxPurchase 1 and assert quantity selector visibility ([#662](https://github.com/shopware/acceptance-test-suite/issues/662)) ([d4603a3](https://github.com/shopware/acceptance-test-suite/commit/d4603a3ea252b614d5f4aeb9e0284efb5b0393bb))

## [12.14.0](https://github.com/shopware/acceptance-test-suite/compare/v12.13.4...v12.14.0) (2026-07-24)


### Features

* **checkout:** support auto-confirmed terms on checkout confirm page ([#659](https://github.com/shopware/acceptance-test-suite/issues/659)) ([339aecf](https://github.com/shopware/acceptance-test-suite/commit/339aecfee8cbf4625eaccd4366129735b4646ca0))


### Bug Fixes

* locale-aware customer setup in DefaultSalesChannel ([#656](https://github.com/shopware/acceptance-test-suite/issues/656)) ([ae76e67](https://github.com/shopware/acceptance-test-suite/commit/ae76e672e77c889421cf95a6040717475ca4b49c))

## [12.13.4](https://github.com/shopware/acceptance-test-suite/compare/v12.13.3...v12.13.4) (2026-07-21)


### Bug Fixes

* set type: 'digital' in createDigitalProduct ([#655](https://github.com/shopware/acceptance-test-suite/issues/655)) ([f16e2bc](https://github.com/shopware/acceptance-test-suite/commit/f16e2bc0870b9eb268ca92fc3e1835ef4f622a46))

## [12.13.3](https://github.com/shopware/acceptance-test-suite/compare/v12.13.2...v12.13.3) (2026-06-22)


### Bug Fixes

* **bulk-edit:** select customer bulk-edit tags via filtered search with retry ([#650](https://github.com/shopware/acceptance-test-suite/issues/650)) ([16a7fbb](https://github.com/shopware/acceptance-test-suite/commit/16a7fbb51ed043f6b6775eb72ab8c2f406d0d00c))
* declare @playwright/test as peerDependency to avoid duplicate playwright-core ([#649](https://github.com/shopware/acceptance-test-suite/issues/649)) ([b66ed34](https://github.com/shopware/acceptance-test-suite/commit/b66ed344038653e00c8572017518dfe204108846))

## [12.13.2](https://github.com/shopware/acceptance-test-suite/compare/v12.13.1...v12.13.2) (2026-06-19)


### Bug Fixes

* **acceptance:** PricingAndDiscountsForBundles strict-mode locator ([#645](https://github.com/shopware/acceptance-test-suite/issues/645)) ([bd109ee](https://github.com/shopware/acceptance-test-suite/commit/bd109eef104a606b86b204534fbd4e197255ac1b))
* **bulk-edit:** wait for save spinner before asserting customer bulk-edit success ([#646](https://github.com/shopware/acceptance-test-suite/issues/646)) ([48e3738](https://github.com/shopware/acceptance-test-suite/commit/48e3738bc06341158e65052f4734b63d3c62a2bb))

## [12.13.1](https://github.com/shopware/acceptance-test-suite/compare/v12.13.0...v12.13.1) (2026-06-11)


### Bug Fixes

* **deps:** update i18next to 26.3.1 ([#643](https://github.com/shopware/acceptance-test-suite/issues/643)) ([bb8081a](https://github.com/shopware/acceptance-test-suite/commit/bb8081a2946abf533abc9c03aa6d9fe76e61bd81))

## [12.13.0](https://github.com/shopware/acceptance-test-suite/compare/v12.12.1...v12.13.0) (2026-06-03)


### Features

* expose PaaS instance metadata ([#640](https://github.com/shopware/acceptance-test-suite/issues/640)) ([f1f5579](https://github.com/shopware/acceptance-test-suite/commit/f1f5579b93c533ba3600b211177400cccf9f03b8))

## [12.12.1](https://github.com/shopware/acceptance-test-suite/compare/v12.12.0...v12.12.1) (2026-05-27)


### Bug Fixes

* use instance status as saas test ([#638](https://github.com/shopware/acceptance-test-suite/issues/638)) ([5906c54](https://github.com/shopware/acceptance-test-suite/commit/5906c54ff8b4953a427aa91bcad5341677665e7f))

## [12.12.0](https://github.com/shopware/acceptance-test-suite/compare/v12.11.0...v12.12.0) (2026-05-27)


### Features

* update playwright to 1.60.0 ([#636](https://github.com/shopware/acceptance-test-suite/issues/636)) ([3c8f3c8](https://github.com/shopware/acceptance-test-suite/commit/3c8f3c8ec5e60fd4e3451425298d569c69dfc75a))

## [12.11.0](https://github.com/shopware/acceptance-test-suite/compare/v12.10.2...v12.11.0) (2026-05-13)


### Features

* add AccountOrderEdit page ([#634](https://github.com/shopware/acceptance-test-suite/issues/634)) ([063b327](https://github.com/shopware/acceptance-test-suite/commit/063b327dcab1fd338d9677f5cc574bb7a8e22cf5))

## [12.10.2](https://github.com/shopware/acceptance-test-suite/compare/v12.10.1...v12.10.2) (2026-05-06)


### Bug Fixes

* dismisses the storefront cookie banner when it appears ([#631](https://github.com/shopware/acceptance-test-suite/issues/631)) ([784607a](https://github.com/shopware/acceptance-test-suite/commit/784607a175258b9bbe023d82d1c6c3198857e933))
* version switch regression ([#633](https://github.com/shopware/acceptance-test-suite/issues/633)) ([1bfa2a3](https://github.com/shopware/acceptance-test-suite/commit/1bfa2a316c246d45d563be8fa8de944513f1e69d))

## [12.10.1](https://github.com/shopware/acceptance-test-suite/compare/v12.10.0...v12.10.1) (2026-04-24)


### Bug Fixes

* update uuid dependency ([#629](https://github.com/shopware/acceptance-test-suite/issues/629)) ([1613e74](https://github.com/shopware/acceptance-test-suite/commit/1613e749f9ecf1a3ab07a95b9be81a355f6e5f50))

## [12.10.0](https://github.com/shopware/acceptance-test-suite/compare/v12.9.0...v12.10.0) (2026-04-21)


### Features

* Helper - Add helper to support upload image from admin pages ([#625](https://github.com/shopware/acceptance-test-suite/issues/625)) ([e45e127](https://github.com/shopware/acceptance-test-suite/commit/e45e1276d676a2bee22c107f7d3b55c55fc229ed))
* product analytics data sharing consent modal page object ([#527](https://github.com/shopware/acceptance-test-suite/issues/527)) ([14d9d2a](https://github.com/shopware/acceptance-test-suite/commit/14d9d2a4b40ae1a12f3d85993a7481c755548198))
* TestDataService - Get payment method by distinguishable name ([#622](https://github.com/shopware/acceptance-test-suite/issues/622)) ([813606a](https://github.com/shopware/acceptance-test-suite/commit/813606ac2868e8d2ecc46329a61f1c616627d80b))


### Bug Fixes

* tax price locator account order ([#617](https://github.com/shopware/acceptance-test-suite/issues/617)) ([3fc6adf](https://github.com/shopware/acceptance-test-suite/commit/3fc6adfc8f68c4035b48ec7d309ff9d03cdc1f9a))

## [12.9.0](https://github.com/shopware/acceptance-test-suite/compare/v12.8.4...v12.9.0) (2026-04-14)


### Features

* add createSolidColorImage and createMediaPNGSolid for visual tests ([#619](https://github.com/shopware/acceptance-test-suite/issues/619)) ([543d3eb](https://github.com/shopware/acceptance-test-suite/commit/543d3eb3d36a4f9bdd72a46e359c62e41e44b9aa))


### Bug Fixes

* update flow name for getFlowId ([#620](https://github.com/shopware/acceptance-test-suite/issues/620)) ([0ea4a1f](https://github.com/shopware/acceptance-test-suite/commit/0ea4a1ff9b6deec2d0b79f440f3e7cb789a8c772))
* use stable selector for storefront registration submit button ([#614](https://github.com/shopware/acceptance-test-suite/issues/614)) ([0ed5944](https://github.com/shopware/acceptance-test-suite/commit/0ed59445d3c98411ec3c08d3e9003a0d5fc1e944))

## [12.8.4](https://github.com/shopware/acceptance-test-suite/compare/v12.8.3...v12.8.4) (2026-04-08)


### Bug Fixes

* cart line item stock rule selector ([#615](https://github.com/shopware/acceptance-test-suite/issues/615)) ([25efc3e](https://github.com/shopware/acceptance-test-suite/commit/25efc3e02b0e7c76ad4e25437eaff5abcd1c3554))

## [12.8.3](https://github.com/shopware/acceptance-test-suite/compare/v12.8.2...v12.8.3) (2026-03-19)


### Bug Fixes

* change wrong tax snippet in storefront order history ([#611](https://github.com/shopware/acceptance-test-suite/issues/611)) ([0faebc1](https://github.com/shopware/acceptance-test-suite/commit/0faebc1afcdc2450426f202b50017c9090c7d10a))

## [12.8.2](https://github.com/shopware/acceptance-test-suite/compare/v12.8.1...v12.8.2) (2026-03-17)


### Bug Fixes

* broken docs link ([#609](https://github.com/shopware/acceptance-test-suite/issues/609)) ([8bf7f49](https://github.com/shopware/acceptance-test-suite/commit/8bf7f4916f24aaf24b6949e0ee03eac38a434a50))

## [12.8.1](https://github.com/shopware/acceptance-test-suite/compare/v12.8.0...v12.8.1) (2026-03-16)


### Bug Fixes

* locator for header cart button ([#607](https://github.com/shopware/acceptance-test-suite/issues/607)) ([cbf63a8](https://github.com/shopware/acceptance-test-suite/commit/cbf63a8ab345d424b539589797d9be5699c16c54))

## [12.8.0](https://github.com/shopware/acceptance-test-suite/compare/v12.7.1...v12.8.0) (2026-03-06)

### Features

- add document pdf locators ([#601](https://github.com/shopware/acceptance-test-suite/issues/601)) ([2986d0c](https://github.com/shopware/acceptance-test-suite/commit/2986d0cae9c7e2f14380f667723aa8d64dd90725))

## [12.7.1](https://github.com/shopware/acceptance-test-suite/compare/v12.7.0...v12.7.1) (2026-03-06)

### Bug Fixes

- add cart total to header page object ([#602](https://github.com/shopware/acceptance-test-suite/issues/602)) ([eecaccd](https://github.com/shopware/acceptance-test-suite/commit/eecaccdce73935ba8c23c220ab6da9838f1993a5))

## [12.7.0](https://github.com/shopware/acceptance-test-suite/compare/v12.6.1...v12.7.0) (2026-03-05)

### Features

- add additional locators on storefront address page ([#591](https://github.com/shopware/acceptance-test-suite/issues/591)) ([42bf0c4](https://github.com/shopware/acceptance-test-suite/commit/42bf0c435af025df14e8404f47b77c60577a78d6))

## [12.6.1](https://github.com/shopware/acceptance-test-suite/compare/v12.6.0...v12.6.1) (2026-02-26)

### Bug Fixes

- proper re-export of playwright types ([#594](https://github.com/shopware/acceptance-test-suite/issues/594)) ([70d0619](https://github.com/shopware/acceptance-test-suite/commit/70d06197b039c1aca777e21fb24ae4031b9ecd90))

## [12.6.0](https://github.com/shopware/acceptance-test-suite/compare/v12.5.0...v12.6.0) (2026-02-24)

### Features

- add enable check in accessability check ([#587](https://github.com/shopware/acceptance-test-suite/issues/587)) ([417153b](https://github.com/shopware/acceptance-test-suite/commit/417153b81b774d4661d8d50b5af41cac3f4a0b9b))

### Bug Fixes

- add param to refresh opensearch when clearing the cache ([#590](https://github.com/shopware/acceptance-test-suite/issues/590)) ([e3204e2](https://github.com/shopware/acceptance-test-suite/commit/e3204e29876505e4d4897e06f318c1cac995a916))
- more timeout so make task more stable ([#589](https://github.com/shopware/acceptance-test-suite/issues/589)) ([f72d903](https://github.com/shopware/acceptance-test-suite/commit/f72d9030a4c2adfa0fac798a42d2e6fcf8978ace))

## [12.5.0](https://github.com/shopware/acceptance-test-suite/compare/v12.4.3...v12.5.0) (2026-02-12)

### Features

- add oxfmt formatter ([#577](https://github.com/shopware/acceptance-test-suite/issues/577)) ([42dfa25](https://github.com/shopware/acceptance-test-suite/commit/42dfa2516116991e81a9ce27942d77530fcb233f))

### Bug Fixes

- documents ats ([#582](https://github.com/shopware/acceptance-test-suite/issues/582)) ([35297ba](https://github.com/shopware/acceptance-test-suite/commit/35297ba0e10d31bb4ed6a9f77d1303ffda3828b5))
- flaky saas test ([#580](https://github.com/shopware/acceptance-test-suite/issues/580)) ([c7e4e8a](https://github.com/shopware/acceptance-test-suite/commit/c7e4e8a6755fd0c8f498a21e9ad08019cd75ee0b))

## [12.4.3](https://github.com/shopware/acceptance-test-suite/compare/v12.4.2...v12.4.3) (2026-02-03)

### Bug Fixes

- Add exact match check to Admin Log in button ([#568](https://github.com/shopware/acceptance-test-suite/issues/568)) ([1bfe6d9](https://github.com/shopware/acceptance-test-suite/commit/1bfe6d90f05cfeaa87eca1553652246b8252e6ac))

## [12.4.2](https://github.com/shopware/acceptance-test-suite/compare/v12.4.1...v12.4.2) (2026-01-07)

### Bug Fixes

- remove unnecessary scroll function calls ([#565](https://github.com/shopware/acceptance-test-suite/issues/565)) ([b8983be](https://github.com/shopware/acceptance-test-suite/commit/b8983bee934798ca6681e7f2258a9eadb706b77c))
- use scrollIntoViewIfNeeded() in a11y_checks ([#563](https://github.com/shopware/acceptance-test-suite/issues/563)) ([68a49c2](https://github.com/shopware/acceptance-test-suite/commit/68a49c21226a1b8da804404e70ed6af186f6cf0a))

## [12.4.1](https://github.com/shopware/acceptance-test-suite/compare/v12.4.0...v12.4.1) (2026-01-06)

### Bug Fixes

- refactor Actor.selectsRadioButton function ([#562](https://github.com/shopware/acceptance-test-suite/issues/562)) ([4dabe71](https://github.com/shopware/acceptance-test-suite/commit/4dabe711f5e7668d2f9eb60e32a2b8c0a8c4e198))
- use StoreApiContext for isThemeCompiled ([#559](https://github.com/shopware/acceptance-test-suite/issues/559)) ([64290d6](https://github.com/shopware/acceptance-test-suite/commit/64290d6bccda9ed9d2b5507e51c207852c0166b9))

## [12.4.0](https://github.com/shopware/acceptance-test-suite/compare/v12.3.0...v12.4.0) (2025-12-18)

### Features

- make closing the off canvas cart a task ([#556](https://github.com/shopware/acceptance-test-suite/issues/556)) ([3d6e912](https://github.com/shopware/acceptance-test-suite/commit/3d6e912cb175326d35e6fba5cfb8cd5d42d2131d))

## [12.3.0](https://github.com/shopware/acceptance-test-suite/compare/v12.2.3...v12.3.0) (2025-12-18)

### Features

- enhance cookie configuration ui ([#554](https://github.com/shopware/acceptance-test-suite/issues/554)) ([c46aa33](https://github.com/shopware/acceptance-test-suite/commit/c46aa332f6bd95e24a900322bfc5a2841dd6a413))

## [12.2.3](https://github.com/shopware/acceptance-test-suite/compare/v12.2.2...v12.2.3) (2025-12-15)

### Bug Fixes

- typos in default addresses ([#552](https://github.com/shopware/acceptance-test-suite/issues/552)) ([d2b8d83](https://github.com/shopware/acceptance-test-suite/commit/d2b8d8305fafe278a89184ca74b5c4a1fbaed8d8))

## [12.2.2](https://github.com/shopware/acceptance-test-suite/compare/v12.2.1...v12.2.2) (2025-12-15)

### Bug Fixes

- typo in default address in de locale ([#550](https://github.com/shopware/acceptance-test-suite/issues/550)) ([435a105](https://github.com/shopware/acceptance-test-suite/commit/435a1056a0745cd7f738e12d916b3329393798e2))

## [12.2.1](https://github.com/shopware/acceptance-test-suite/compare/v12.2.0...v12.2.1) (2025-11-27)

### Bug Fixes

- presses and navigation stability ([#544](https://github.com/shopware/acceptance-test-suite/issues/544)) ([7a5f6bf](https://github.com/shopware/acceptance-test-suite/commit/7a5f6bfcc4af666790118028b9255fb2a2d666ed))

## [12.2.0](https://github.com/shopware/acceptance-test-suite/compare/v12.1.7...v12.2.0) (2025-11-25)

### Features

- Optimize TestDataService cleanup operations ([#541](https://github.com/shopware/acceptance-test-suite/issues/541)) ([b1276e5](https://github.com/shopware/acceptance-test-suite/commit/b1276e544f798418b8042113ff1e08a250d0ed62))

## [12.1.7](https://github.com/shopware/acceptance-test-suite/compare/v12.1.6...v12.1.7) (2025-11-24)

### Bug Fixes

- add additional date range locator for rule builder ([#539](https://github.com/shopware/acceptance-test-suite/issues/539)) ([245659c](https://github.com/shopware/acceptance-test-suite/commit/245659c8bd149684940644ed224171ab6ff8bdcc))
- specify date range condition use time locator ([#537](https://github.com/shopware/acceptance-test-suite/issues/537)) ([b08f89d](https://github.com/shopware/acceptance-test-suite/commit/b08f89d8cd93e14f5bce8992d57703715ad5d6f3))

## [12.1.6](https://github.com/shopware/acceptance-test-suite/compare/v12.1.5...v12.1.6) (2025-11-19)

### Bug Fixes

- add translation key for new hard code texts ([#532](https://github.com/shopware/acceptance-test-suite/issues/532)) ([3545309](https://github.com/shopware/acceptance-test-suite/commit/3545309fb1966a4be73646a68048d879cc945432))

## [12.1.5](https://github.com/shopware/acceptance-test-suite/compare/v12.1.4...v12.1.5) (2025-11-18)

### Bug Fixes

- flaky button press at SubmitOrder ([#535](https://github.com/shopware/acceptance-test-suite/issues/535)) ([43fab43](https://github.com/shopware/acceptance-test-suite/commit/43fab4386cf9c92d4fe3247614c21b4f3438ef6c))
- flaky checkout button click at ProceedFromProductToCheckout ([#533](https://github.com/shopware/acceptance-test-suite/issues/533)) ([6fb306b](https://github.com/shopware/acceptance-test-suite/commit/6fb306b6b68fa03ea3dcac95cb1616b159daa541))

## [12.1.4](https://github.com/shopware/acceptance-test-suite/compare/v12.1.3...v12.1.4) (2025-11-14)

### Bug Fixes

- flaky checkout button click ([#530](https://github.com/shopware/acceptance-test-suite/issues/530)) ([a39db18](https://github.com/shopware/acceptance-test-suite/commit/a39db18b5feca7b4bbf3c6cf795e467527d7e94d))

## [12.1.3](https://github.com/shopware/acceptance-test-suite/compare/v12.1.2...v12.1.3) (2025-11-13)

### Bug Fixes

- review filter rating locator ([#528](https://github.com/shopware/acceptance-test-suite/issues/528)) ([27c678a](https://github.com/shopware/acceptance-test-suite/commit/27c678af29ee28024b2a27422529974619edb3fc))

## [12.1.2](https://github.com/shopware/acceptance-test-suite/compare/v12.1.1...v12.1.2) (2025-11-13)

### Bug Fixes

- add order status locators ([#525](https://github.com/shopware/acceptance-test-suite/issues/525)) ([f1bf3de](https://github.com/shopware/acceptance-test-suite/commit/f1bf3de503c0396f8920c47fdb8bea245f960a13))

## [12.1.1](https://github.com/shopware/acceptance-test-suite/compare/v12.1.0...v12.1.1) (2025-11-08)

### Bug Fixes

- update locale-mappings and correct translationKeys ([#519](https://github.com/shopware/acceptance-test-suite/issues/519)) ([b0f71f9](https://github.com/shopware/acceptance-test-suite/commit/b0f71f9ca614a2f85ca697ec2a588fb8ce70f3f6))

## [12.1.0](https://github.com/shopware/acceptance-test-suite/compare/v12.0.2...v12.1.0) (2025-11-07)

### Features

- update selectors for dynamic field rendering with meteor components ([#521](https://github.com/shopware/acceptance-test-suite/issues/521)) ([4294c2c](https://github.com/shopware/acceptance-test-suite/commit/4294c2c4992b12a7df89ad48a71d2ffcfa04c22f))

## [12.0.2](https://github.com/shopware/acceptance-test-suite/compare/v12.0.1...v12.0.2) (2025-11-07)

### Bug Fixes

- adjust selectors work for mt-datepicker ([#517](https://github.com/shopware/acceptance-test-suite/issues/517)) ([d66fc93](https://github.com/shopware/acceptance-test-suite/commit/d66fc93438b5ea849dcdca2e032d5de0d0aeae4a))

## [12.0.1](https://github.com/shopware/acceptance-test-suite/compare/v12.0.0...v12.0.1) (2025-11-05)

### Bug Fixes

- update locale_mappings: languageCode of en-US locale to en-GB ([#515](https://github.com/shopware/acceptance-test-suite/issues/515)) ([99eb5cd](https://github.com/shopware/acceptance-test-suite/commit/99eb5cdeaae4962a6797c30b3b53d4d0951e1f84))

## [12.0.0](https://github.com/shopware/acceptance-test-suite/compare/v11.38.0...v12.0.0) (2025-11-04)

### ⚠ BREAKING CHANGES

- add environment-based language and currency configuration for admin and storefront ([#509](https://github.com/shopware/acceptance-test-suite/issues/509))

### Features

- add environment-based language and currency configuration for admin and storefront ([#509](https://github.com/shopware/acceptance-test-suite/issues/509)) ([a36dba0](https://github.com/shopware/acceptance-test-suite/commit/a36dba0b0944a7c551f388f5f3a745e1c6233046))
- `getCurrency()` parameter order changed: now expects `(adminApiContext, isoCode?)` instead of `(isoCode, adminApiContext)`
- `getLanguageData()` parameter order changed: now expects `(adminApiContext, languageCode?)` instead of `(languageCode, adminApiContext)`
- `getSnippetSetId()` parameter order changed: now expects `(adminApiContext, languageCode?)` instead of `(adminApiContext)`
- changes for RuleBuilderCreate test ([#319](https://github.com/shopware/acceptance-test-suite/issues/319)) ([ef982be](https://github.com/shopware/acceptance-test-suite/commit/ef982be7aa26b233d743f450d79b925a49be5b7b))

### Bug Fixes

- use oidc auth for publish ([#514](https://github.com/shopware/acceptance-test-suite/issues/514)) ([226c85a](https://github.com/shopware/acceptance-test-suite/commit/226c85af877bad341e91898a32c938d68eb68e68))

## [11.38.0](https://github.com/shopware/acceptance-test-suite/compare/v11.37.0...v11.38.0) (2025-10-23)

### Features

- make TestDataService shouldCleanup property accessible ([#511](https://github.com/shopware/acceptance-test-suite/issues/511)) ([36ef1af](https://github.com/shopware/acceptance-test-suite/commit/36ef1afea3aa71fc4583cc8faedcd1d11ec8822f))

## [11.37.0](https://github.com/shopware/acceptance-test-suite/compare/v11.36.0...v11.37.0) (2025-10-22)

### Features

- add abstract locators for shopping cart ([#507](https://github.com/shopware/acceptance-test-suite/issues/507)) ([dfe3a8d](https://github.com/shopware/acceptance-test-suite/commit/dfe3a8d40e58715a313fe7751cefba919cc1bb7c))

## [11.36.0](https://github.com/shopware/acceptance-test-suite/compare/v11.35.0...v11.36.0) (2025-10-17)

### Features

- Add keyboard-centric functionality as well as a custom matcher for visible focus to extend our coverage for accessibility checks ([#410](https://github.com/shopware/acceptance-test-suite/issues/410)) ([3734133](https://github.com/shopware/acceptance-test-suite/commit/37341333ff0fd81eca9a21f749aaee3f1d7191ad))

## [11.35.0](https://github.com/shopware/acceptance-test-suite/compare/v11.34.1...v11.35.0) (2025-10-16)

### Features

- order listing page object ([#504](https://github.com/shopware/acceptance-test-suite/issues/504)) ([491bf49](https://github.com/shopware/acceptance-test-suite/commit/491bf4998c1786b142d905b20377f7a87075ace7))
- refactor token management ([#498](https://github.com/shopware/acceptance-test-suite/issues/498)) ([cb8f7b1](https://github.com/shopware/acceptance-test-suite/commit/cb8f7b1a713734aa325dfd626f19bd929accd8e7))

## [11.34.1](https://github.com/shopware/acceptance-test-suite/compare/v11.34.0...v11.34.1) (2025-10-09)

### Bug Fixes

- add missing snippet to de and en ([#501](https://github.com/shopware/acceptance-test-suite/issues/501)) ([14f3c0c](https://github.com/shopware/acceptance-test-suite/commit/14f3c0c1ac5036acafb08d30e6283ee727c8034c))
- change isoCode to name ([#500](https://github.com/shopware/acceptance-test-suite/issues/500)) ([6b1aaa8](https://github.com/shopware/acceptance-test-suite/commit/6b1aaa82a00378c27653268ef41bd4fe727857eb))

## [11.34.0](https://github.com/shopware/acceptance-test-suite/compare/v11.33.2...v11.34.0) (2025-10-08)

### Features

- add sales channel detail page ([#431](https://github.com/shopware/acceptance-test-suite/issues/431)) ([3ed4da0](https://github.com/shopware/acceptance-test-suite/commit/3ed4da0dba307ebb6b99a108b00526ade130b1e1))
- task check visibility of products ([#495](https://github.com/shopware/acceptance-test-suite/issues/495)) ([ddfc1b6](https://github.com/shopware/acceptance-test-suite/commit/ddfc1b6b423bcc173ca4dd3949c70d1b15235dc4))

### Bug Fixes

- add token assertion ([#496](https://github.com/shopware/acceptance-test-suite/issues/496)) ([45b0c9e](https://github.com/shopware/acceptance-test-suite/commit/45b0c9e0def3dc308d1262b9e3a16e412437ec10))

## [11.33.2](https://github.com/shopware/acceptance-test-suite/compare/v11.33.1...v11.33.2) (2025-10-06)

### Bug Fixes

- add assertion to assign operations ([#486](https://github.com/shopware/acceptance-test-suite/issues/486)) ([f079c8b](https://github.com/shopware/acceptance-test-suite/commit/f079c8b77cb61d8388784b3e995bc9eac494b21c))
- country iso uniqueness ([#488](https://github.com/shopware/acceptance-test-suite/issues/488)) ([18521de](https://github.com/shopware/acceptance-test-suite/commit/18521de2dc6850bf423014f8a1df73895b58bcc0))
- delete created order in test ([#490](https://github.com/shopware/acceptance-test-suite/issues/490)) ([d1c142f](https://github.com/shopware/acceptance-test-suite/commit/d1c142fd3cf9893ecf113ff7915a8968d79758e9))
- generate random 3 digit id for isoCode ([#485](https://github.com/shopware/acceptance-test-suite/issues/485)) ([6b480d2](https://github.com/shopware/acceptance-test-suite/commit/6b480d24a0a33780107c6caef310341d1dd409e6))

## [11.33.1](https://github.com/shopware/acceptance-test-suite/compare/v11.33.0...v11.33.1) (2025-10-06)

### Bug Fixes

- additional element for account pages ([#476](https://github.com/shopware/acceptance-test-suite/issues/476)) ([070cdf5](https://github.com/shopware/acceptance-test-suite/commit/070cdf5be246528697c9921b7179188506536fea))

## [11.33.0](https://github.com/shopware/acceptance-test-suite/compare/v11.32.0...v11.33.0) (2025-10-02)

### Features

- add Media page objects ([#461](https://github.com/shopware/acceptance-test-suite/issues/461)) ([c4783ca](https://github.com/shopware/acceptance-test-suite/commit/c4783ca9658c81e4be7f6ab771f165b74dec2881))

## [11.32.0](https://github.com/shopware/acceptance-test-suite/compare/v11.31.0...v11.32.0) (2025-10-01)

### Features

- add language agnostic ([#478](https://github.com/shopware/acceptance-test-suite/issues/478)) ([03dedc8](https://github.com/shopware/acceptance-test-suite/commit/03dedc85bbd419ad656b15b6b9f6ce5e5d1415bf))

### Bug Fixes

- add new locator to media listing ([#481](https://github.com/shopware/acceptance-test-suite/issues/481)) ([8b28fea](https://github.com/shopware/acceptance-test-suite/commit/8b28fea9c0bb712ef76172876118417fceb3b74f))
- export IdProvider ([#479](https://github.com/shopware/acceptance-test-suite/issues/479)) ([7114642](https://github.com/shopware/acceptance-test-suite/commit/7114642c989840c18afacf3e576fe3ef6a60d591))

## [11.31.0](https://github.com/shopware/acceptance-test-suite/compare/v11.30.0...v11.31.0) (2025-09-24)

### Features

- add shopping experiences pages ([#474](https://github.com/shopware/acceptance-test-suite/issues/474)) ([e62f313](https://github.com/shopware/acceptance-test-suite/commit/e62f313584c14ec6da96fd8eb16ccb02b2c12319))

## [11.30.0](https://github.com/shopware/acceptance-test-suite/compare/v11.29.1...v11.30.0) (2025-09-15)

### Features

- add media listing page object ([#473](https://github.com/shopware/acceptance-test-suite/issues/473)) ([5c1f0a3](https://github.com/shopware/acceptance-test-suite/commit/5c1f0a35adbcb1404c276296cd04f47daad6b692))
- bump npm packages ([#469](https://github.com/shopware/acceptance-test-suite/issues/469)) ([b0b265c](https://github.com/shopware/acceptance-test-suite/commit/b0b265c09bcb73cb45a67583dd55775ed15ab8cc))

### Bug Fixes

- add new locators to customer detail page ([#471](https://github.com/shopware/acceptance-test-suite/issues/471)) ([ec27fa0](https://github.com/shopware/acceptance-test-suite/commit/ec27fa07f3e69e310627c7df220beb7d8564e6b5))

## [11.29.1](https://github.com/shopware/acceptance-test-suite/compare/v11.29.0...v11.29.1) (2025-09-10)

### Bug Fixes

- disable services locator tests in SaaS ([#454](https://github.com/shopware/acceptance-test-suite/issues/454)) ([1c80756](https://github.com/shopware/acceptance-test-suite/commit/1c8075690976a83a96085387b190a4052c40d8e9))
- empty state selector ([#458](https://github.com/shopware/acceptance-test-suite/issues/458)) ([853981f](https://github.com/shopware/acceptance-test-suite/commit/853981f5b3d47611c2452a0313d7f21f4c41bcf7))

## [11.29.0](https://github.com/shopware/acceptance-test-suite/compare/v11.28.0...v11.29.0) (2025-09-08)

### Features

- replace elements with individual replacements ([#466](https://github.com/shopware/acceptance-test-suite/issues/466)) ([0543da6](https://github.com/shopware/acceptance-test-suite/commit/0543da6ced7f48e5a34fda671914c9be10630402))

## [11.28.0](https://github.com/shopware/acceptance-test-suite/compare/v11.27.0...v11.28.0) (2025-09-05)

### Features

- add DOM library ([#464](https://github.com/shopware/acceptance-test-suite/issues/464)) ([486332f](https://github.com/shopware/acceptance-test-suite/commit/486332fe081a28443558ce37c2c1a7545a7915d5))
- add page objects for Themes ([#462](https://github.com/shopware/acceptance-test-suite/issues/462)) ([bf351a9](https://github.com/shopware/acceptance-test-suite/commit/bf351a9a616fb80fd892eb2a6276d2eddd541f16))

## [11.27.0](https://github.com/shopware/acceptance-test-suite/compare/v11.26.0...v11.27.0) (2025-09-04)

### Features

- replace elements with optional parameter (replace with custom string) ([#463](https://github.com/shopware/acceptance-test-suite/issues/463)) ([eff0d7c](https://github.com/shopware/acceptance-test-suite/commit/eff0d7cd459a657fdaad5128308d7e0623c8492b))

## [11.26.0](https://github.com/shopware/acceptance-test-suite/compare/v11.25.0...v11.26.0) (2025-09-03)

### Features

- add pkg-pr-new publish step to workflow ([#457](https://github.com/shopware/acceptance-test-suite/issues/457)) ([d7ec032](https://github.com/shopware/acceptance-test-suite/commit/d7ec03211e7127166d266b552b9ed55312f44965))
- add your profile page object ([#455](https://github.com/shopware/acceptance-test-suite/issues/455)) ([e8d594f](https://github.com/shopware/acceptance-test-suite/commit/e8d594fff35e6a1969a907ee5a84fbc09accec5e))

### Bug Fixes

- increase timeout of services deactivation process ([#452](https://github.com/shopware/acceptance-test-suite/issues/452)) ([6f8f733](https://github.com/shopware/acceptance-test-suite/commit/6f8f733f237ac6058ecd90526ec294543fee9cc4))

## [11.25.0](https://github.com/shopware/acceptance-test-suite/compare/v11.24.1...v11.25.0) (2025-08-27)

### Features

- add locator to Rule Detail page object ([#450](https://github.com/shopware/acceptance-test-suite/issues/450)) ([3ffe4f6](https://github.com/shopware/acceptance-test-suite/commit/3ffe4f68564d8ba8f8519606fa9293d7aa6fdb78))

## [11.24.1](https://github.com/shopware/acceptance-test-suite/compare/v11.24.0...v11.24.1) (2025-08-26)

### Bug Fixes

- priority deletion of category ([#448](https://github.com/shopware/acceptance-test-suite/issues/448)) ([8d83a7b](https://github.com/shopware/acceptance-test-suite/commit/8d83a7ba75691a3f1fe3f3d2a60c1db979b5e440))
- **snippets:** Fix snippets to please testsuite ([#446](https://github.com/shopware/acceptance-test-suite/issues/446)) ([8515907](https://github.com/shopware/acceptance-test-suite/commit/8515907a116524fb92f4f7ddbfc9697194c3baa1))

## [11.24.0](https://github.com/shopware/acceptance-test-suite/compare/v11.23.0...v11.24.0) (2025-08-25)

### Features

- acceptance test configurations for shopware services ([#432](https://github.com/shopware/acceptance-test-suite/issues/432)) ([5011f42](https://github.com/shopware/acceptance-test-suite/commit/5011f42806ae00807dada84be49aad93be5be0e6))
- replace static modal property locators with dynamic locators ([#437](https://github.com/shopware/acceptance-test-suite/issues/437)) ([bcd1ebd](https://github.com/shopware/acceptance-test-suite/commit/bcd1ebdcc4c1c89f8583da30b28a9290e1070bc7))
- screenshot function for visual tests ([#444](https://github.com/shopware/acceptance-test-suite/issues/444)) ([b991d53](https://github.com/shopware/acceptance-test-suite/commit/b991d533eeba1f22ee306349288470a8dee63aea))

### Bug Fixes

- **snippets:** Adjust snippets ([#445](https://github.com/shopware/acceptance-test-suite/issues/445)) ([a4c9116](https://github.com/shopware/acceptance-test-suite/commit/a4c9116f669d1fc8788b54dc4db676f0501ef7e9))

## [11.23.0](https://github.com/shopware/acceptance-test-suite/compare/v11.22.0...v11.23.0) (2025-08-19)

### Features

- add locators for Rule Builder visual test ([#428](https://github.com/shopware/acceptance-test-suite/issues/428)) ([e643ce9](https://github.com/shopware/acceptance-test-suite/commit/e643ce9f5baa3940e588df8254d5e651dc9478ca))

## [11.22.0](https://github.com/shopware/acceptance-test-suite/compare/v11.21.0...v11.22.0) (2025-08-19)

### Features

- add pageObject for Flow Builder listing ([#433](https://github.com/shopware/acceptance-test-suite/issues/433)) ([1369217](https://github.com/shopware/acceptance-test-suite/commit/13692174e73ebab5c594a418412b043fb203483a))

## [11.21.0](https://github.com/shopware/acceptance-test-suite/compare/v11.20.1...v11.21.0) (2025-08-14)

### Features

- add admin promotions page and tests ([#422](https://github.com/shopware/acceptance-test-suite/issues/422)) ([7d8e1bd](https://github.com/shopware/acceptance-test-suite/commit/7d8e1bd9a98d58ca5e09969909910a8864a6ce95))

## [11.20.1](https://github.com/shopware/acceptance-test-suite/compare/v11.20.0...v11.20.1) (2025-08-14)

### Bug Fixes

- Replace TypeScript parameter properties and fix all type imports for strip-only mode ([#434](https://github.com/shopware/acceptance-test-suite/issues/434)) ([e13f096](https://github.com/shopware/acceptance-test-suite/commit/e13f0962542907e29cf5f42faabcf50b36a31df1))

## [11.20.0](https://github.com/shopware/acceptance-test-suite/compare/v11.19.2...v11.20.0) (2025-08-01)

### Features

- add abstractions for flow builder create test ([#298](https://github.com/shopware/acceptance-test-suite/issues/298)) ([a43302a](https://github.com/shopware/acceptance-test-suite/commit/a43302a5c6fe7833a81b286d06edc80b956877e0))

## [11.19.2](https://github.com/shopware/acceptance-test-suite/compare/v11.19.1...v11.19.2) (2025-07-30)

### Bug Fixes

- change version condition to only expect the text-editor in 6.8 ([#426](https://github.com/shopware/acceptance-test-suite/issues/426)) ([29c74ec](https://github.com/shopware/acceptance-test-suite/commit/29c74ec65e5a8afc3a5c40bfe1538bba3270578c))

## [11.19.1](https://github.com/shopware/acceptance-test-suite/compare/v11.19.0...v11.19.1) (2025-07-29)

### Bug Fixes

- only use mt-text-editor in 6.8 ([#423](https://github.com/shopware/acceptance-test-suite/issues/423)) ([5c91a8f](https://github.com/shopware/acceptance-test-suite/commit/5c91a8f57192c0759872aaab950bd0ec617dbaac))

## [11.19.0](https://github.com/shopware/acceptance-test-suite/compare/v11.18.0...v11.19.0) (2025-07-25)

### Features

- add helper functions for visual tests ([#421](https://github.com/shopware/acceptance-test-suite/issues/421)) ([c496840](https://github.com/shopware/acceptance-test-suite/commit/c49684040154ca2aeca16c2e1fdc782b22052923))
- Add locators for Categories visual test ([#419](https://github.com/shopware/acceptance-test-suite/issues/419)) ([6cd23dd](https://github.com/shopware/acceptance-test-suite/commit/6cd23ddf0a7e98efc79997f5f819e8d4300a8831))
- add settings page object ([#395](https://github.com/shopware/acceptance-test-suite/issues/395)) ([1eafdfd](https://github.com/shopware/acceptance-test-suite/commit/1eafdfdb66cb894316bf014471d1e87224abd78f))

## [11.18.0](https://github.com/shopware/acceptance-test-suite/compare/v11.17.1...v11.18.0) (2025-07-15)

### Features

- add page objects for documents test ([#373](https://github.com/shopware/acceptance-test-suite/issues/373)) ([8812dc7](https://github.com/shopware/acceptance-test-suite/commit/8812dc75f887e4f7f143726db0424167649aa61c))

## [11.17.1](https://github.com/shopware/acceptance-test-suite/compare/v11.17.0...v11.17.1) (2025-07-07)

### Bug Fixes

- add replace elements helper and fix hide elements ([#417](https://github.com/shopware/acceptance-test-suite/issues/417)) ([b2567b6](https://github.com/shopware/acceptance-test-suite/commit/b2567b6eac8457528be37b493cada6f2f8b36409))

## [11.17.0](https://github.com/shopware/acceptance-test-suite/compare/v11.16.3...v11.17.0) (2025-07-03)

### Features

- add HideElementsForScreenshot helper ([#413](https://github.com/shopware/acceptance-test-suite/issues/413)) ([ecf7933](https://github.com/shopware/acceptance-test-suite/commit/ecf7933103e61de50e550eaa851c996153d562d2))

## [11.16.3](https://github.com/shopware/acceptance-test-suite/compare/v11.16.2...v11.16.3) (2025-07-03)

### Bug Fixes

- add all tabs to the admin order detail page ([#414](https://github.com/shopware/acceptance-test-suite/issues/414)) ([8b4ccdb](https://github.com/shopware/acceptance-test-suite/commit/8b4ccdbfbb95aefb292b66667d5e4e7c47001b02))

## [11.16.2](https://github.com/shopware/acceptance-test-suite/compare/v11.16.1...v11.16.2) (2025-07-02)

### Bug Fixes

- add SelectProductFilterOption task ([#411](https://github.com/shopware/acceptance-test-suite/issues/411)) ([12a5780](https://github.com/shopware/acceptance-test-suite/commit/12a57801b993769da05184bbd807e7301f1854fb))

## [11.16.1](https://github.com/shopware/acceptance-test-suite/compare/v11.16.0...v11.16.1) (2025-07-01)

### Bug Fixes

- add all tabs to the admin product detail page ([#407](https://github.com/shopware/acceptance-test-suite/issues/407)) ([bb8bda5](https://github.com/shopware/acceptance-test-suite/commit/bb8bda55b7c1d023ad24e2836f64aba55022c21f))

## [11.16.0](https://github.com/shopware/acceptance-test-suite/compare/v11.15.4...v11.16.0) (2025-06-26)

### Features

- new locators for product detail page and a new task ([#405](https://github.com/shopware/acceptance-test-suite/issues/405)) ([3b5fdef](https://github.com/shopware/acceptance-test-suite/commit/3b5fdefe8c01fad80de96eca1ae5504eee0e1b4d))

## [11.15.4](https://github.com/shopware/acceptance-test-suite/compare/v11.15.3...v11.15.4) (2025-06-04)

### Bug Fixes

- customer bulk edit tags ([#399](https://github.com/shopware/acceptance-test-suite/issues/399)) ([960a165](https://github.com/shopware/acceptance-test-suite/commit/960a1659ded1da0b5db5d78f4d4a9c36767e3031))

## [11.15.3](https://github.com/shopware/acceptance-test-suite/compare/v11.15.2...v11.15.3) (2025-05-15)

### Bug Fixes

- add locator itemCardHeader to OrderDetails page ([#390](https://github.com/shopware/acceptance-test-suite/issues/390)) ([223cf44](https://github.com/shopware/acceptance-test-suite/commit/223cf44f28e3a8c28d7da97c0b26b8ff64b3652d))

## [11.15.2](https://github.com/shopware/acceptance-test-suite/compare/v11.15.1...v11.15.2) (2025-05-12)

### Bug Fixes

- increase SaaS timeout to 120sec ([#388](https://github.com/shopware/acceptance-test-suite/issues/388)) ([7d386df](https://github.com/shopware/acceptance-test-suite/commit/7d386df29d32bb4e8e55b034ef3076aa6b6b4db8))
- increase timeout for SaaS ([#384](https://github.com/shopware/acceptance-test-suite/issues/384)) ([0b2b3c7](https://github.com/shopware/acceptance-test-suite/commit/0b2b3c756dcffc2970a9a0f6fab00033e9e146e6))

## [11.15.1](https://github.com/shopware/acceptance-test-suite/compare/v11.15.0...v11.15.1) (2025-05-07)

### Bug Fixes

- add possibility to get all available address options buttons ([#383](https://github.com/shopware/acceptance-test-suite/issues/383)) ([4998c5b](https://github.com/shopware/acceptance-test-suite/commit/4998c5b74a5afddd114d2e2ba6b03a32bc5b0f31))
- product filter and product review ([#369](https://github.com/shopware/acceptance-test-suite/issues/369)) ([1c4c040](https://github.com/shopware/acceptance-test-suite/commit/1c4c04083f1a569cbad8d6827069cd9449cce42e))

## [11.15.0](https://github.com/shopware/acceptance-test-suite/compare/v11.14.0...v11.15.0) (2025-04-25)

### Features

- add header and footer pages ([#375](https://github.com/shopware/acceptance-test-suite/issues/375)) ([dc9d7ef](https://github.com/shopware/acceptance-test-suite/commit/dc9d7ef36f3c9c23e4dfb3333eda7b30a3e90679))

## [11.14.0](https://github.com/shopware/acceptance-test-suite/compare/v11.13.2...v11.14.0) (2025-04-15)

### Features

- bump api-client version to 1.2.1 ([#364](https://github.com/shopware/acceptance-test-suite/issues/364)) ([4bbfb36](https://github.com/shopware/acceptance-test-suite/commit/4bbfb3629dba6e8c236b6d0e02fedf66e2bdb284))

### Bug Fixes

- add locator for 6.6.x ([#371](https://github.com/shopware/acceptance-test-suite/issues/371)) ([9d19f06](https://github.com/shopware/acceptance-test-suite/commit/9d19f06d67337afa757f032e2f363ff27ac8aa3b))

## [11.13.2](https://github.com/shopware/acceptance-test-suite/compare/v11.13.1...v11.13.2) (2025-04-14)

### Bug Fixes

- search term encoding ([#367](https://github.com/shopware/acceptance-test-suite/issues/367)) ([ff76834](https://github.com/shopware/acceptance-test-suite/commit/ff76834c0d0e78de0d4de133e862cd9ceb0ebd1d))

## [11.13.1](https://github.com/shopware/acceptance-test-suite/compare/v11.13.0...v11.13.1) (2025-04-10)

### Bug Fixes

- search term blank space replacement ([#365](https://github.com/shopware/acceptance-test-suite/issues/365)) ([85c5129](https://github.com/shopware/acceptance-test-suite/commit/85c5129747c71705c01ad97c06595fd8747fa755))

## [11.13.0](https://github.com/shopware/acceptance-test-suite/compare/v11.12.5...v11.13.0) (2025-03-20)

### Features

- NEXT-39675 - Flow Builder Templates page object ([#246](https://github.com/shopware/acceptance-test-suite/issues/246)) ([5e8e81d](https://github.com/shopware/acceptance-test-suite/commit/5e8e81dd00153fc4bf0bc416e0cf926c05952237))

## [11.12.5](https://github.com/shopware/acceptance-test-suite/compare/v11.12.4...v11.12.5) (2025-03-17)

### Bug Fixes

- locator compatibility for ExpectNotification.ts ([#361](https://github.com/shopware/acceptance-test-suite/issues/361)) ([399bbe1](https://github.com/shopware/acceptance-test-suite/commit/399bbe136cdb8f7e2e0f34097c72d7211e196aef))

## [11.12.4](https://github.com/shopware/acceptance-test-suite/compare/v11.12.3...v11.12.4) (2025-03-06)

### Bug Fixes

- locator compatibility for category selection list ([#357](https://github.com/shopware/acceptance-test-suite/issues/357)) ([ce755b9](https://github.com/shopware/acceptance-test-suite/commit/ce755b996ec6cce60a9a50073c12c8cb161d06af))

## [11.12.3](https://github.com/shopware/acceptance-test-suite/compare/v11.12.2...v11.12.3) (2025-03-06)

### Bug Fixes

- locator compatibility for saleschannel selection list ([#355](https://github.com/shopware/acceptance-test-suite/issues/355)) ([04b830b](https://github.com/shopware/acceptance-test-suite/commit/04b830b843635303b9102cc312724dfae92173bb))

## [11.12.2](https://github.com/shopware/acceptance-test-suite/compare/v11.12.1...v11.12.2) (2025-03-06)

### Bug Fixes

- locator compatibility for release date input ([#353](https://github.com/shopware/acceptance-test-suite/issues/353)) ([afa9a51](https://github.com/shopware/acceptance-test-suite/commit/afa9a51ec79322d692fbce5efb8ee69b4ce3de88))

## [11.12.1](https://github.com/shopware/acceptance-test-suite/compare/v11.12.0...v11.12.1) (2025-03-06)

### Bug Fixes

- make createlinktypecategory 6.7 compatible ([#351](https://github.com/shopware/acceptance-test-suite/issues/351)) ([23ccec0](https://github.com/shopware/acceptance-test-suite/commit/23ccec055319d849897076294128c5f511c3e2f7))

## [11.12.0](https://github.com/shopware/acceptance-test-suite/compare/v11.11.1...v11.12.0) (2025-03-05)

### Features

- **perf:** replace goto with document.location for hash urls ([#346](https://github.com/shopware/acceptance-test-suite/issues/346)) ([c57439c](https://github.com/shopware/acceptance-test-suite/commit/c57439cb209278c0e455d2fbc2aa725b1c80a81a))

## [11.11.1](https://github.com/shopware/acceptance-test-suite/compare/v11.11.0...v11.11.1) (2025-03-05)

### Bug Fixes

- locator compatibility for variants ([#348](https://github.com/shopware/acceptance-test-suite/issues/348)) ([44c16d4](https://github.com/shopware/acceptance-test-suite/commit/44c16d43b1bca7b23bbb6eae7fc6d76fa251562d))

## [11.11.0](https://github.com/shopware/acceptance-test-suite/compare/v11.10.1...v11.11.0) (2025-03-04)

### Features

- Introduce ADMIN_API_URL environment variable for customizable admin API endpoint ([#296](https://github.com/shopware/acceptance-test-suite/issues/296)) ([0492f5f](https://github.com/shopware/acceptance-test-suite/commit/0492f5fa6fd7c64ba95aa00fb0c6a193b8cff3cd))

## [11.10.1](https://github.com/shopware/acceptance-test-suite/compare/v11.10.0...v11.10.1) (2025-03-03)

### Bug Fixes

- add locator and module to RuleCreate ([#342](https://github.com/shopware/acceptance-test-suite/issues/342)) ([be5d1e0](https://github.com/shopware/acceptance-test-suite/commit/be5d1e0bda77bbab55d339dd12aa69718f772d12))
- clear delayed cache after theme assignment ([#343](https://github.com/shopware/acceptance-test-suite/issues/343)) ([e19f046](https://github.com/shopware/acceptance-test-suite/commit/e19f0461a3ab7e2a8e9a2c8dc21bb1cc455a4c71))

## [11.10.0](https://github.com/shopware/acceptance-test-suite/compare/v11.9.3...v11.10.0) (2025-03-03)

### Features

- add Admin modules and locators for custom field test ([#312](https://github.com/shopware/acceptance-test-suite/issues/312)) ([5fd5000](https://github.com/shopware/acceptance-test-suite/commit/5fd50007f6709e166d770c7826a5410fa872d870))

## [11.9.3](https://github.com/shopware/acceptance-test-suite/compare/v11.9.2...v11.9.3) (2025-02-28)

### Bug Fixes

- adjust the Password input selector ([#339](https://github.com/shopware/acceptance-test-suite/issues/339)) ([7380aee](https://github.com/shopware/acceptance-test-suite/commit/7380aee4f29ea92ace2853ac50821b7014b6fa7b))
- always check storefront availability after theme assign ([#337](https://github.com/shopware/acceptance-test-suite/issues/337)) ([6e5832d](https://github.com/shopware/acceptance-test-suite/commit/6e5832dc46728815bfc592a0ed1703cb1af604f1))

## [11.9.2](https://github.com/shopware/acceptance-test-suite/compare/v11.9.1...v11.9.2) (2025-02-28)

### Bug Fixes

- adjust OrderCreation.spec.js in order not to update write-protected line-item properties, increase minimum version for feature toggle route and adjust integration test routine ([#334](https://github.com/shopware/acceptance-test-suite/issues/334)) ([b0e403f](https://github.com/shopware/acceptance-test-suite/commit/b0e403f464707c62a625bbc74fafbea3c94341be))
- adjust the Password input selector ([#338](https://github.com/shopware/acceptance-test-suite/issues/338)) ([d05f081](https://github.com/shopware/acceptance-test-suite/commit/d05f081599e3e289c760a22a3e0cec71ee257391))

## [11.9.1](https://github.com/shopware/acceptance-test-suite/compare/v11.9.0...v11.9.1) (2025-02-24)

### Bug Fixes

- address manager options button locator ([7b030df](https://github.com/shopware/acceptance-test-suite/commit/7b030dfc0f22d1790ce73ed4e8270e7139ed4c9e))

## [11.9.0](https://github.com/shopware/acceptance-test-suite/compare/v11.8.1...v11.9.0) (2025-02-21)

### Features

- move sales channel default data to fixtures ([#305](https://github.com/shopware/acceptance-test-suite/issues/305)) ([#308](https://github.com/shopware/acceptance-test-suite/issues/308)) ([2df2936](https://github.com/shopware/acceptance-test-suite/commit/2df293684022848944300e11004fdcde442a2045))

## [11.8.1](https://github.com/shopware/acceptance-test-suite/compare/v11.8.0...v11.8.1) (2025-02-21)

### Bug Fixes

- **meteor:** make mt-card change retrocompatible ([#328](https://github.com/shopware/acceptance-test-suite/issues/328)) ([75e2f54](https://github.com/shopware/acceptance-test-suite/commit/75e2f54cd54560fb252fbf2601847ce413304414))

## [11.8.0](https://github.com/shopware/acceptance-test-suite/compare/v11.7.2...v11.8.0) (2025-02-20)

### Features

- Replace textareas ([cd8807b](https://github.com/shopware/acceptance-test-suite/commit/cd8807b74d5ec7598dc20b718ceb8c1a6de54ade))

### Bug Fixes

- Correct select class when create category ([04729ac](https://github.com/shopware/acceptance-test-suite/commit/04729ac525ad6d65622d481f5825131bd212967f))

## [11.7.2](https://github.com/shopware/acceptance-test-suite/compare/v11.7.1...v11.7.2) (2025-02-20)

### Bug Fixes

- replace sw-card with mt-card ([ddda176](https://github.com/shopware/acceptance-test-suite/commit/ddda176d5d814b17e73d487e4d1a520f901ea8c8))

## [11.7.1](https://github.com/shopware/acceptance-test-suite/compare/v11.7.0...v11.7.1) (2025-02-14)

### Bug Fixes

- reorg contact form locators to make it compatible with 6.6.x with accessability tweak enabled ([#320](https://github.com/shopware/acceptance-test-suite/issues/320)) ([a046bfc](https://github.com/shopware/acceptance-test-suite/commit/a046bfc83c97935fdbc9a949a8f6014925719d3d))

## [11.7.0](https://github.com/shopware/acceptance-test-suite/compare/v11.6.1...v11.7.0) (2025-02-12)

### Features

- create storefront wishlist page and wishlist tasks ([#295](https://github.com/shopware/acceptance-test-suite/issues/295)) ([2a06c23](https://github.com/shopware/acceptance-test-suite/commit/2a06c23818afb204b2b369c6a12e6b47dbbf3256))

### Bug Fixes

- adjust text editor selector ([#316](https://github.com/shopware/acceptance-test-suite/issues/316)) ([e324b5e](https://github.com/shopware/acceptance-test-suite/commit/e324b5e7674c95acf6514f42bbdefacc5adc8d44))
- deprecated getCountryId and add getCountry ([#315](https://github.com/shopware/acceptance-test-suite/issues/315)) ([3224796](https://github.com/shopware/acceptance-test-suite/commit/3224796d5c2f0d6b703c1d498f0a33f2dfd93fbb))

## [11.6.1](https://github.com/shopware/acceptance-test-suite/compare/v11.6.0...v11.6.1) (2025-02-11)

### Bug Fixes

- make contact form locators compatible with 6.7. and 6.6. ([#309](https://github.com/shopware/acceptance-test-suite/issues/309)) ([2a8550a](https://github.com/shopware/acceptance-test-suite/commit/2a8550ab35b98999189c0c8c22a8c235a85c4ad4))
- replace deleteRegisteredUser with addCreatedRecord ([8359e9e](https://github.com/shopware/acceptance-test-suite/commit/8359e9e201501dd0f3650621965943d48db7e1ec))
- retain headers in current requests ([dc9ca9b](https://github.com/shopware/acceptance-test-suite/commit/dc9ca9b2853cad752594aa5d28c4d50f31b7d234))
- update page objects for 6.7 compatibility ([f9835f5](https://github.com/shopware/acceptance-test-suite/commit/f9835f5bb6fa8334ccfb361e6711781a4f729da3))

## [11.6.0](https://github.com/shopware/acceptance-test-suite/compare/v11.5.0...v11.6.0) (2025-02-05)

### Features

- add contact form page object and other corresponding locator adding2 ([#303](https://github.com/shopware/acceptance-test-suite/issues/303)) ([13c2aab](https://github.com/shopware/acceptance-test-suite/commit/13c2aab04539c76d3d78ae7d0644b08c6a9d6222))
- add page not found page ([#301](https://github.com/shopware/acceptance-test-suite/issues/301)) ([89db0f9](https://github.com/shopware/acceptance-test-suite/commit/89db0f94b3c15e0e2c16e507141a444a153309d1))

### Bug Fixes

- add locators for listing price to existing page objects ([#304](https://github.com/shopware/acceptance-test-suite/issues/304)) ([9532a88](https://github.com/shopware/acceptance-test-suite/commit/9532a881ea19dbc05dc3a3f418f14464ee182569))
- add variantListingConfig to shopware types and omit the original one ([#302](https://github.com/shopware/acceptance-test-suite/issues/302)) ([724f199](https://github.com/shopware/acceptance-test-suite/commit/724f19965d8b1a5647a304df4561949162b03293))
- remove commercial only locator method ([#307](https://github.com/shopware/acceptance-test-suite/issues/307)) ([ba108ea](https://github.com/shopware/acceptance-test-suite/commit/ba108ea999e25e825c46ec308202b247d077c089))

## [11.5.0](https://github.com/shopware/acceptance-test-suite/compare/v11.4.3...v11.5.0) (2025-02-04)

### Features

- add contact form page object and other corresponding locator addings ([#294](https://github.com/shopware/acceptance-test-suite/issues/294)) ([38983bf](https://github.com/shopware/acceptance-test-suite/commit/38983bf1091c02d9618e70e5285608cc5bb4bda7))
- add functions for changing the payment method on an existing order ([#299](https://github.com/shopware/acceptance-test-suite/issues/299)) ([6719019](https://github.com/shopware/acceptance-test-suite/commit/6719019c0989e36408e1967b2e8d32d1e3f5b024))

## [11.4.3](https://github.com/shopware/acceptance-test-suite/compare/v11.4.2...v11.4.3) (2025-01-28)

### Bug Fixes

- add additional locator for account order page ([#292](https://github.com/shopware/acceptance-test-suite/issues/292)) ([5e0adee](https://github.com/shopware/acceptance-test-suite/commit/5e0adeef7408c3f89a8aa496a38511903465dad1))

## [11.4.2](https://github.com/shopware/acceptance-test-suite/compare/v11.4.1...v11.4.2) (2025-01-27)

### Bug Fixes

- use new access token in the current handleRequest call ([#290](https://github.com/shopware/acceptance-test-suite/issues/290)) ([93fcf95](https://github.com/shopware/acceptance-test-suite/commit/93fcf95139ee10552ac97adc0b85f3bf2d85b4a7))

## [11.4.1](https://github.com/shopware/acceptance-test-suite/compare/v11.4.0...v11.4.1) (2025-01-24)

### Bug Fixes

- generate a new access token if existing one is expired ([#285](https://github.com/shopware/acceptance-test-suite/issues/285)) ([03adeed](https://github.com/shopware/acceptance-test-suite/commit/03adeed1f71d30783173a43fce12aec3a96d3a6d))

## [11.4.0](https://github.com/shopware/acceptance-test-suite/compare/v11.3.3...v11.4.0) (2025-01-24)

### Features

- add tax rate creation method via TestDataService ([#281](https://github.com/shopware/acceptance-test-suite/issues/281)) ([776a1f4](https://github.com/shopware/acceptance-test-suite/commit/776a1f4d299f7a7c75a783ea24035f1e3af54651))

### Bug Fixes

- style with prettier ([ad352bb](https://github.com/shopware/acceptance-test-suite/commit/ad352bb40ed826c82356eedd87406c5dce789e74))
- Use string as oauth scope as it is spec compliant ([b7aae53](https://github.com/shopware/acceptance-test-suite/commit/b7aae53329842b50ce8cfca01a0a3ead19fd4d7a))
- add searchForTerm task to shop customer ([#283](https://github.com/shopware/acceptance-test-suite/issues/283)) ([7be4b6f](https://github.com/shopware/acceptance-test-suite/commit/7be4b6f11e9374cd4a08aa6e2801ec36665dd576))

## [11.3.3](https://github.com/shopware/acceptance-test-suite/compare/v11.3.2...v11.3.3) (2025-01-21)

### Bug Fixes

- NEXT-40281 - add some locators and extend search suggest from home ([b0f5312](https://github.com/shopware/acceptance-test-suite/commit/b0f5312c097344c049da66dc302fa20912ce5795))
- NEXT-40281 - added some new locators and method to search suggest ([4e49199](https://github.com/shopware/acceptance-test-suite/commit/4e49199f8e1dc874d74225bc5dd8fe9d8963a720))

## [11.3.2](https://github.com/shopware/acceptance-test-suite/compare/v11.3.1...v11.3.2) (2025-01-20)

### Bug Fixes

- add additional locator for main navigation ([#276](https://github.com/shopware/acceptance-test-suite/issues/276)) ([f0cf928](https://github.com/shopware/acceptance-test-suite/commit/f0cf9286c99254f3bc0017e1767ae66f9960a278))

## [11.3.1](https://github.com/shopware/acceptance-test-suite/compare/v11.3.0...v11.3.1) (2025-01-20)

### Bug Fixes

- Change locators for accessibility changes in forms ([fe1942c](https://github.com/shopware/acceptance-test-suite/commit/fe1942cda5fd2bb4508ed6afc95171072cf3fc08))

## [11.3.0](https://github.com/shopware/acceptance-test-suite/compare/v11.2.1...v11.3.0) (2025-01-20)

### Features

- NEXT-40275 - add account address creation page ([#271](https://github.com/shopware/acceptance-test-suite/issues/271)) ([efa74f0](https://github.com/shopware/acceptance-test-suite/commit/efa74f051d47470f0a25c682ad45ee0c7bc7243e))

### Bug Fixes

- revert 6.7 locator compatibility for customer group pages in admin ([#272](https://github.com/shopware/acceptance-test-suite/issues/272)) ([ba5ff25](https://github.com/shopware/acceptance-test-suite/commit/ba5ff256e077a19470ef2bfeaa5845ce9852afe8))

## [11.2.1](https://github.com/shopware/acceptance-test-suite/compare/v11.2.0...v11.2.1) (2025-01-20)

### Bug Fixes

- remove account type selection ([#269](https://github.com/shopware/acceptance-test-suite/issues/269)) ([025b1a8](https://github.com/shopware/acceptance-test-suite/commit/025b1a873fe3f90b9e7caf16245dae9f432dcff4))

## [11.2.0](https://github.com/shopware/acceptance-test-suite/compare/v11.1.6...v11.2.0) (2025-01-17)

### Features

- refactor registration task for guest users ([#267](https://github.com/shopware/acceptance-test-suite/issues/267)) ([ea374cc](https://github.com/shopware/acceptance-test-suite/commit/ea374cc02dec560ae6b1413875a81bc8a83b38a6))

## [11.1.6](https://github.com/shopware/acceptance-test-suite/compare/v11.1.5...v11.1.6) (2025-01-17)

### Bug Fixes

- add 6.7 locators ([#263](https://github.com/shopware/acceptance-test-suite/issues/263)) ([03d2dc4](https://github.com/shopware/acceptance-test-suite/commit/03d2dc4a00780d9be9d85cb90495969e01c815fc))
- add new selectors for mt-text-editor ([a531b12](https://github.com/shopware/acceptance-test-suite/commit/a531b12e2400012c8791ced7a2b8c94d8d99c2df))

## [11.1.5](https://github.com/shopware/acceptance-test-suite/compare/v11.1.4...v11.1.5) (2025-01-09)

### Bug Fixes

- locator compatibility of product image ([2d3c938](https://github.com/shopware/acceptance-test-suite/commit/2d3c9383d89a0d0c2cc4c76f60a3d27ebe4f6e13))

## [11.1.4](https://github.com/shopware/acceptance-test-suite/compare/v11.1.3...v11.1.4) (2025-01-08)

### Bug Fixes

- locator compatibility of product image on the home page ([#259](https://github.com/shopware/acceptance-test-suite/issues/259)) ([e82ae37](https://github.com/shopware/acceptance-test-suite/commit/e82ae379b37bbbc15f79e90c8f883acb853e03fc))

## [11.1.3](https://github.com/shopware/acceptance-test-suite/compare/v11.1.2...v11.1.3) (2025-01-06)

### Bug Fixes

- add additional locator for smtp input fields within first run wizard page object ([#257](https://github.com/shopware/acceptance-test-suite/issues/257)) ([c7a3bd6](https://github.com/shopware/acceptance-test-suite/commit/c7a3bd634a397b76b8f97a317e1c4eb206988921))
- Update checkmark icon locator ([#256](https://github.com/shopware/acceptance-test-suite/issues/256)) ([605396f](https://github.com/shopware/acceptance-test-suite/commit/605396f390b6811be38d706bc5b27348341b16b2))

## [11.1.2](https://github.com/shopware/acceptance-test-suite/compare/v11.1.1...v11.1.2) (2025-01-06)

### Bug Fixes

- add additional locator for smtp input fields within FRW page object ([#254](https://github.com/shopware/acceptance-test-suite/issues/254)) ([e51af38](https://github.com/shopware/acceptance-test-suite/commit/e51af38d56db936cec8fb79322d74546e30032f4))

## [11.1.1](https://github.com/shopware/acceptance-test-suite/compare/v11.1.0...v11.1.1) (2025-01-03)

### Bug Fixes

- locator compatibility for bulk edit products ([#251](https://github.com/shopware/acceptance-test-suite/issues/251)) ([42e6b11](https://github.com/shopware/acceptance-test-suite/commit/42e6b118f16b1ca544618b1c97a5e306020ac9a7))
- locator compatibility for customer group registration ([#250](https://github.com/shopware/acceptance-test-suite/issues/250)) ([53cf2ab](https://github.com/shopware/acceptance-test-suite/commit/53cf2ab8abea05592a2bddfa2570a47bda469c96))
- make first run wizard locator 6.7 compatible ([#252](https://github.com/shopware/acceptance-test-suite/issues/252)) ([324c821](https://github.com/shopware/acceptance-test-suite/commit/324c8211991e80d0933c850ee31ccae249c8f476))

## [11.1.0](https://github.com/shopware/acceptance-test-suite/compare/v11.0.0...v11.1.0) (2024-12-20)

### Features

- add features data to InstanceMeta fixture ([e6d4392](https://github.com/shopware/acceptance-test-suite/commit/e6d4392ec0e504d3b61e609f6c79c3ec2fa7b793))

## [11.0.0](https://github.com/shopware/acceptance-test-suite/compare/v10.2.3...v11.0.0) (2024-12-19)

### ⚠ BREAKING CHANGES

- remove SetSystemConfigValues use TestDataService.setSystemConfig instead
- fix system config api usage

### Bug Fixes

- add AccountRecover and AccountLogin objects for forgot password ([cf65ffe](https://github.com/shopware/acceptance-test-suite/commit/cf65ffe76e09871742089b32307d70ca29d17808))
- fix system config api usage ([6352f54](https://github.com/shopware/acceptance-test-suite/commit/6352f54c6dfb0a5c83b5a9a61acb1cea33183901))
- Refactor Rule assignment task and types ([#237](https://github.com/shopware/acceptance-test-suite/issues/237)) ([49a585f](https://github.com/shopware/acceptance-test-suite/commit/49a585f6088da7825f0bd65f99b9ee68b876dd8e))

### Code Refactoring

- remove SetSystemConfigValues use TestDataService.setSystemConfig instead ([52fc176](https://github.com/shopware/acceptance-test-suite/commit/52fc176cfc57405271a6a00ee3effa7993859e39))

## [10.2.3](https://github.com/shopware/acceptance-test-suite/compare/v10.2.2...v10.2.3) (2024-12-18)

### Bug Fixes

- NEXT-39784 - fix review feedback ([6217445](https://github.com/shopware/acceptance-test-suite/commit/621744514cd05eda6af4795ed6ca5382a937a201))

## [10.2.2](https://github.com/shopware/acceptance-test-suite/compare/v10.2.1...v10.2.2) (2024-12-18)

### Bug Fixes

- make consent buttons validation more exact ([#241](https://github.com/shopware/acceptance-test-suite/issues/241)) ([b064045](https://github.com/shopware/acceptance-test-suite/commit/b0640457d964ffb7fce4c099ad7f93714b4db60f))

## [10.2.1](https://github.com/shopware/acceptance-test-suite/compare/v10.2.0...v10.2.1) (2024-12-17)

### Bug Fixes

- Refactor form locators ([#238](https://github.com/shopware/acceptance-test-suite/issues/238)) ([2c3e650](https://github.com/shopware/acceptance-test-suite/commit/2c3e6509bb0e33133164dc32e768fe75102796cc))

## [10.2.0](https://github.com/shopware/acceptance-test-suite/compare/v10.1.0...v10.2.0) (2024-12-16)

### Features

- add account recover page ([#235](https://github.com/shopware/acceptance-test-suite/issues/235)) ([c70ae47](https://github.com/shopware/acceptance-test-suite/commit/c70ae474205d4afbcabdb8f686e1ed860f36652d))
- add some locators to AccountProfile ([bbfc459](https://github.com/shopware/acceptance-test-suite/pull/232/commits/bbfc459a24fb4cc53acfe44790071a4afcfcf2ce))

### Bug Fixes

- type check to stop IDE complaint ([#228](https://github.com/shopware/acceptance-test-suite/issues/228)) ([4eab21c](https://github.com/shopware/acceptance-test-suite/commit/4eab21c21236b652618789b982cf608b14f8533f))

### Miscellaneous Chores

- release 10.2.0 ([1a60727](https://github.com/shopware/acceptance-test-suite/commit/1a60727110063843e5f504bc96ff635e06c074fe))

## [10.1.0](https://github.com/shopware/acceptance-test-suite/compare/v10.0.1...v10.1.0) (2024-12-13)

### Features

- add pageObject and task for RuleAssignment tests and TestDataService refactoring ([3ec2ef8](https://github.com/shopware/acceptance-test-suite/commit/3ec2ef8664a622c8f9a74bde3d337173cd1a1f61))

## [10.0.1](https://github.com/shopware/acceptance-test-suite/compare/v10.0.0...v10.0.1) (2024-12-13)

### Bug Fixes

- add domain methods and struct for languages and currencies ([3fdac01](https://github.com/shopware/acceptance-test-suite/commit/3fdac01140966ce147e2a196f83610b0cd602ff8))

## [10.0.0](https://github.com/shopware/acceptance-test-suite/compare/v9.0.0...v10.0.0) (2024-12-12)

### ⚠ BREAKING CHANGES

- upgrade playwright/test to 1.49.1 ([#226](https://github.com/shopware/acceptance-test-suite/issues/226))

### Bug Fixes

- adjust salutation selection locator for 6.7 compat ([#229](https://github.com/shopware/acceptance-test-suite/issues/229)) ([4caa643](https://github.com/shopware/acceptance-test-suite/commit/4caa64354592ec26b4fcfbf013274a3cea15e4ad))
- upgrade playwright/test to 1.49.1 ([#226](https://github.com/shopware/acceptance-test-suite/issues/226)) ([16e68d1](https://github.com/shopware/acceptance-test-suite/commit/16e68d17f1896a276caac7394ef239adf3a45190))

## [9.0.0](https://github.com/shopware/acceptance-test-suite/compare/v8.3.0...v9.0.0) (2024-12-11)

### ⚠ BREAKING CHANGES

- fix saas related issues ([#225](https://github.com/shopware/acceptance-test-suite/issues/225))

### Bug Fixes

- adjust account type selection locator for 6.7 compat ([#223](https://github.com/shopware/acceptance-test-suite/issues/223)) ([8c493b9](https://github.com/shopware/acceptance-test-suite/commit/8c493b970ba7f3c6e28f9049bd6702924219f94d))
- fix saas related issues ([#225](https://github.com/shopware/acceptance-test-suite/issues/225)) ([8860e1b](https://github.com/shopware/acceptance-test-suite/commit/8860e1b83ce85dd8541155fad6907bc66a903a5e))
- replace config property with new structure ([#221](https://github.com/shopware/acceptance-test-suite/issues/221)) ([3cdddd9](https://github.com/shopware/acceptance-test-suite/commit/3cdddd9470a7a8a83b46dded5aa280007c70ae37))

## [8.3.0](https://github.com/shopware/acceptance-test-suite/compare/v8.2.2...v8.3.0) (2024-12-10)

### Features

- customer bulk edit ([9682cd3](https://github.com/shopware/acceptance-test-suite/commit/9682cd308aea8cb21d134b9e8c0dd31587dd6acc))

## [8.2.2](https://github.com/shopware/acceptance-test-suite/compare/v8.2.1...v8.2.2) (2024-12-09)

### Bug Fixes

- Another fix for the product bulk edit page object ([#218](https://github.com/shopware/acceptance-test-suite/issues/218)) ([c0475f8](https://github.com/shopware/acceptance-test-suite/commit/c0475f8f1c9f179291d520e9f5dadd87e6700227))

## [8.2.1](https://github.com/shopware/acceptance-test-suite/compare/v8.2.0...v8.2.1) (2024-12-09)

### Bug Fixes

- Fixed locator for date field in product bulk edit ([#216](https://github.com/shopware/acceptance-test-suite/issues/216)) ([00a8ba6](https://github.com/shopware/acceptance-test-suite/commit/00a8ba668a1e553e9845d4616ddcf1d82234eb47))

## [8.2.0](https://github.com/shopware/acceptance-test-suite/compare/v8.1.0...v8.2.0) (2024-12-09)

### Features

- add analytics assignment and creation of sales channel analytics ([#212](https://github.com/shopware/acceptance-test-suite/issues/212)) ([8ba3a10](https://github.com/shopware/acceptance-test-suite/commit/8ba3a10654849f3d0a08e1e43d632840f2aa0c97))

## [8.1.0](https://github.com/shopware/acceptance-test-suite/compare/v8.0.1...v8.1.0) (2024-12-06)

### Features

- Pages and tasks for product bulk edit ([#192](https://github.com/shopware/acceptance-test-suite/issues/192)) ([c0a381a](https://github.com/shopware/acceptance-test-suite/commit/c0a381a9b0f14a32d1172a60da46a8b92518065f))

## [8.0.1](https://github.com/shopware/acceptance-test-suite/compare/v8.0.0...v8.0.1) (2024-12-06)

### Bug Fixes

- add additional page objects properties to storefront home for sales channel analytics ([#209](https://github.com/shopware/acceptance-test-suite/issues/209)) ([cfca2d4](https://github.com/shopware/acceptance-test-suite/commit/cfca2d45ccd00171ba2de669a5556b23bee63bc7))
- add clear cache to SetSystemConfigValues task ([#210](https://github.com/shopware/acceptance-test-suite/issues/210)) ([3ab153f](https://github.com/shopware/acceptance-test-suite/commit/3ab153fd996d92d61a64f5742724c15a0ab0460e))

## [8.0.0](https://github.com/shopware/acceptance-test-suite/compare/v7.0.0...v8.0.0) (2024-12-05)

### ⚠ BREAKING CHANGES

- Next-39285 - Remove account type selection from registration ([#206](https://github.com/shopware/acceptance-test-suite/issues/206))

### Features

- Next-39285 - Remove account type selection from registration ([#206](https://github.com/shopware/acceptance-test-suite/issues/206)) ([d233452](https://github.com/shopware/acceptance-test-suite/commit/d23345247b33272d9df30e52aa1d2e78c54da353))

### Bug Fixes

- add offcanvas backdrop property to home page object ([#207](https://github.com/shopware/acceptance-test-suite/issues/207)) ([e51ad51](https://github.com/shopware/acceptance-test-suite/commit/e51ad51107eda4a4b91b27caae04a97f9af72e8e))

## [7.0.0](https://github.com/shopware/acceptance-test-suite/compare/v6.0.0...v7.0.0) (2024-12-05)

### ⚠ BREAKING CHANGES

- NEXT-39285 - allow overriding register task by passing an object ([#202](https://github.com/shopware/acceptance-test-suite/issues/202))

### Features

- add page object checkout order edit ([#204](https://github.com/shopware/acceptance-test-suite/issues/204)) ([a82c8ab](https://github.com/shopware/acceptance-test-suite/commit/a82c8ab61cca132e2c8310b870309c72963dcadb))
- NEXT-39285 - allow overriding register task by passing an object ([#202](https://github.com/shopware/acceptance-test-suite/issues/202)) ([2375723](https://github.com/shopware/acceptance-test-suite/commit/237572302c2e2d71c29a0d4f37a2533b97c18e54))

## [6.0.0](https://github.com/shopware/acceptance-test-suite/compare/v5.5.0...v6.0.0) (2024-12-04)

### ⚠ BREAKING CHANGES

- NEXT-39858 - make settings menu more accesible

### Bug Fixes

- add additional page objects properties to storefront home ([#199](https://github.com/shopware/acceptance-test-suite/issues/199)) ([99b74a9](https://github.com/shopware/acceptance-test-suite/commit/99b74a9c8f77cc5579f2a172b0e8bf7ad40c890c))
- NEXT-39858 - make settings menu more accesible ([67c2f35](https://github.com/shopware/acceptance-test-suite/commit/67c2f35172653b5125f3db594b099938d98ff423))

## [5.5.0](https://github.com/shopware/acceptance-test-suite/compare/v5.4.0...v5.5.0) (2024-12-03)

### Features

- split test into several test files ([#191](https://github.com/shopware/acceptance-test-suite/issues/191)) ([6654c0c](https://github.com/shopware/acceptance-test-suite/commit/6654c0c181356fd10c041c6ad1d33b5d58708316))
- system config service in TestDataService and page object improvements ([#196](https://github.com/shopware/acceptance-test-suite/issues/196)) ([5274819](https://github.com/shopware/acceptance-test-suite/commit/5274819629f54051970601b62592dc75c9500173))

### Bug Fixes

- move and stabilize CreateLinkTypeCategory task ([#197](https://github.com/shopware/acceptance-test-suite/issues/197)) ([8117273](https://github.com/shopware/acceptance-test-suite/commit/811727333a48bb51cb01671ccf7af5e102849f1d))
- selector in variant generation test ([6482fea](https://github.com/shopware/acceptance-test-suite/commit/6482feabe5e2f96e621c627707acc7e99288c264))

## [5.4.0](https://github.com/shopware/acceptance-test-suite/compare/v5.3.0...v5.4.0) (2024-11-26)

### Features

- add CustomerGroup page objects and CustomerGroup creation via TestDataService ([#185](https://github.com/shopware/acceptance-test-suite/issues/185))

## [5.3.0](https://github.com/shopware/acceptance-test-suite/compare/v5.2.0...v5.3.0) (2024-11-25)

### Features

- add manufacturer page objects ([#187](https://github.com/shopware/acceptance-test-suite/issues/187)) ([e609663](https://github.com/shopware/acceptance-test-suite/commit/e6096631b99d557130ea13bb7e452af5a9a39517))

## [5.2.0](https://github.com/shopware/acceptance-test-suite/compare/v5.1.0...v5.2.0) (2024-11-25)

### Features

- add create currency to TestDataService ([#181](https://github.com/shopware/acceptance-test-suite/issues/181)) ([72aaf6f](https://github.com/shopware/acceptance-test-suite/commit/72aaf6f46ab8efdc1f920270d7a19a0271d312e8))

### Bug Fixes

- update category page objects ([9fcc20f](https://github.com/shopware/acceptance-test-suite/commit/9fcc20fc3fc35a833048e8e78a843b621cea5862))
- update Category page objects ([9fcc20f](https://github.com/shopware/acceptance-test-suite/commit/9fcc20fc3fc35a833048e8e78a843b621cea5862))

## [5.1.0](https://github.com/shopware/acceptance-test-suite/compare/v5.0.1...v5.1.0) (2024-11-21)

### Features

- add custom field page objects ([#174](https://github.com/shopware/acceptance-test-suite/issues/174)) ([cb0477c](https://github.com/shopware/acceptance-test-suite/commit/cb0477cb6926811850b55cd9dd6cfe560a906598))

### Bug Fixes

- add getLandingPageByName ([#179](https://github.com/shopware/acceptance-test-suite/issues/179)) ([f079431](https://github.com/shopware/acceptance-test-suite/commit/f079431044175f416ca1457d0a9fda91f79d2d27))

## [5.0.1](https://github.com/shopware/acceptance-test-suite/compare/v5.0.0...v5.0.1) (2024-11-19)

### Bug Fixes

- update category and landing page objects, make landing_page higher priority to be deleted ([acdc7aa](https://github.com/shopware/acceptance-test-suite/commit/acdc7aad8943667c97680250f7ae7d989b3d2cb0))

## [5.0.0](https://github.com/shopware/acceptance-test-suite/compare/v4.1.0...v5.0.0) (2024-11-13)

### ⚠ BREAKING CHANGES

- Changed page object definition from save to add button ([#170](https://github.com/shopware/acceptance-test-suite/issues/170))

## [4.1.0](https://github.com/shopware/acceptance-test-suite/compare/v4.0.0...v4.1.0) (2024-11-12)

### Features

- Add Rule Detail page object ([#156](https://github.com/shopware/acceptance-test-suite/issues/156)) ([689baaf](https://github.com/shopware/acceptance-test-suite/commit/689baaf63f08d4ceced04fb9256db2444c5a0f50))

## [4.0.0](https://github.com/shopware/acceptance-test-suite/compare/v3.11.4...v4.0.0) (2024-11-08)

### ⚠ BREAKING CHANGES

- Changed page object definition to promo ([#167](https://github.com/shopware/acceptance-test-suite/issues/167))

### Bug Fixes

- Changed page object definition to promo ([#167](https://github.com/shopware/acceptance-test-suite/issues/167)) ([6b87458](https://github.com/shopware/acceptance-test-suite/commit/6b8745813a1f0646d52c3c690fd5049f9d6e1755))

## [3.11.4](https://github.com/shopware/acceptance-test-suite/compare/v3.11.4...v3.11.4) (2024-11-08)

### Notes

- publish a new patch version without changes

## [3.11.3](https://github.com/shopware/acceptance-test-suite/compare/v3.11.2...v3.11.3) (2024-11-07)

### Bug Fixes

- Cart quantity select locator ([366d148](https://github.com/shopware/acceptance-test-suite/commit/366d1486ceb1844608e1286e8773e4c5f70eb5cb))
- revert breaking change as 3.11.3 ([c2dda17](https://github.com/shopware/acceptance-test-suite/commit/c2dda1746ed12d21298e899cb8d6633e40a8ebbe))

## [3.11.2](https://github.com/shopware/acceptance-test-suite/compare/v3.11.1...v3.11.2) (2024-11-06)

### Bug Fixes

- discount text to promo text ([2bfa648](https://github.com/shopware/acceptance-test-suite/commit/2bfa64808cb10e8168502e86792accdb0c73d1b2))

## [3.11.1](https://github.com/shopware/acceptance-test-suite/compare/v3.11.0...v3.11.1) (2024-10-31)

### Bug Fixes

- missing installer page context for installer test ([bddb8ab](https://github.com/shopware/acceptance-test-suite/commit/bddb8ab4446503d10318184d0e84926cb62d4251))

## [3.11.0](https://github.com/shopware/acceptance-test-suite/compare/v3.10.0...v3.11.0) (2024-10-25)

### Features

- add shipping listing page ([#133](https://github.com/shopware/acceptance-test-suite/issues/133)) ([fcf9e55](https://github.com/shopware/acceptance-test-suite/commit/fcf9e5548090f3c8b64f1ee546d30f6b6499fcc8))

### Bug Fixes

- hold class name - add admin prefix to reference only ([0594e0a](https://github.com/shopware/acceptance-test-suite/commit/0594e0a2b15002f292a4f50d73bd471567821788))

## [3.10.0](https://github.com/shopware/acceptance-test-suite/compare/v3.9.0...v3.10.0) (2024-10-24)

### Features

- add flowbuilder properties ([#131](https://github.com/shopware/acceptance-test-suite/issues/131)) ([92df111](https://github.com/shopware/acceptance-test-suite/commit/92df111d41e7cf4530fe12cb142edf329ed916f3))
- adjust the shipping method documenation ([#136](https://github.com/shopware/acceptance-test-suite/issues/136)) ([70e7c94](https://github.com/shopware/acceptance-test-suite/commit/70e7c94e18c4c77ca8060d67f7b7ca293b8adeb5))

## [3.9.0](https://github.com/shopware/acceptance-test-suite/compare/v3.8.4...v3.9.0) (2024-10-15)

### Features

- define page and context from AdminPage ([cbe6e57](https://github.com/shopware/acceptance-test-suite/commit/cbe6e57a05c2ec4719bbb3b666e9e6d009a9b512))

## [3.8.4](https://github.com/shopware/acceptance-test-suite/compare/v3.8.3...v3.8.4) (2024-09-19)

### Bug Fixes

- Change AccountOrder orderExpandButton to locator ([c4facc9](https://github.com/shopware/acceptance-test-suite/commit/c4facc9958974447e8452bafe38f2ba85eedc071))
- Use regex for button content instead of class selector ([2f1eec4](https://github.com/shopware/acceptance-test-suite/commit/2f1eec4ab333743a74c111dd631e35ce09cc1173))

## [3.8.3](https://github.com/shopware/acceptance-test-suite/compare/v3.8.2...v3.8.3) (2024-09-12)

### Bug Fixes

- run product indexer after generating variants ([cc928ec](https://github.com/shopware/acceptance-test-suite/commit/cc928ec035bdb0ba41c90eec39709e26781732cc))

## [3.8.2](https://github.com/shopware/acceptance-test-suite/compare/v3.8.1...v3.8.2) (2024-09-12)

### Bug Fixes

- add product configuration entity creation to variants operation ([#120](https://github.com/shopware/acceptance-test-suite/issues/120)) ([f47e1e7](https://github.com/shopware/acceptance-test-suite/commit/f47e1e78fae1b10794beb3e8d2cdc36c93b90572))
- make ATS compatible with 6.5.x ([1b9cc9e](https://github.com/shopware/acceptance-test-suite/commit/1b9cc9e3e74f84f152cd3ccde48d204c74796c6d))

## [3.8.1](https://github.com/shopware/acceptance-test-suite/compare/v3.8.0...v3.8.1) (2024-09-10)

### Bug Fixes

- add shipping method creation within test data service ([#114](https://github.com/shopware/acceptance-test-suite/issues/114)) ([5265dff](https://github.com/shopware/acceptance-test-suite/commit/5265dffc1a4e730079a78d6b5021be0b1cd18ebe))

## [3.8.0](https://github.com/shopware/acceptance-test-suite/compare/v3.7.0...v3.8.0) (2024-09-09)

### Features

- add a page object for the off canvas cart ([#115](https://github.com/shopware/acceptance-test-suite/issues/115)) ([5a8f163](https://github.com/shopware/acceptance-test-suite/commit/5a8f163968f771f8c4a7628af094b4b29ef4907e))

## [3.7.0](https://github.com/shopware/acceptance-test-suite/compare/v3.6.2...v3.7.0) (2024-09-06)

### Features

- add function to get the line items on the checkout cart page ([#109](https://github.com/shopware/acceptance-test-suite/issues/109)) ([4b32baa](https://github.com/shopware/acceptance-test-suite/commit/4b32baa24cbce3d596bd735b16ce97ae2e40aa3b))
- add possibility to create variants out of property groups ([#110](https://github.com/shopware/acceptance-test-suite/issues/110)) ([ee8ee43](https://github.com/shopware/acceptance-test-suite/commit/ee8ee43e34d46424f0fdebeb180e8d53bdc3ce7c))

### Bug Fixes

- return type of variant product function to product ([#112](https://github.com/shopware/acceptance-test-suite/issues/112)) ([9da5607](https://github.com/shopware/acceptance-test-suite/commit/9da5607e243249f1df24f82e13f5fe8ee81dfad2))

## [3.6.2](https://github.com/shopware/acceptance-test-suite/compare/v3.6.1...v3.6.2) (2024-09-03)

### Bug Fixes

- delete th from price range locator ([#107](https://github.com/shopware/acceptance-test-suite/issues/107)) ([9ca0945](https://github.com/shopware/acceptance-test-suite/commit/9ca0945a2151560f7f119772eb84edaa43846b43))

## [3.6.1](https://github.com/shopware/acceptance-test-suite/compare/v3.6.0...v3.6.1) (2024-09-02)

### Bug Fixes

- add last price range with infinity validity ([#105](https://github.com/shopware/acceptance-test-suite/issues/105)) ([e547f50](https://github.com/shopware/acceptance-test-suite/commit/e547f5050fd144d6b86f3a5ff8758fc211882c3e))

## [3.6.0](https://github.com/shopware/acceptance-test-suite/compare/v3.5.0...v3.6.0) (2024-08-30)

### Features

- add locators to home and product detail page ([#103](https://github.com/shopware/acceptance-test-suite/issues/103)) ([d58e786](https://github.com/shopware/acceptance-test-suite/commit/d58e7860cabecd3d79791955c115114b519be743))

## [3.5.0](https://github.com/shopware/acceptance-test-suite/compare/v3.4.0...v3.5.0) (2024-08-30)

### Features

- add quantity task in cart and new cart locator ([#101](https://github.com/shopware/acceptance-test-suite/issues/101)) ([45f4a8d](https://github.com/shopware/acceptance-test-suite/commit/45f4a8deebd972cd8e124146511e73b088c1c401))

## [3.4.0](https://github.com/shopware/acceptance-test-suite/compare/v3.3.0...v3.4.0) (2024-08-29)

### Features

- Add the postal code on registratio ([5e3f39c](https://github.com/shopware/acceptance-test-suite/commit/5e3f39cf847e77e8b3abe80b5a741790d8e1f715))

## [3.3.0](https://github.com/shopware/acceptance-test-suite/compare/v3.2.0...v3.3.0) (2024-08-23)

### Features

- add possibility to add a basic rule with predefined container ([#96](https://github.com/shopware/acceptance-test-suite/issues/96)) ([b9aef01](https://github.com/shopware/acceptance-test-suite/commit/b9aef01c0b23d5bce2ec4cdb785b3a60a4c5e951))

## [3.2.0](https://github.com/shopware/acceptance-test-suite/compare/v3.1.0...v3.2.0) (2024-08-22)

### Features

- add payment method creation possibility and small refactorings ([#95](https://github.com/shopware/acceptance-test-suite/issues/95)) ([ad4633e](https://github.com/shopware/acceptance-test-suite/commit/ad4633e19066af75c726ca1e30517762fdb3daf5))
- Add possibility to use custom customer for Login task ([#78](https://github.com/shopware/acceptance-test-suite/issues/78)) ([4d99053](https://github.com/shopware/acceptance-test-suite/commit/4d99053ed0c5b7f899996dd6d3944f3b2b0c875b))

## [3.0.0](https://github.com/shopware/acceptance-test-suite/compare/v2.8.1...v3.0.0) (2024-08-14)

### ⚠ BREAKING CHANGES

- `email` parameter is required in `getRenderMessageTxt()`,`getLinkFromMail()` and `getEmailBody()`

### Features

- Improve MailpitApiContext ([#79](https://github.com/shopware/acceptance-test-suite/issues/79)) ([9e99e7c](https://github.com/shopware/acceptance-test-suite/commit/9e99e7c4cdc1ce3d307aa823d9b3a0d26a3f309d))

## [2.8.1](https://github.com/shopware/acceptance-test-suite/compare/v2.8.0...v2.8.1) (2024-08-14)

### Bug Fixes

- feature service ([1986b8c](https://github.com/shopware/acceptance-test-suite/commit/1986b8c2f952611ef37e9d9925743868f1e8a860))

## [2.8.0](https://github.com/shopware/acceptance-test-suite/compare/v2.7.0...v2.8.0) (2024-08-13)

### Features

- add feature service ([0d7b80f](https://github.com/shopware/acceptance-test-suite/commit/0d7b80ff7528d1b63e6f663ef1d3ebf82a7aeffc))
- admin - add notification await ([8dc0f56](https://github.com/shopware/acceptance-test-suite/commit/8dc0f56192653dceb8ff687971606c7e71105715))

## [2.7.0](https://github.com/shopware/acceptance-test-suite/compare/v2.6.0...v2.7.0) (2024-08-13)

### Features

- Add Single Price Locator on PDP ([#82](https://github.com/shopware/acceptance-test-suite/issues/82)) ([a223d67](https://github.com/shopware/acceptance-test-suite/commit/a223d67d6dc43bfe96261ecd20758012591d9b92))
- admin - hide symfony toolbar on page reload ([bb4ec9a](https://github.com/shopware/acceptance-test-suite/commit/bb4ec9a164db3ecad34fad189ce4ea4d2dbfc609))

## [2.6.0](https://github.com/shopware/acceptance-test-suite/compare/v2.5.0...v2.6.0) (2024-08-02)

### Features

- add basic delivery struct to use it for overriding ([#73](https://github.com/shopware/acceptance-test-suite/issues/73)) ([1a1340b](https://github.com/shopware/acceptance-test-suite/commit/1a1340b1501c96456d3d725f06c70d88bba15100))
- add promotion to order ([#75](https://github.com/shopware/acceptance-test-suite/issues/75)) ([50fa05d](https://github.com/shopware/acceptance-test-suite/commit/50fa05d38584adcdc538e3b7ff788e3e3582ad45))

### Bug Fixes

- Remove the order deletion after each DefaultSalesChannel fixture initialization ([#76](https://github.com/shopware/acceptance-test-suite/issues/76)) ([b3f450a](https://github.com/shopware/acceptance-test-suite/commit/b3f450a9098da2f5a75e991278d4bc79d14ad0b4))

## [2.5.0](https://github.com/shopware/acceptance-test-suite/compare/v2.4.0...v2.5.0) (2024-07-31)

### Features

- create manufacturer test data ([#70](https://github.com/shopware/acceptance-test-suite/issues/70)) ([6aef819](https://github.com/shopware/acceptance-test-suite/commit/6aef81909a3a2ed9f1dd85946d7c1d98d2185930))
- Improved accessibility testing ([984e787](https://github.com/shopware/acceptance-test-suite/commit/984e78729fd4cb7494f62961f890a0ad28a5b4d2))

## [2.4.0](https://github.com/shopware/acceptance-test-suite/compare/v2.3.11...v2.4.0) (2024-07-29)

### Features

- Add EmailApiContext ([aa20749](https://github.com/shopware/acceptance-test-suite/commit/aa20749991c5abc2710cb770920bd18c0094611b))
- Add EmailApiContext ([c3a6092](https://github.com/shopware/acceptance-test-suite/commit/c3a6092faf27aaa1f4f40dcb321c86e3a06750c5))

## [2.3.11](https://github.com/shopware/acceptance-test-suite/compare/v2.3.10...v2.3.11) (2024-07-19)

### Bug Fixes

- return value leads to aborts of test projects ([b0322d6](https://github.com/shopware/acceptance-test-suite/commit/b0322d64ec47b7213ad515b3136ccba52a182b15))

## [2.3.10](https://github.com/shopware/acceptance-test-suite/compare/v2.3.9...v2.3.10) (2024-07-16)

### Bug Fixes

- wait for all plugin js files ([d5ee65b](https://github.com/shopware/acceptance-test-suite/commit/d5ee65b5330074eb6d4d5d1a145aef321c5bdf12))

## [2.3.9](https://github.com/shopware/acceptance-test-suite/compare/v2.3.8...v2.3.9) (2024-07-15)

### Bug Fixes

- wait for plugins/apps that actually have js ([ab9b732](https://github.com/shopware/acceptance-test-suite/commit/ab9b7327cdfe29df1e7c7aa41db0a9e325a4825f))

## [2.3.8](https://github.com/shopware/acceptance-test-suite/compare/v2.3.7...v2.3.8) (2024-07-15)

### Bug Fixes

- disable feedback prompt by mocking nps/active-trigger ([44963d1](https://github.com/shopware/acceptance-test-suite/commit/44963d18e9b7c7276ba410b2e09332386969288e))
- wait for js scripts to load in admin ([02525bd](https://github.com/shopware/acceptance-test-suite/commit/02525bd3053dcfeef0b2ba9d24b0f5c8a2f17437))

## [2.3.7](https://github.com/shopware/acceptance-test-suite/compare/v2.3.6...v2.3.7) (2024-07-05)

### Bug Fixes

- always add default language to sales channel to avoid issues ([2cfa199](https://github.com/shopware/acceptance-test-suite/commit/2cfa19986a8d3d1d389f3a3f47e6ba1f5dd7d3f5))

## [2.3.6](https://github.com/shopware/acceptance-test-suite/compare/v2.3.5...v2.3.6) (2024-07-05)

### Miscellaneous Chores

- release 2.3.6 ([275c568](https://github.com/shopware/acceptance-test-suite/commit/275c5689214094ecaa2ab76457ab8baf1d58a6a3))

## [2.3.5](https://github.com/shopware/acceptance-test-suite/compare/v2.3.4...v2.3.5) (2024-07-05)

### Bug Fixes

- always set prices with the defaul sales channel currency ([cda11fc](https://github.com/shopware/acceptance-test-suite/commit/cda11fc621c5b4628be990b1c0bfcdd62c9f71fc))

## [2.3.4](https://github.com/shopware/acceptance-test-suite/compare/v2.3.3...v2.3.4) (2024-07-04)

### Bug Fixes

- fix type errors ([beca984](https://github.com/shopware/acceptance-test-suite/commit/beca9849121e9454a0469958fcc16ba8fb35cd2f))

## [2.3.3](https://github.com/shopware/acceptance-test-suite/compare/v2.3.2...v2.3.3) (2024-07-04)

### Bug Fixes

- fix saas instance setup ([d5d3e74](https://github.com/shopware/acceptance-test-suite/commit/d5d3e7465db0945d3ad5d4988af45e62c63f81d6))

## [2.3.2](https://github.com/shopware/acceptance-test-suite/compare/v2.3.1...v2.3.2) (2024-06-28)

### Bug Fixes

- move the theme compilation into the StorefrontPage fixture ([89470a0](https://github.com/shopware/acceptance-test-suite/commit/89470a008ddf19f32896dce396cd938c946a41ac))

## [2.3.1](https://github.com/shopware/acceptance-test-suite/compare/v2.3.0...v2.3.1) (2024-06-27)

### Bug Fixes

- Improved data cleanup of TestDataService ([b7c2d3c](https://github.com/shopware/acceptance-test-suite/commit/b7c2d3c838fee0015f1485b5cc88b6883a7ef9e3))

## [2.3.0](https://github.com/shopware/acceptance-test-suite/compare/v2.2.0...v2.3.0) (2024-06-26)

### Features

- cache theme compile and make async theme compile more reliable ([5d1a49e](https://github.com/shopware/acceptance-test-suite/commit/5d1a49e8e663c5080bf760c0df3f520741f0e3c2))

## [2.2.0](https://github.com/shopware/acceptance-test-suite/compare/v2.1.0...v2.2.0) (2024-06-25)

### Features

- Update Playwright to version 1.45.0 ([2c0161e](https://github.com/shopware/acceptance-test-suite/commit/2c0161ed7be6fc03cd8521f8445553f4a54962e8))

## [2.1.0](https://github.com/shopware/acceptance-test-suite/compare/v2.0.1...v2.1.0) (2024-06-25)

### Features

- First iteration of a new Test Data Service ([abf72ed](https://github.com/shopware/acceptance-test-suite/commit/abf72edafd2aeeba7a03cb676dbb1cfada3fbbe5))
- make theme compilation compatible with SaaS instances ([3b6fcf9](https://github.com/shopware/acceptance-test-suite/commit/3b6fcf902ae9bf7b4e622a0db001ddc3f163a1eb))

## [2.0.1](https://github.com/shopware/acceptance-test-suite/compare/v2.0.0...v2.0.1) (2024-06-12)

### Bug Fixes

- Home page object url ([8330e78](https://github.com/shopware/acceptance-test-suite/commit/8330e7888c72dc67980a3a66374f6996274d0cbc))

## [2.0.0](https://github.com/shopware/acceptance-test-suite/compare/v1.5.0...v2.0.0) (2024-06-11)

### ⚠ BREAKING CHANGES

- Removed dependency between data fixtures and page objects.

### Bug Fixes

- Add local type overrides ([870931c](https://github.com/shopware/acceptance-test-suite/commit/870931cac9cb02b1fb4838d1d0e4ae1c5fca6d8f))
- Improve product type definition ([4c20b9b](https://github.com/shopware/acceptance-test-suite/commit/4c20b9b461b34165269adcc4731394c327c7078a))
- Update playwright and use compatible version prefix ([11ffd1b](https://github.com/shopware/acceptance-test-suite/commit/11ffd1be649706f24d00216ac25f894734c8966b))

### Code Refactoring

- Removed dependency between data fixtures and page objects. ([7879c5a](https://github.com/shopware/acceptance-test-suite/commit/7879c5a5c9c15701da86f9ee5afe9fad25a32578))

## [1.5.0](https://github.com/shopware/acceptance-test-suite/compare/v1.4.0...v1.5.0) (2024-06-07)

### Features

- add dashboard and data sharing fixture ([8f140f8](https://github.com/shopware/acceptance-test-suite/commit/8f140f8001b90a1dc35723ba419e0447d3dddf09))
- Add order status helper method ([565c355](https://github.com/shopware/acceptance-test-suite/commit/565c355f3ac832a5a3389207c81685c910f2c58f))

## [1.4.0](https://github.com/shopware/acceptance-test-suite/compare/v1.3.2...v1.4.0) (2024-06-05)

### Features

- add isSaaSInstance helper function ([43e08cd](https://github.com/shopware/acceptance-test-suite/commit/43e08cdcc65ee1759987bf6fbef2c77825d30d4c))

### Bug Fixes

- fix login on saas instances ([4af4ce4](https://github.com/shopware/acceptance-test-suite/commit/4af4ce48dad633493db82b68471ff50d490f735e))

## [1.3.2](https://github.com/shopware/acceptance-test-suite/compare/v1.3.1...v1.3.2) (2024-06-05)

### Bug Fixes

- product fixture with non-standard currency ([bfca54d](https://github.com/shopware/acceptance-test-suite/commit/bfca54d77e1cfc6bcc243593b03ccf039144c3d6))

## [1.3.1](https://github.com/shopware/acceptance-test-suite/compare/v1.3.0...v1.3.1) (2024-06-03)

### Bug Fixes

- Refactor digital product and order fixture ([c277755](https://github.com/shopware/acceptance-test-suite/commit/c27775523b816d4b98905772e2bac0c47c47d7d4))
- use sales channel language id for default customer ([1b1bdf1](https://github.com/shopware/acceptance-test-suite/commit/1b1bdf130399155ad1975cc5cc2fb1c9bfc1d99a))

## [1.3.0](https://github.com/shopware/acceptance-test-suite/compare/v1.2.0...v1.3.0) (2024-05-28)

### Features

- Add task for accessibility testing with axe core ([55cf6ec](https://github.com/shopware/acceptance-test-suite/commit/55cf6ec45c6c3f9fc41e466457269779e9381bde))

## [1.2.0](https://github.com/shopware/acceptance-test-suite/compare/v1.1.4...v1.2.0) (2024-05-27)

### Features

- Add additional page objects for storefront account ([77a1698](https://github.com/shopware/acceptance-test-suite/commit/77a1698652a0f7fa7b0c1e39b935921ce5476947))
- Add page object and data fixture for category ([40eddaf](https://github.com/shopware/acceptance-test-suite/commit/40eddafb3a3319c6257b39d93067ce2b918c5950))

### Bug Fixes

- data dependency between fixtures ([43474ee](https://github.com/shopware/acceptance-test-suite/commit/43474ee170766029f798dba9fc0d653207c40df1))

## [1.1.4](https://github.com/shopware/acceptance-test-suite/compare/v1.1.3...v1.1.4) (2024-05-23)

### Bug Fixes

- use correct api route to generate access keys ([8d588ed](https://github.com/shopware/acceptance-test-suite/commit/8d588edaf5cb0cee4283bf5e3ff887dda8d9b87f))

## [1.1.3](https://github.com/shopware/acceptance-test-suite/compare/v1.1.2...v1.1.3) (2024-05-23)

### Bug Fixes

- refactor task interface ([ac19c91](https://github.com/shopware/acceptance-test-suite/commit/ac19c917f759f588008ba2c3bd2f8ee62596cc58))

## [1.1.2](https://github.com/shopware/acceptance-test-suite/compare/v1.1.1...v1.1.2) (2024-05-23)

### Bug Fixes

- refactor getFlowId helper method ([b76e2cf](https://github.com/shopware/acceptance-test-suite/commit/b76e2cf107fb8c86ac3c11db19681f496a887690))

## [1.1.1](https://github.com/shopware/acceptance-test-suite/compare/v1.1.0...v1.1.1) (2024-05-22)

### Bug Fixes

- make page object props public ([a85ff8d](https://github.com/shopware/acceptance-test-suite/commit/a85ff8d4731881ac8cfcca7017cdec825c18f10d))

## [1.1.0](https://github.com/shopware/acceptance-test-suite/compare/v1.0.0...v1.1.0) (2024-05-22)

### Features

- add release automation release please ([3aa7dee](https://github.com/shopware/acceptance-test-suite/commit/3aa7dee25877aea05651996a1245d61cd3692bc1))
