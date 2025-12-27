import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { render, Component } from 'jutter';

interface RouteComponent {
    new(): Component;
}

const routes: { [key: string]: RouteComponent } = {
    '/': HomePage,
    '/about': AboutPage,
};

export function handleLocation() {
    const path = window.location.pathname;
    const ComponentClass = routes[path] || routes['/'];
    const componentInstance = new ComponentClass();
    render('#app', componentInstance);
}

export function navigate(path: string) {
    window.history.pushState({}, '', path);
    handleLocation();
}
