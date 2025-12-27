// A simple DOM element wrapper
export class DomElement {
    public element: HTMLElement;

    constructor(tagName: string, ...children: (DomElement | HTMLElement | string)[]) {
        this.element = document.createElement(tagName);
        this.addChildren(children);
    }
    private addChildren(children: (DomElement | HTMLElement | string)[]) {
        for (const child of children) {
            if (typeof child === 'string') {
                this.element.appendChild(document.createTextNode(child));
            } else if (child instanceof DomElement) {
                this.element.appendChild(child.render());
            } else if (child instanceof HTMLElement) {
                this.element.appendChild(child);
            }
        }
    }
    public style(styles: Partial<CSSStyleDeclaration>): this {
        for (const key in styles) {
            if (Object.prototype.hasOwnProperty.call(styles, key)) {
                const styleKey = key as any;
                this.element.style[styleKey] = styles[styleKey] as string;
            }
        }
        return this;
    }

    public settings(attributes: { [key: string]: string }): this {
        for (const key in attributes) {
            if (Object.prototype.hasOwnProperty.call(attributes, key)) {
                this.element.setAttribute(key, attributes[key]);
            }
        }
        return this;
    }

    public onClick(handler: (e: MouseEvent) => void): this {
        this.element.onclick = handler;
        return this;
    }

    public on(event: string, handler: (e: Event) => void): this {
        this.element.addEventListener(event, handler);
        return this;
    }

    public render(): HTMLElement {
        return this.element;
    }
}
type Child = DomElement | HTMLElement | string;
// Factory functions for creating elements
export const div = (...children: Child[]) => new DomElement('div', ...children);
export const h1 = (...children: Child[]) => new DomElement('h1', ...children);
export const p = (...children: Child[]) => new DomElement('p', ...children);
export const a = (...children: Child[]) => new DomElement('a', ...children);
export const span = (...children: Child[]) => new DomElement('span', ...children);
export const img = () => new DomElement('img');
export const input = () => new DomElement('input');
export const button = (...children: Child[]) => new DomElement('button', ...children);
// Base Component class for state management
export abstract class Component<S extends object = {}> {
    protected state: S;
    private _mountedElement: HTMLElement | null = null;
    private _parentSelector: string | null = null;
    constructor(initialState: S = {} as S) {
        this.state = initialState;
        this.update = this.update.bind(this); // Bind update for callbacks
    }
    // Abstract method that must be implemented by subclasses
    abstract render(): DomElement;
    protected setState(newState: Partial<S>): void {
        this.state = { ...this.state, ...newState };
        this.update(); // Trigger re-render
    }
    private update(): void {
        if (this._mountedElement && this._parentSelector) {
            // Re-render the component and replace the old element
            const newElement = this.render().render();
            const parent = document.querySelector(this._parentSelector);
            if (parent) {
                parent.replaceChild(newElement, this._mountedElement);
                this._mountedElement = newElement; // Update reference to the new element
            }
        }
    }
    // Method called by the top-level render function
    _mount(selector: string): HTMLElement {
        this._parentSelector = selector;
        this._mountedElement = this.render().render();
        return this._mountedElement;
    }
}
// The top-level render function
export function render(selector: string, component: Component | DomElement) {
    const app = document.querySelector(selector);
    if (app) {
        app.innerHTML = '';
        if (component instanceof Component) {
            app.appendChild(component._mount(selector));
        } else if (component instanceof DomElement) {
            app.appendChild(component.render());
        }
    }
}