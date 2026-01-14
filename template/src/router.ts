import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { render } from 'jutter';

const routes: { [key: string]: () => any } = {
    '/': HomePage,
    '/about': AboutPage,
};

export function handleLocation() {
    const path = window.location.pathname;
    const page = routes[path] || routes['/'];
    render('#app', page());
}

export function navigate(path: string) {
    window.history.pushState({}, '', path);
    handleLocation();
}