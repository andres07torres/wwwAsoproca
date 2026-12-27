import { Controller } from '@hotwired/stimulus';

/**
 * Controls mobile drawer state and sticky header scroll shadow.
 */
export default class extends Controller {
    static targets = ['drawer', 'toggleButton'];

    connect() {
        this.onScroll = this.handleScroll.bind(this);
        window.addEventListener('scroll', this.onScroll, { passive: true });
        this.handleScroll();
    }

    disconnect() {
        window.removeEventListener('scroll', this.onScroll);
    }

    toggle() {
        const isOpen = this.drawerTarget.classList.toggle('is-open');
        this.syncAria(isOpen);
    }

    close() {
        if (!this.hasDrawerTarget || !this.drawerTarget.classList.contains('is-open')) {
            return;
        }
        this.drawerTarget.classList.remove('is-open');
        this.syncAria(false);
    }

    handleOutsideClick(event) {
        if (!this.element.contains(event.target)) {
            this.close();
        }
    }

    handleScroll() {
        this.element.classList.toggle('is-scrolled', window.scrollY > 8);
    }

    syncAria(isOpen) {
        if (!this.hasToggleButtonTarget) {
            return;
        }
        this.toggleButtonTarget.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        this.toggleButtonTarget.setAttribute('aria-label', isOpen ? 'Cerrar navegación' : 'Abrir navegación');
    }
}
