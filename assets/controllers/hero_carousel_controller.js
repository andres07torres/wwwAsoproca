import { Controller } from '@hotwired/stimulus';

/**
 * Accessible Bootstrap-styled hero carousel with autoplay, pause-on-hover, keyboard, and swipe support.
 */
export default class extends Controller {
    static targets = ['slide', 'indicator'];
    static values = {
        interval: { type: Number, default: 6000 },
    };

    connect() {
        this.index = 0;
        this.touchStartX = 0;
        this.updateUI();
        this.startAutoplay();
    }

    disconnect() {
        this.stopAutoplay();
    }

    next() {
        this.goTo((this.index + 1) % this.slideTargets.length);
    }

    prev() {
        this.goTo((this.index - 1 + this.slideTargets.length) % this.slideTargets.length);
    }

    select(event) {
        const targetIndex = Number(event.currentTarget.dataset.slideIndex);
        if (!Number.isNaN(targetIndex)) {
            this.goTo(targetIndex);
        }
    }

    goTo(nextIndex) {
        if (nextIndex === this.index || this.slideTargets.length === 0) {
            return;
        }
        this.index = nextIndex;
        this.updateUI();
        this.restartAutoplay();
    }

    pause() {
        this.stopAutoplay();
    }

    resume() {
        this.startAutoplay();
    }

    handleKeydown(event) {
        if (event.key === 'ArrowRight') {
            event.preventDefault();
            this.next();
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            this.prev();
        }
    }

    handleTouchStart(event) {
        if (event.touches.length > 0) {
            this.touchStartX = event.touches[0].clientX;
        }
    }

    handleTouchEnd(event) {
        if (event.changedTouches.length === 0) {
            return;
        }
        const deltaX = event.changedTouches[0].clientX - this.touchStartX;
        if (Math.abs(deltaX) > 45) {
            if (deltaX < 0) {
                this.next();
            } else {
                this.prev();
            }
        }
    }

    startAutoplay() {
        this.stopAutoplay();
        if (this.intervalValue > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            this.timer = window.setInterval(() => this.next(), this.intervalValue);
        }
    }

    stopAutoplay() {
        if (this.timer) {
            window.clearInterval(this.timer);
            this.timer = null;
        }
    }

    restartAutoplay() {
        this.startAutoplay();
    }

    updateUI() {
        this.slideTargets.forEach((slide, idx) => {
            const isActive = idx === this.index;
            slide.classList.toggle('active', isActive);
            slide.setAttribute('aria-hidden', isActive ? 'false' : 'true');
        });

        this.indicatorTargets.forEach((dot, idx) => {
            const isActive = idx === this.index;
            dot.classList.toggle('active', isActive);
            dot.setAttribute('aria-current', isActive ? 'true' : 'false');
        });
    }
}
