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
export const h2 = (...children: Child[]) => new DomElement('h2', ...children);
export const h3 = (...children: Child[]) => new DomElement('h3', ...children);
export const h4 = (...children: Child[]) => new DomElement('h4', ...children);
export const h5 = (...children: Child[]) => new DomElement('h5', ...children);
export const h6 = (...children: Child[]) => new DomElement('h6', ...children);
export const hgroup = (...children: Child[]) => new DomElement('hgroup', ...children);
export const p = (...children: Child[]) => new DomElement('p', ...children);
export const a = (...children: Child[]) => new DomElement('a', ...children);
export const span = (...children: Child[]) => new DomElement('span', ...children);
export const strong = (...children: Child[]) => new DomElement('strong', ...children);
export const em = (...children: Child[]) => new DomElement('em', ...children);
export const small = (...children: Child[]) => new DomElement('small', ...children);
export const b = (...children: Child[]) => new DomElement('b', ...children);
export const i = (...children: Child[]) => new DomElement('i', ...children);
export const u = (...children: Child[]) => new DomElement('u', ...children);
export const bdi = (...children: Child[]) => new DomElement('bdi', ...children);
export const bdo = (...children: Child[]) => new DomElement('bdo', ...children);
export const s = (...children: Child[]) => new DomElement('s', ...children);
export const cite = (...children: Child[]) => new DomElement('cite', ...children);
export const q = (...children: Child[]) => new DomElement('q', ...children);
export const dfn = (...children: Child[]) => new DomElement('dfn', ...children);
export const abbr = (...children: Child[]) => new DomElement('abbr', ...children);
export const time = (...children: Child[]) => new DomElement('time', ...children);
export const mark = (...children: Child[]) => new DomElement('mark', ...children);
export const del = (...children: Child[]) => new DomElement('del', ...children);
export const ins = (...children: Child[]) => new DomElement('ins', ...children);
export const sub = (...children: Child[]) => new DomElement('sub', ...children);
export const sup = (...children: Child[]) => new DomElement('sup', ...children);
export const kbd = (...children: Child[]) => new DomElement('kbd', ...children);
export const samp = (...children: Child[]) => new DomElement('samp', ...children);
export const variable = (...children: Child[]) => new DomElement('var', ...children);
export const data = (...children: Child[]) => new DomElement('data', ...children);
export const ruby = (...children: Child[]) => new DomElement('ruby', ...children);
export const rb = (...children: Child[]) => new DomElement('rb', ...children);
export const rt = (...children: Child[]) => new DomElement('rt', ...children);
export const rp = (...children: Child[]) => new DomElement('rp', ...children);
export const pre = (...children: Child[]) => new DomElement('pre', ...children);
export const code = (...children: Child[]) => new DomElement('code', ...children);
export const blockquote = (...children: Child[]) => new DomElement('blockquote', ...children);
export const img = () => new DomElement('img');
export const input = () => new DomElement('input');
export const textarea = (...children: Child[]) => new DomElement('textarea', ...children);
export const button = (...children: Child[]) => new DomElement('button', ...children);
export const ul = (...children: Child[]) => new DomElement('ul', ...children);
export const ol = (...children: Child[]) => new DomElement('ol', ...children);
export const li = (...children: Child[]) => new DomElement('li', ...children);
export const form = (...children: Child[]) => new DomElement('form', ...children);
export const label = (...children: Child[]) => new DomElement('label', ...children);
export const select = (...children: Child[]) => new DomElement('select', ...children);
export const fieldset = (...children: Child[]) => new DomElement('fieldset', ...children);
export const legend = (...children: Child[]) => new DomElement('legend', ...children);
export const option = (...children: Child[]) => new DomElement('option', ...children);
export const optgroup = (...children: Child[]) => new DomElement('optgroup', ...children);
export const datalist = (...children: Child[]) => new DomElement('datalist', ...children);
export const output = (...children: Child[]) => new DomElement('output', ...children);
export const table = (...children: Child[]) => new DomElement('table', ...children);
export const caption = (...children: Child[]) => new DomElement('caption', ...children);
export const thead = (...children: Child[]) => new DomElement('thead', ...children);
export const tbody = (...children: Child[]) => new DomElement('tbody', ...children);
export const tfoot = (...children: Child[]) => new DomElement('tfoot', ...children);
export const tr = (...children: Child[]) => new DomElement('tr', ...children);
export const td = (...children: Child[]) => new DomElement('td', ...children);
export const th = (...children: Child[]) => new DomElement('th', ...children);
export const col = () => new DomElement('col');
export const colgroup = (...children: Child[]) => new DomElement('colgroup', ...children);
export const header = (...children: Child[]) => new DomElement('header', ...children);
export const footer = (...children: Child[]) => new DomElement('footer', ...children);
export const nav = (...children: Child[]) => new DomElement('nav', ...children);
export const section = (...children: Child[]) => new DomElement('section', ...children);
export const article = (...children: Child[]) => new DomElement('article', ...children);
export const aside = (...children: Child[]) => new DomElement('aside', ...children);
export const main = (...children: Child[]) => new DomElement('main', ...children);
export const address = (...children: Child[]) => new DomElement('address', ...children);
export const figure = (...children: Child[]) => new DomElement('figure', ...children);
export const figcaption = (...children: Child[]) => new DomElement('figcaption', ...children);
export const dl = (...children: Child[]) => new DomElement('dl', ...children);
export const dt = (...children: Child[]) => new DomElement('dt', ...children);
export const dd = (...children: Child[]) => new DomElement('dd', ...children);
export const menu = (...children: Child[]) => new DomElement('menu', ...children);
export const br = () => new DomElement('br');
export const hr = () => new DomElement('hr');
export const wbr = () => new DomElement('wbr');
export const iframe = (...children: Child[]) => new DomElement('iframe', ...children);
export const canvas = (...children: Child[]) => new DomElement('canvas', ...children);
export const video = (...children: Child[]) => new DomElement('video', ...children);
export const audio = (...children: Child[]) => new DomElement('audio', ...children);
export const source = () => new DomElement('source');
export const track = () => new DomElement('track');
export const embed = () => new DomElement('embed');
export const object = (...children: Child[]) => new DomElement('object', ...children);
export const param = () => new DomElement('param');
export const picture = (...children: Child[]) => new DomElement('picture', ...children);
export const map = (...children: Child[]) => new DomElement('map', ...children);
export const area = () => new DomElement('area');
export const template = (...children: Child[]) => new DomElement('template', ...children);
export const slot = (...children: Child[]) => new DomElement('slot', ...children);
export const details = (...children: Child[]) => new DomElement('details', ...children);
export const summary = (...children: Child[]) => new DomElement('summary', ...children);
export const dialog = (...children: Child[]) => new DomElement('dialog', ...children);
export const progress = (...children: Child[]) => new DomElement('progress', ...children);
export const meter = (...children: Child[]) => new DomElement('meter', ...children);
export const html = (...children: Child[]) => new DomElement('html', ...children);
export const head = (...children: Child[]) => new DomElement('head', ...children);
export const body = (...children: Child[]) => new DomElement('body', ...children);
export const title = (...children: Child[]) => new DomElement('title', ...children);
export const meta = () => new DomElement('meta');
export const link = () => new DomElement('link');
export const style = (...children: Child[]) => new DomElement('style', ...children);
export const script = (...children: Child[]) => new DomElement('script', ...children);
export const noscript = (...children: Child[]) => new DomElement('noscript', ...children);
export const base = () => new DomElement('base');
export const search = (...children: Child[]) => new DomElement('search', ...children);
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