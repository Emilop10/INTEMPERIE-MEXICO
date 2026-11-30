# Graph Report - tema-shopify  (2026-11-30)

## Corpus Check
- 280 files · ~341,781 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 5 file(s) not represented in the graph (top: .ttf 5)

## Summary
- 4663 nodes · 11864 edges · 135 communities (104 shown, 31 thin omitted)
- Extraction: 51% EXTRACTED · 49% INFERRED · 0% AMBIGUOUS · INFERRED: 5821 edges (avg confidence: 0.55)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e7b3d05e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- MenuDrawer
- product-info.js
- CartItems
- quick-order-list.js
- FacetFiltersForm
- SlideshowComponent
- PredictiveSearch
- snippets/cart-drawer.liquid
- BulkAdd
- quick-add-bulk.js
- localization-form.js
- recipient-form.js
- CustomerAddresses
- CartNotification
- pickup-availability.js
- DetailsDisclosure
- media-gallery.js
- quick-add.js
- DetailsModal
- MainSearch
- price-per-item.js
- magnify.js
- SearchForm
- PriceRange
- product-model.js
- animations.js
- product-media-modal.liquid
- share-button.liquid
- intemperie-motion.js
- pubsub.js
- quantity-popover.js
- imx-shuffle.js
- PasswordModal
- show-more.js
- constants.js
- QuantityInput
- imx-related-diversify.js
- theme.liquid
- base.css
- ModalDialog
- global.js
- VariantSelects
- product-form.js
- CartPerformance
- ProductRecommendations
- AccountIcon
- SectionId
- HTMLUpdateUtility
- SliderComponent
- featured-product.liquid
- main-product.liquid
- facets.liquid
- brand-experience.liquid
- quick-order-list-row.liquid
- footer.liquid
- collapsible-content.liquid
- multicolumn.liquid
- main-login.liquid
- featured-collection.liquid
- slideshow.liquid
- image-banner.liquid
- email-signup-banner.liquid
- brand-tokens.css
- collection-list.liquid
- image-with-text.liquid
- header-drawer.liquid
- product-media-gallery.liquid
- multirow.liquid
- section-main-product.css
- rich-text.liquid
- featured-blog.liquid
- main-blog.liquid
- main-cart-items.liquid
- header.liquid
- main-search.liquid
- main-cart-footer.liquid
- gift_card.liquid
- collage.liquid
- main-password-header.liquid
- card-product.liquid
- main-collection-product-grid.liquid
- price.liquid
- country-localization.liquid
- related-products.liquid
- main-order.liquid
- quick-add.css
- header-mega-menu.liquid
- newsletter.liquid
- product-thumbnail.liquid
- section-image-banner.css
- video.liquid
- announcement-bar.liquid
- component-image-with-text.css
- .svg-wrapper
- contact-form.liquid
- predictive-search.liquid
- article-card.liquid
- gift-card-recipient-form.liquid
- main-article.liquid
- component-complementary-products.css
- component-slideshow.css
- pickup-availability.liquid
- header-search.liquid
- icon-with-text.liquid
- main-addresses.liquid
- component-product-variant-picker.css
- t:sections.all.padding.padding_bottom
- cart-notification-product.liquid
- quantity-popover.css
- main-collection-banner.liquid
- buy-buttons.liquid
- collapsible-content.css
- loading-spinner.liquid
- section-blog-post.css
- .gradient
- section-featured-product.css
- component-volume-pricing.css
- .visually-hidden
- combo-sugerido.liquid
- header-group.json
- component-rating.css
- section-main-blog.css
- ficha-tecnica.liquid
- component-model-viewer-ui.css
- component-accordion.css
- component-product-model.css
- whatsapp-button.liquid
- component-list-menu.css
- .button-show-more
- settings.logo
- settings.meta_pixel_id
- general.cart.view
- sections.cart.new_estimated_total

## God Nodes (most connected - your core abstractions)
1. `.svg-wrapper` - 50 edges
2. `.gradient` - 50 edges
3. `.gradient` - 50 edges
4. `.svg-wrapper` - 50 edges
5. `.gradient` - 50 edges
6. `.svg-wrapper` - 50 edges
7. `.svg-wrapper` - 50 edges
8. `.svg-wrapper` - 50 edges
9. `.svg-wrapper` - 50 edges
10. `.gradient` - 50 edges

## Surprising Connections (you probably didn't know these)
- `SlideshowComponent` --inherits--> `SliderComponent`  [EXTRACTED]
  assets/global.js → assets/global.js  _Bridges community 5 → community 50_

## Import Cycles
- None detected.

## Communities (135 total, 31 thin omitted)

### Community 0 - "MenuDrawer"
Cohesion: 0.17
Nodes (6): getFocusableElements(), HeaderDrawer, MenuDrawer, addTrapFocus(), removeTrapFocus(), trapFocus()

### Community 1 - "product-info.js"
Cohesion: 0.09
Nodes (12): buildRequestUrlWithParams(), connectedCallback(), handleOptionValueChange(), handleSwapProduct(), handleUpdateProductInfo(), initializeProductSwapUtility(), initQuantityHandlers(), renderProductInfo() (+4 more)

### Community 3 - "quick-order-list.js"
Cohesion: 0.09
Nodes (23): cleanErrorMessageOnType(), connectedCallback(), constructor(), getSectionsToRender(), getTotalBar(), handleScrollIntoView(), handleSwitchVariantOnEnter(), initEventListeners() (+15 more)

### Community 4 - "FacetFiltersForm"
Cohesion: 0.11
Nodes (4): CartDrawer, FacetFiltersForm, FacetRemove, onKeyUpEscape()

### Community 7 - "snippets/cart-drawer.liquid"
Cohesion: 0.05
Nodes (54): CartDrawerItems, .active, .cart__checkout-button, cart-drawer, .cart-drawer, .cart-drawer__collection, .cart-drawer__footer, .cart-drawer__form (+46 more)

### Community 9 - "quick-add-bulk.js"
Cohesion: 0.19
Nodes (9): constructor(), getSectionsToRender(), getSectionsUrl(), listenForActiveInput(), listenForKeydown(), renderSections(), selectProgressBar(), updateMultipleQty() (+1 more)

### Community 10 - "localization-form.js"
Cohesion: 0.19
Nodes (8): closeSelector(), filterCountries(), hidePanel(), normalizeString(), onContainerKeyUp(), openSelector(), resetFilter(), <localization-form>

### Community 11 - "recipient-form.js"
Cohesion: 0.25
Nodes (11): clearErrorMessage(), clearInputFields(), constructor(), disableableFields(), disableInputFields(), displayErrorMessage(), enableInputFields(), inputFields() (+3 more)

### Community 12 - "CustomerAddresses"
Cohesion: 0.24
Nodes (3): attributes, CustomerAddresses, selectors

### Community 14 - "pickup-availability.js"
Cohesion: 0.23
Nodes (8): constructor(), fetchAvailability(), handleBodyClick(), hide(), onClickRefreshList(), update(), <pickup-availability>, <pickup-availability-drawer>

### Community 16 - "media-gallery.js"
Cohesion: 0.33
Nodes (9): announceLiveRegion(), constructor(), onSlideChanged(), playActiveMedia(), preventStickyHeader(), removeListSemantic(), setActiveMedia(), setActiveThumbnail() (+1 more)

### Community 17 - "quick-add.js"
Cohesion: 0.27
Nodes (8): hide(), preprocessHTML(), preventDuplicatedIDs(), preventVariantURLSwitching(), removeDOMElements(), removeGalleryListSemantic(), updateImageSizes(), <quick-add-modal>

### Community 20 - "price-per-item.js"
Cohesion: 0.31
Nodes (6): constructor(), getCartQuantity(), getVolumePricingArray(), onInputChange(), updatePricePerItem(), <price-per-item>

### Community 21 - "magnify.js"
Cohesion: 0.57
Nodes (6): createOverlay(), enableZoomOnHover(), magnify(), moveWithHover(), prepareOverlay(), toggleLoadingSpinner()

### Community 23 - "PriceRange"
Cohesion: 0.27
Nodes (4): PriceRange, <facet-filters-form>, <facet-remove>, <price-range>

### Community 24 - "product-model.js"
Cohesion: 0.29
Nodes (3): loadContent(), setupShopifyXR(), <product-model>

### Community 25 - "animations.js"
Cohesion: 0.60
Nodes (4): initializeScrollAnimationTrigger(), initializeScrollZoomAnimationTrigger(), onIntersection(), percentageSeen()

### Community 27 - "product-media-modal.liquid"
Cohesion: 0.10
Nodes (17): hide(), show(), showActiveMedia(), .media-modal, .product-media-modal__content, .product-media-modal, .product-media-modal__dialog, .product-media-modal__toggle (+9 more)

### Community 28 - "share-button.liquid"
Cohesion: 0.08
Nodes (17): .share-button, .share-button__button, .share-button__close, .share-button__copy, .share-button__fallback, .share-button__message, .svg-wrapper, .quick-add-hidden (+9 more)

### Community 38 - "imx-related-diversify.js"
Cohesion: 0.83
Nodes (3): pickDiverse(), run(), shuffle()

### Community 39 - "theme.liquid"
Cohesion: 0.03
Nodes (93): .js, .skip-to-content-link, .js, .js, .js, .js, .js, .js (+85 more)

### Community 40 - "base.css"
Cohesion: 0.01
Nodes (140): account-icon, .animate, .animate--ambient, .animate--fixed, .animate--hover-3d-lift, .animate--hover-vertical-lift, .animate--zoom-in, .announcement-bar (+132 more)

### Community 41 - "ModalDialog"
Cohesion: 0.24
Nodes (4): DeferredMedia, ModalDialog, ModalOpener, pauseAllMedia()

### Community 42 - "global.js"
Cohesion: 0.10
Nodes (14): BulkModal, trapFocusHandlers, <account-icon>, <bulk-modal>, <deferred-media>, <header-drawer>, <menu-drawer>, <modal-dialog> (+6 more)

### Community 44 - "product-form.js"
Cohesion: 0.33
Nodes (3): handleErrorMessage(), onSubmitHandler(), <product-form>

### Community 51 - "featured-product.liquid"
Cohesion: 0.01
Nodes (138): block.settings.text, block.settings.text_style, block.settings.heading_size, block.settings.text_style, block.settings.custom_liquid, section.settings.media_position, section.settings.padding_bottom, section.settings.padding_top (+130 more)

### Community 52 - "main-product.liquid"
Cohesion: 0.01
Nodes (132): block.settings.custom_liquid, block.settings.content, block.settings.heading, block.settings.icon, block.settings.page, block.settings.page, block.settings.text, block.settings.block_heading (+124 more)

### Community 53 - "facets.liquid"
Cohesion: 0.03
Nodes (107): .active, .active-facets, .active-facets__button, .active-facets__button-inner, .active-facets__button--light, .active-facets__button-remove, .active-facets__button-wrapper, .active-facets-mobile (+99 more)

### Community 54 - "brand-experience.liquid"
Cohesion: 0.03
Nodes (107): .product-grid, .section, .accent, .brand-exp, .brand-nav-invert, .brand-theme-dark, .brand-theme-light, .btn (+99 more)

### Community 55 - "quick-order-list-row.liquid"
Cohesion: 0.03
Nodes (93): .break, .button--tertiary, .divider, .global-media-settings, .large-up-hide, .medium-hide, .quantity__rules, .small-hide (+85 more)

### Community 56 - "footer.liquid"
Cohesion: 0.03
Nodes (92): .grid--2-col, .grid--4-col-tablet, .list-payment, .list-payment__item, .color-scheme-1, .copyright__content, .footer, .footer-block (+84 more)

### Community 57 - "collapsible-content.liquid"
Cohesion: 0.02
Nodes (94): block.settings.heading, block.settings.icon, block.settings.page, block.settings.row_content, section.settings.caption, section.settings.color_scheme, section.settings.container_color_scheme, section.settings.desktop_layout (+86 more)

### Community 58 - "multicolumn.liquid"
Cohesion: 0.03
Nodes (87): .contains-content-container, .multicolumn-card__image-wrapper, .background-none, .background-primary, .center, .grid--2-col-tablet, .grid--4-col-desktop, .icon-wrap (+79 more)

### Community 59 - "main-login.liquid"
Cohesion: 0.04
Nodes (76): .cart-count-bubble, .customer, .field, .form__message, .select, .svg-wrapper, .select, .svg-wrapper (+68 more)

### Community 60 - "featured-collection.liquid"
Cohesion: 0.03
Nodes (86): .contains-card--product, .grid--2-col-tablet-down, .slider--desktop, .grid--2-col-tablet-down, .collection, .collection__description, .collection--empty, .collection--full-width (+78 more)

### Community 61 - "slideshow.liquid"
Cohesion: 0.02
Nodes (84): .slider--everywhere, block.settings.box_align, block.settings.button_label, block.settings.button_style_secondary, block.settings.color_scheme, block.settings.heading, block.settings.heading_size, block.settings.image (+76 more)

### Community 62 - "image-banner.liquid"
Cohesion: 0.02
Nodes (84): .banner__heading, block.settings.heading, block.settings.heading_size, block.settings.text, block.settings.text_style, block.settings.button_label_1, block.settings.button_label_2, block.settings.button_link_1 (+76 more)

### Community 63 - "email-signup-banner.liquid"
Cohesion: 0.03
Nodes (78): .content-container--full-width-mobile, .banner__box, .banner--content-align-center, .banner--content-align-right, .banner--desktop-transparent, .banner__media, .banner--mobile-bottom, .banner--mobile-content-align-left (+70 more)

### Community 64 - "brand-tokens.css"
Cohesion: 0.03
Nodes (79): .brand-theme-light, .card-information, .cart-drawer, cart-drawer-items, .cart-item__details, .cart-item__final-price, .cart-item__image, .cart-item__media (+71 more)

### Community 65 - "collection-list.liquid"
Cohesion: 0.03
Nodes (78): .collection-list, .contains-card--collection, .grid, .grid__item, .page-width-desktop, .slider--tablet, .title-wrapper--self-padded-mobile, .title-wrapper--self-padded-tablet-down (+70 more)

### Community 66 - "image-with-text.liquid"
Cohesion: 0.02
Nodes (80): block.settings.heading, block.settings.heading_size, block.settings.caption, block.settings.text_size, block.settings.text_style, block.settings.text, block.settings.text_style, block.settings.button_label (+72 more)

### Community 67 - "header-drawer.liquid"
Cohesion: 0.06
Nodes (63): .link, .list-social, .list-social__item, .list-social__link, .list-unstyled, .link, .list-social, .list-social__item (+55 more)

### Community 68 - "product-media-gallery.liquid"
Cohesion: 0.03
Nodes (74): .contains-media, .grid--peek, .slider-button, .slider-button--next, .slider-button--prev, .slider, .slider--mobile, .product__column-sticky (+66 more)

### Community 69 - "multirow.liquid"
Cohesion: 0.03
Nodes (72): .caption-with-letter-spacing--medium, .grid--1-col, .grid--gapless, block.settings.button_label, block.settings.button_link, block.settings.caption, block.settings.heading, block.settings.image (+64 more)

### Community 70 - "section-main-product.css"
Cohesion: 0.03
Nodes (69): .accordion__content, .active, .featured-product, .focused, .icon-3d-model, .icon, .icon-checkmark, .icon-inventory-status (+61 more)

### Community 71 - "rich-text.liquid"
Cohesion: 0.03
Nodes (68): .content-container--full-width, .left, .rich-text, .rich-text__blocks, .rich-text__buttons, .rich-text__buttons--multiple, .rich-text--full-width, .rich-text__wrapper (+60 more)

### Community 72 - "featured-blog.liquid"
Cohesion: 0.04
Nodes (66): .contains-card--article, .grid--2-col-tablet, .page-width-tablet, .slider__slide--full-width, .article, .article-card, .article-card__excerpt, .article-card__footer (+58 more)

### Community 73 - "main-blog.liquid"
Cohesion: 0.05
Nodes (63): .animate--fade-in, .animate--slide-in, .article, .blog-articles, .h0, .page-width, .page-width--narrow, .placeholder (+55 more)

### Community 74 - "main-cart-items.liquid"
Cohesion: 0.05
Nodes (60): .cart-item__price-wrapper, .quantity, .quantity__button, .quantity__input, .quantity, .quantity__button, .quantity__input, .quantity (+52 more)

### Community 75 - "header.liquid"
Cohesion: 0.03
Nodes (63): .drawer-menu, .header, .header--has-app, .header--has-menu, .header__heading, .header__heading-link, .header__heading-logo-wrapper, .header__icon--account (+55 more)

### Community 76 - "main-search.liquid"
Cohesion: 0.04
Nodes (59): .card--card, .facets, .select__select, .card--card, .facet-filters, .facet-filters__field, .facets-vertical, .product-count__text (+51 more)

### Community 77 - "main-cart-footer.liquid"
Cohesion: 0.04
Nodes (57): .isolate, .im-trust-item, .im-trust-note, .cart, .cart__blocks, .cart__checkout-button, .cart__contents, .cart__ctas (+49 more)

### Community 78 - "gift_card.liquid"
Cohesion: 0.04
Nodes (58): .gradient, .gradient, .gradient, .gradient, .badge, .badge--expired, .button--secondary, .focused (+50 more)

### Community 79 - "collage.liquid"
Cohesion: 0.04
Nodes (52): .collage__item, .icon, .modal-video, .modal-video__content, .modal-video__content-info, .modal-video__toggle, .modal-video__video, block.settings.image (+44 more)

### Community 80 - "main-password-header.liquid"
Cohesion: 0.05
Nodes (50): .h2, .modal__toggle-close, .modal__toggle, .modal__toggle-open, .h2, details-modal, .email-signup-banner__box, .full-height (+42 more)

### Community 81 - "card-product.liquid"
Cohesion: 0.05
Nodes (48): .card--shape, .product-card-wrapper, .article-card, .caption, .card, .card-article-info, .card__badge, .card__caption (+40 more)

### Community 82 - "main-collection-product-grid.liquid"
Cohesion: 0.04
Nodes (50): .facet-filters__label, .facet-filters__sort, .facets, .facets-vertical-form, .facets-wrapper, .facets-wrapper--no-filters, .product-count-vertical, .product-grid-container (+42 more)

### Community 83 - "price.liquid"
Cohesion: 0.05
Nodes (47): .badge, .caption, .visually-hidden--inline, .price, .price__container, .price-item, .price, .price__container (+39 more)

### Community 84 - "country-localization.liquid"
Cohesion: 0.07
Nodes (44): .button--small, .caption-large, .disclosure, .disclosure__link, .disclosure__list-wrapper, .localization-form__select, .localization-selector, .visibility-hidden (+36 more)

### Community 85 - "related-products.liquid"
Cohesion: 0.04
Nodes (44): .related-products, .related-products, .related-products__heading, section.settings.color_scheme, section.settings.columns_desktop, section.settings.columns_mobile, section.settings.heading, section.settings.heading_size (+36 more)

### Community 86 - "main-order.liquid"
Cohesion: 0.05
Nodes (44): .account, .activate, .addresses, .cart-discount, #customer_login_guest, .customer__title, .field, .form__message (+36 more)

### Community 87 - "quick-add.css"
Cohesion: 0.04
Nodes (45): .card--card, .card__content, .card__information-volume-pricing-note, .featured-product, .grid__item, .icon, .product__column-sticky, .product--columns (+37 more)

### Community 88 - "header-mega-menu.liquid"
Cohesion: 0.07
Nodes (41): .focus-inset, .global-settings-popup, .header__active-menu-item, .header__inline-menu, .header__menu-item, .header__submenu, .link--text, .list-menu (+33 more)

### Community 89 - "newsletter.liquid"
Cohesion: 0.05
Nodes (42): .center, .content-container, .field, .field__input, .focused, .icon, .newsletter-form, .newsletter-form__button (+34 more)

### Community 90 - "product-thumbnail.liquid"
Cohesion: 0.06
Nodes (38): .deferred-media, .deferred-media__poster-button, .global-media-settings--no-shadow, .media--transparent, .product__media, .product-media-container, .deferred-media, .deferred-media__poster-button (+30 more)

### Community 91 - "section-image-banner.css"
Cohesion: 0.05
Nodes (41): .animate--fixed, .animate--zoom-in, .banner--adapt, .banner--adapt_image, .banner__box, .banner__buttons, .banner__buttons--multiple, .banner__content (+33 more)

### Community 92 - "video.liquid"
Cohesion: 0.06
Nodes (40): .global-media-settings--full-width, .media--landscape, .title-wrapper, .title-wrapper--no-top-margin, .media-fit-cover, .deferred-media, .deferred-media__poster, .global-media-settings--full-width (+32 more)

### Community 93 - "announcement-bar.liquid"
Cohesion: 0.05
Nodes (39): .animate-arrow, .h5, .animate-arrow, .icon, .utility-bar, block.settings.link, block.settings.text, section.settings.auto_rotate (+31 more)

### Community 94 - "component-image-with-text.css"
Cohesion: 0.05
Nodes (39): .animate--ambient, .animate--zoom-in, .background-transparent, .backround-transparent, .collapse-borders, .collapse-corners, .collapse-padding, .grid (+31 more)

### Community 95 - ".svg-wrapper"
Cohesion: 0.07
Nodes (36): .light, .motion-reduce, .pagination__item, .pagination__item--current, .pagination-wrapper, .svg-wrapper, .icon, .icon-caret (+28 more)

### Community 96 - "contact-form.liquid"
Cohesion: 0.09
Nodes (36): .button, .text-body, .title, .button, .button, .button, .button, .button (+28 more)

### Community 97 - "predictive-search.liquid"
Cohesion: 0.08
Nodes (36): .header, .icon-arrow, predictive-search, .predictive-search__heading, .predictive-search__image, .predictive-search__item, .predictive-search__item-content, .predictive-search__item-content--centered (+28 more)

### Community 98 - "article-card.liquid"
Cohesion: 0.08
Nodes (36): .article-card-wrapper, .card, .card__inner, .card__media, .card--text, .card-wrapper, .collection-card-wrapper, .full-unstyled-link (+28 more)

### Community 99 - "gift-card-recipient-form.liquid"
Cohesion: 0.07
Nodes (32): .field__input, .field__label, .form__label, .text-area, .field-currency, .field__label, .field__input, .field__input (+24 more)

### Community 100 - "main-article.liquid"
Cohesion: 0.06
Nodes (33): .background-secondary, .circle-divider, .element-margin-top, .field--with-error, .form-status, .form-status-list, .right, .right (+25 more)

### Community 101 - "component-complementary-products.css"
Cohesion: 0.07
Nodes (29): .accordion, .card__badge, .card--card, .card__content, .card__heading, .card--horizontal, .card__information, .card__inner (+21 more)

### Community 102 - "component-slideshow.css"
Cohesion: 0.07
Nodes (28): .banner--adapt_image, .banner__box, .banner__content, .banner, .banner--mobile-bottom, .icon, .icon-pause, .icon-play (+20 more)

### Community 103 - "pickup-availability.liquid"
Cohesion: 0.10
Nodes (24): .h3, .h4, .underlined-link, .h3, .icon, .icon-unavailable, .pickup-availability-address, .pickup-availability-button (+16 more)

### Community 104 - "header-search.liquid"
Cohesion: 0.08
Nodes (23): .field__button, .header__icon, .header__icon-close, .header__icon--summary, .header__search, .modal__close-button, .modal__content, .modal-overlay (+15 more)

### Community 105 - "icon-with-text.liquid"
Cohesion: 0.08
Nodes (25): .inline-richtext, .inline-richtext, .icon-with-text, .icon-with-text__item, .icon-with-text--text-only, block.settings.heading_1, block.settings.heading_2, block.settings.heading_3 (+17 more)

### Community 106 - "main-addresses.liquid"
Cohesion: 0.08
Nodes (25): section.settings.padding_bottom, section.settings.padding_top, customer.account.return, customer.addresses.add, customer.addresses.add_new, customer.addresses.address1, customer.addresses.address2, customer.addresses.cancel (+17 more)

### Community 107 - "component-product-variant-picker.css"
Cohesion: 0.11
Nodes (20): .dropdown-swatch, .focused, .form__label, .product-form__input, .product-form__input--dropdown, .product-form__input--pill, .product-form__input--swatch, .product--no-media (+12 more)

### Community 108 - "t:sections.all.padding.padding_bottom"
Cohesion: 0.09
Nodes (21): section.settings.color_scheme, section.settings.custom_liquid, section.settings.padding_bottom, section.settings.padding_top, section.settings.padding_bottom, section.settings.padding_top, section.settings.show_image, section.settings.show_sku (+13 more)

### Community 109 - "cart-notification-product.liquid"
Cohesion: 0.09
Nodes (21): .caption-with-letter-spacing, .cart-item, .product-option, .active, .animate, .cart-notification, cart-notification, .cart-notification__close (+13 more)

### Community 110 - "quantity-popover.css"
Cohesion: 0.09
Nodes (22): .button-close, .divider, .focused, .icon, .quantity, quantity-popover, .quantity-popover-container, .quantity-popover-container--empty (+14 more)

### Community 111 - "main-collection-banner.liquid"
Cohesion: 0.12
Nodes (20): .media, .collection-hero, .collection-hero__title, .media, .collection-hero, .collection-hero__description, .collection-hero__image-container, .collection-hero__inner (+12 more)

### Community 112 - "buy-buttons.liquid"
Cohesion: 0.10
Nodes (19): .button--full-width, .button--secondary, .product-form__buttons, .button--secondary, .form, .product-form__buttons, .product-form, .product-form__error-message-wrapper (+11 more)

### Community 113 - "collapsible-content.css"
Cohesion: 0.10
Nodes (19): .accordion, .accordion__content, .accordion__title, .caption-with-letter-spacing, .collapsible-content, .collapsible-content__grid, .collapsible-content__grid-item, .collapsible-content__grid--reverse (+11 more)

### Community 114 - "loading-spinner.liquid"
Cohesion: 0.12
Nodes (16): .hidden, .loading__spinner, .progress-bar, .progress-bar-container, .progress-bar-value, .loading__spinner, .hidden, .loading__spinner (+8 more)

### Community 115 - "section-blog-post.css"
Cohesion: 0.11
Nodes (18): .article-template, .article-template__back, .article-template__comment-fields, .article-template__comment-warning, .article-template__comment-wrapper, .article-template__comments, .article-template__comments-comment, .article-template__comments-fields (+10 more)

### Community 116 - ".gradient"
Cohesion: 0.12
Nodes (15): .collage, .collage-card, .collage-card__link, .collage__item, .collage__item--collection, .collage__item--left, .collage__item--product, .collage__item--right (+7 more)

### Community 117 - "section-featured-product.css"
Cohesion: 0.15
Nodes (12): .background-secondary, .featured-product, .placeholder-svg, .product__info-wrapper, .product-media-container, .product__media-item, .product__media-list, .product__media-wrapper (+4 more)

### Community 118 - "component-volume-pricing.css"
Cohesion: 0.17
Nodes (11): .label-show-more, .price-per-item, price-per-item, .price-per-item__container, .price__regular, .product-form__input, .product--no-media, show-more-button (+3 more)

### Community 119 - ".visually-hidden"
Cohesion: 0.18
Nodes (10): .disabled, .visually-hidden, .visually-hidden, .disabled, .disabled, .label-unavailable, block.settings.swatch_shape, block.settings.swatch_shape (+2 more)

### Community 120 - "combo-sugerido.liquid"
Cohesion: 0.18
Nodes (9): .im-combo, .im-combo__body, .im-combo__kicker, .im-combo__media, .im-combo__pitch, .im-combo__price, .im-combo__title, settings.envio_umbral_centavos (+1 more)

### Community 121 - "header-group.json"
Cohesion: 0.20
Nodes (8): .im-promesas, .im-promesas__group, .im-promesas__item, .im-promesas__item--lanzamiento, .im-promesas__item--origen, .im-promesas__track, .im-promesas__viewport, section.settings.mostrar

### Community 122 - "component-rating.css"
Cohesion: 0.22
Nodes (8): .card-wrapper, .product, .product--no-media, .rating, .rating-count, .rating-star, .rating-text, .rating-wrapper

### Community 123 - "section-main-blog.css"
Cohesion: 0.22
Nodes (8): .article-card__image--large, .article-card__image--medium, .article-card__image--small, .blog-articles, .blog-articles--collage, .card, .card-wrapper, .ratio

### Community 124 - "ficha-tecnica.liquid"
Cohesion: 0.22
Nodes (8): .im-ficha, .im-ficha__key, .im-ficha__list, .im-ficha__row, .im-ficha__row--full, .im-ficha__title, .im-ficha__val, metafields.custom.especificaciones

### Community 125 - "component-model-viewer-ui.css"
Cohesion: 0.25
Nodes (7): .focus-visible, .shopify-model-viewer-ui, .shopify-model-viewer-ui__button, .shopify-model-viewer-ui__button--control, .shopify-model-viewer-ui__button--poster, .shopify-model-viewer-ui__controls-area, .shopify-model-viewer-ui__poster-control-icon

### Community 126 - "component-accordion.css"
Cohesion: 0.33
Nodes (5): .accordion, .accordion__content, .accordion__title, .icon-caret, .summary__title

### Community 127 - "component-product-model.css"
Cohesion: 0.33
Nodes (5): .active, .icon, .product__xr-button, .shopify-design-mode, slider-component

### Community 128 - "whatsapp-button.liquid"
Cohesion: 0.33
Nodes (5): settings.wa_label, settings.wa_message, settings.wa_message_product, settings.wa_number, settings.wa_show

### Community 129 - "component-list-menu.css"
Cohesion: 0.40
Nodes (4): .list-menu--disclosure, .list-menu__item--active, .list-menu--right, .localization-selector

## Ambiguous Edges - Review These
- `password.liquid` → `settings.media_padding`  [AMBIGUOUS]
  layout/password.liquid · relation: references
- `theme.liquid` → `settings.media_padding`  [AMBIGUOUS]
  layout/theme.liquid · relation: references
- `featured-product.liquid` → `t:sections.main-product.blocks.icon_with_text.settings.content.info`  [AMBIGUOUS]
  sections/featured-product.liquid · relation: references
- `featured-product.liquid` → `t:sections.main-product.blocks.icon_with_text.settings.content.label`  [AMBIGUOUS]
  sections/featured-product.liquid · relation: references
- `featured-product.liquid` → `<volume-pricing>`  [AMBIGUOUS]
  sections/featured-product.liquid · relation: references
- `featured-product.liquid` → `metafields.reviews.rating`  [AMBIGUOUS]
  sections/featured-product.liquid · relation: references
- `featured-product.liquid` → `metafields.reviews.rating_count`  [AMBIGUOUS]
  sections/featured-product.liquid · relation: references
- `main-cart-items.liquid` → `<volume-pricing>`  [AMBIGUOUS]
  sections/main-cart-items.liquid · relation: references
- `main-password-header.liquid` → `assets/icon-error`  [AMBIGUOUS]
  sections/main-password-header.liquid · relation: references
- `main-product.liquid` → `metafields.judgeme.all_reviews_count`  [AMBIGUOUS]
  sections/main-product.liquid · relation: references
- `main-product.liquid` → `metafields.judgeme.all_reviews_rating`  [AMBIGUOUS]
  sections/main-product.liquid · relation: references
- `main-product.liquid` → `metafields.judgeme.shop_reviews_count`  [AMBIGUOUS]
  sections/main-product.liquid · relation: references
- `main-product.liquid` → `metafields.judgeme.widget`  [AMBIGUOUS]
  sections/main-product.liquid · relation: references
- `main-product.liquid` → `<volume-pricing>`  [AMBIGUOUS]
  sections/main-product.liquid · relation: references
- `main-product.liquid` → `metafields.judgeme.badge`  [AMBIGUOUS]
  sections/main-product.liquid · relation: references
- `main-product.liquid` → `metafields.reviews.rating`  [AMBIGUOUS]
  sections/main-product.liquid · relation: references
- `main-product.liquid` → `metafields.reviews.rating_count`  [AMBIGUOUS]
  sections/main-product.liquid · relation: references
- `main-search.liquid` → `section.settings.product_show_vendor`  [AMBIGUOUS]
  sections/main-search.liquid · relation: references
- `pickup-availability.liquid` → `<pickup-availability-preview>`  [AMBIGUOUS]
  sections/pickup-availability.liquid · relation: references
- `article-card.liquid` → `section.settings.media_height`  [AMBIGUOUS]
  snippets/article-card.liquid · relation: references
- `buy-buttons.liquid` → `<pickup-availability-preview>`  [AMBIGUOUS]
  snippets/buy-buttons.liquid · relation: references
- `card-product.liquid` → `<volume-pricing>`  [AMBIGUOUS]
  snippets/card-product.liquid · relation: references
- `card-product.liquid` → `metafields.judgeme.badge`  [AMBIGUOUS]
  snippets/card-product.liquid · relation: references
- `card-product.liquid` → `metafields.reviews.rating`  [AMBIGUOUS]
  snippets/card-product.liquid · relation: references
- `card-product.liquid` → `metafields.reviews.rating_count`  [AMBIGUOUS]
  snippets/card-product.liquid · relation: references
- `snippets/cart-drawer.liquid` → `<volume-pricing>`  [AMBIGUOUS]
  snippets/cart-drawer.liquid · relation: references
- `combo-sugerido.liquid` → `metafields.custom.combo_sugerido`  [AMBIGUOUS]
  snippets/combo-sugerido.liquid · relation: references
- `ficha-tecnica.liquid` → `metafields.custom.especificaciones`  [AMBIGUOUS]
  snippets/ficha-tecnica.liquid · relation: references
- `product-media.liquid` → `assets/icon-3d-model`  [AMBIGUOUS]
  snippets/product-media.liquid · relation: references
- `quick-order-list-row.liquid` → `<volume-pricing>`  [AMBIGUOUS]
  snippets/quick-order-list-row.liquid · relation: references
- `gift_card.liquid` → `settings.color_background`  [AMBIGUOUS]
  templates/gift_card.liquid · relation: references

## Knowledge Gaps
- **1658 isolated node(s):** `settings.media_padding`, `settings.media_padding`, `settings.popup_border_thickness`, `settings.popup_border_opacity`, `settings.popup_corner_radius` (+1653 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 2283 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `SliderComponent` connect `SliderComponent` to `global.js`, `SlideshowComponent`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **Are the 49 inferred relationships involving `.svg-wrapper` (e.g. with `announcement-bar.liquid` and `cart-icon-bubble.liquid`) actually correct?**
  _`.svg-wrapper` has 49 INFERRED edges - model-reasoned connections that need verification._
- **What connects `settings.media_padding`, `settings.media_padding`, `settings.popup_border_thickness` to the rest of the system?**
  _1658 weakly-connected nodes found - possible missing edges._
- **Should `product-info.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08735632183908046 - nodes in this community are weakly interconnected._
- **Why does `.visually-hidden` connect `.visually-hidden` to `snippets/cart-drawer.liquid`, `share-button.liquid`, `theme.liquid`, `base.css`, `featured-product.liquid`, `main-product.liquid`, `facets.liquid`, `quick-order-list-row.liquid`, `footer.liquid`, `collapsible-content.liquid`, `multicolumn.liquid`, `main-login.liquid`, `featured-collection.liquid`, `slideshow.liquid`, `collection-list.liquid`, `header-drawer.liquid`, `product-media-gallery.liquid`, `featured-blog.liquid`, `main-cart-items.liquid`, `header.liquid`, `main-search.liquid`, `main-password-header.liquid`, `card-product.liquid`, `price.liquid`, `country-localization.liquid`, `main-order.liquid`, `product-thumbnail.liquid`, `announcement-bar.liquid`, `.svg-wrapper`, `contact-form.liquid`, `predictive-search.liquid`, `gift-card-recipient-form.liquid`, `header-search.liquid`, `main-collection-banner.liquid`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `password.liquid` and `settings.media_padding`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._
- **What is the exact relationship between `theme.liquid` and `settings.media_padding`?**
  _Edge tagged AMBIGUOUS (relation: references) - confidence is low._