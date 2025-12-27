import { handleLocation, navigate } from './router';

window.addEventListener('popstate', handleLocation);
document.addEventListener('DOMContentLoaded', () => {
    document.body.addEventListener('click', e => {
        if (e.target && (e.target as HTMLElement).matches('[data-link]')) {
            e.preventDefault();
            navigate((e.target as HTMLAnchorElement).href);
        }
    });
    handleLocation();
});