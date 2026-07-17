import { initBackground } from './modules/background.js';
import { initReveals } from './modules/reveal.js';
import { initConfirmDialogs } from './modules/confirm.js';
import { initTheme, initSidebar } from './modules/theme.js';

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initSidebar();
    initBackground();
    initReveals();
    initConfirmDialogs();
});
