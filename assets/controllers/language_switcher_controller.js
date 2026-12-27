import { Controller } from '@hotwired/stimulus';

const STORAGE_KEY = 'asoproca_lang';

/**
 * Switches navbar text and inline flag icons between ES and EN without asset flash.
 */
export default class extends Controller {
    static targets = ['button', 'flagEs', 'flagEn', 'label'];

    connect() {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        this.lang = saved === 'en' ? 'en' : 'es';
        this.applyLanguage();
    }

    toggle() {
        this.lang = this.lang === 'es' ? 'en' : 'es';
        window.localStorage.setItem(STORAGE_KEY, this.lang);

        if (this.hasButtonTarget) {
            this.buttonTarget.classList.add('is-switching');
            window.clearTimeout(this.switchTimer);
            this.switchTimer = window.setTimeout(() => {
                this.buttonTarget.classList.remove('is-switching');
            }, 300);
        }

        this.applyLanguage();
    }

    applyLanguage() {
        const isEn = this.lang === 'en';
        document.documentElement.lang = this.lang;

        if (this.hasLabelTarget) {
            this.labelTarget.textContent = isEn ? 'EN' : 'ES';
        }
        if (this.hasFlagEsTarget && this.hasFlagEnTarget) {
            this.flagEsTarget.classList.toggle('is-hidden', isEn);
            this.flagEnTarget.classList.toggle('is-hidden', !isEn);
        }
        if (this.hasButtonTarget) {
            this.buttonTarget.setAttribute(
                'aria-label',
                isEn ? 'Cambiar idioma a español' : 'Cambiar idioma a inglés'
            );
        }

        document.querySelectorAll('[data-i18n-es][data-i18n-en]').forEach((el) => {
            const text = isEn ? el.dataset.i18nEn : el.dataset.i18nEs;
            const labelEl = el.querySelector('.site-navbar__cta-label, .hero-btn-label');
            if (labelEl) {
                labelEl.textContent = text;
            } else {
                el.textContent = text;
            }
        });
    }
}
