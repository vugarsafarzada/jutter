import { div, h1, a } from 'jutter';
import { Button } from '../components/Button';

export function HomePage() {
    return div(
        h1('Welcome to the Home Page'),
        Button('Click me!', () => {
            alert('Button clicked!');
        }),
        a('Go to About Page')
            .settings({ href: '/about', 'data-link': '' })
    )
        .settings({ class: 'home-page' });
}
