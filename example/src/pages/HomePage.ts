import { div, h1, a, p, button, Component } from 'jutter';
import { Button } from '../components/Button';

interface HomePageState {
    count: number;
}

export class HomePage extends Component<HomePageState> {
    constructor() {
        super({ count: 0 }); // Initial state
    }

    render() {
        return div(
            h1('Welcome to the Home Page'),
            p(`You clicked the internal button ${this.state.count} times.`),
            button('Increment Counter')
                .onClick(() => this.setState({ count: this.state.count + 1 }))
                .settings({ class: 'btn' }), // Apply the btn class
            Button('Click me (external button)!', () => { // Keep existing external button for now
                alert('External Button clicked!');
            }),
            a('Go to About Page')
                .settings({ href: '/about', 'data-link': '' })
        )
            .settings({ class: 'home-page' });
    }
}
