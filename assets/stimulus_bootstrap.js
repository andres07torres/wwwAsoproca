import { startStimulusApp, registerControllers } from 'vite-plugin-symfony/stimulus/helpers';
import './controllers/csrf_protection_controller.js';
import NavbarController from './controllers/navbar_controller.js';
import LanguageSwitcherController from './controllers/language_switcher_controller.js';
import HeroCarouselController from './controllers/hero_carousel_controller.js';
import ProductFilterController from './controllers/product_filter_controller.js';
import CookieConsentController from './controllers/cookie_consent_controller.js';

const app = startStimulusApp();
registerControllers(
    app,
    import.meta.glob(['./controllers/*_controller.js', '!./controllers/csrf_protection_controller.js'], {
        query: '?stimulus',
        eager: true,
    }),
);
app.register('navbar', NavbarController);
app.register('language-switcher', LanguageSwitcherController);
app.register('hero-carousel', HeroCarouselController);
app.register('product-filter', ProductFilterController);
app.register('cookie-consent', CookieConsentController);
