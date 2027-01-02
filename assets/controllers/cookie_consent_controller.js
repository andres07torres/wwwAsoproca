import { Controller } from '@hotwired/stimulus';

const STORAGE_KEY = 'asoproca_cookie_consent';

export default class extends Controller {
    static targets = [
        'dialog',
        'manageButton',
        'categories',
        'viewBtn',
        'saveBtn',
        'prefCheckbox',
        'statsCheckbox',
        'marketingCheckbox',
    ];

    connect() {
        const saved = this.#readConsent();
        if (!saved) {
            this.#showDialog();
        } else {
            this.#applyCheckboxes(saved);
            this.#showManageButton();
        }
    }

    open() {
        const saved = this.#readConsent();
        if (saved) {
            this.#applyCheckboxes(saved);
        }
        this.#showDialog();
    }

    togglePreferences() {
        const nowHidden = !this.categoriesTarget.hidden;
        this.categoriesTarget.hidden = nowHidden;
        this.viewBtnTarget.hidden = !nowHidden;
        this.saveBtnTarget.hidden = nowHidden;
    }

    acceptAll() {
        this.#saveAndClose({
            functional: true,
            preferences: true,
            statistics: true,
            marketing: true,
        });
    }

    denyAll() {
        this.#saveAndClose({
            functional: true,
            preferences: false,
            statistics: false,
            marketing: false,
        });
    }

    savePreferences() {
        this.#saveAndClose({
            functional: true,
            preferences: this.hasPrefCheckboxTarget ? this.prefCheckboxTarget.checked : false,
            statistics: this.hasStatsCheckboxTarget ? this.statsCheckboxTarget.checked : false,
            marketing: this.hasMarketingCheckboxTarget ? this.marketingCheckboxTarget.checked : false,
        });
    }

    #applyCheckboxes(consent) {
        if (this.hasPrefCheckboxTarget) {
            this.prefCheckboxTarget.checked = Boolean(consent.preferences);
        }
        if (this.hasStatsCheckboxTarget) {
            this.statsCheckboxTarget.checked = Boolean(consent.statistics);
        }
        if (this.hasMarketingCheckboxTarget) {
            this.marketingCheckboxTarget.checked = Boolean(consent.marketing);
        }
    }

    #showDialog() {
        this.dialogTarget.hidden = false;
        if (this.hasManageButtonTarget) {
            this.manageButtonTarget.hidden = true;
        }
    }

    #showManageButton() {
        this.dialogTarget.hidden = true;
        if (this.hasManageButtonTarget) {
            this.manageButtonTarget.hidden = false;
        }
    }

    #saveAndClose(consent) {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(consent));
        } catch {
            // Ignore storage errors in private browsing modes.
        }
        this.categoriesTarget.hidden = true;
        this.viewBtnTarget.hidden = false;
        this.saveBtnTarget.hidden = true;
        this.#showManageButton();
    }

    #readConsent() {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                return null;
            }
            if (raw === 'all') {
                return { functional: true, preferences: true, statistics: true, marketing: true };
            }
            if (raw === 'essential') {
                return { functional: true, preferences: false, statistics: false, marketing: false };
            }
            return JSON.parse(raw);
        } catch {
            return null;
        }
    }
}
