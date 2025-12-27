import { div, h1, p, a, Component } from 'jutter';

export class AboutPage extends Component {
    render() {
        return div(
            h1('About Us'),
            p('This is the about page. Add your content here.'),
            a('Go to Home Page')
                .settings({ href: '/', 'data-link': '' })
        )
            .settings({ class: 'about-page' });
    }
}
