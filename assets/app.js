import './stimulus_bootstrap.js';
/*
 * Welcome to your app's main JavaScript file!
 *
 * This file will be included onto the page via the importmap() Twig function,
 * which should already be in your base.html.twig.
 */
import './styles/app.css';

document.addEventListener('contextmenu', (event) => {
    event.preventDefault();
});

document.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    const hasModifier = event.ctrlKey || event.metaKey;

    if (
        event.key === 'F12' ||
        (hasModifier && event.shiftKey && ['i', 'j', 'c'].includes(key)) ||
        (hasModifier && key === 'u')
    ) {
        event.preventDefault();
    }
});
