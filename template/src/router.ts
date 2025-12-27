import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { render } from 'jutter';

const routes = {
    '/': HomePage,
    '/about': AboutPage,
};

export function handleLocation() {
    const path = window.location.pathname;
    const page = routes[path] || routes['/']; // Default to home page
    render('#app', page());
}

export function navigate(path: string) {
    window.history.pushState({}, '', path);
    handleLocation();
}
