import { div, h1, p, a } from 'jutter';

export function AboutPage() {
    return div(
        h1('About Us'),
        p('This is the about page. Add your content here.'),
        a('Go to Home Page')
            .settings({ href: '/', 'data-link': '' })
    )
        .settings({ class: 'about-page' });
}
