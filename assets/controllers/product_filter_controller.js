import { Controller } from '@hotwired/stimulus';

/**
 * Interactive product showcase switcher for the Products page.
 */
export default class extends Controller {
    static targets = ['tab', 'panel'];

    select(event) {
        const targetId = event.currentTarget.dataset.product;

        this.tabTargets.forEach((tab) => {
            const isActive = tab.dataset.product === targetId;
            tab.classList.toggle('is-active', isActive);
            tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });

        this.panelTargets.forEach((panel) => {
            const isMatch = panel.dataset.product === targetId;
            panel.classList.toggle('d-none', !isMatch);
            panel.setAttribute('aria-hidden', isMatch ? 'false' : 'true');
        });
    }
}
