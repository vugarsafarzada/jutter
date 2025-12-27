"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.render = exports.Component = exports.button = exports.input = exports.img = exports.span = exports.a = exports.p = exports.h1 = exports.div = exports.DomElement = void 0;
// A simple DOM element wrapper
class DomElement {
    constructor(tagName, ...children) {
        this.element = document.createElement(tagName);
        this.addChildren(children);
    }
    addChildren(children) {
        for (const child of children) {
            if (typeof child === 'string') {
                this.element.appendChild(document.createTextNode(child));
            }
            else if (child instanceof DomElement) {
                this.element.appendChild(child.render());
            }
            else if (child instanceof HTMLElement) {
                this.element.appendChild(child);
            }
        }
    }
    style(styles) {
        for (const key in styles) {
            if (Object.prototype.hasOwnProperty.call(styles, key)) {
                const styleKey = key;
                this.element.style[styleKey] = styles[styleKey];
            }
        }
        return this;
    }
    settings(attributes) {
        for (const key in attributes) {
            if (Object.prototype.hasOwnProperty.call(attributes, key)) {
                this.element.setAttribute(key, attributes[key]);
            }
        }
        return this;
    }
    onClick(handler) {
        this.element.onclick = handler;
        return this;
    }
    on(event, handler) {
        this.element.addEventListener(event, handler);
        return this;
    }
    render() {
        return this.element;
    }
}
exports.DomElement = DomElement;
// Factory functions for creating elements
const div = (...children) => new DomElement('div', ...children);
exports.div = div;
const h1 = (...children) => new DomElement('h1', ...children);
exports.h1 = h1;
const p = (...children) => new DomElement('p', ...children);
exports.p = p;
const a = (...children) => new DomElement('a', ...children);
exports.a = a;
const span = (...children) => new DomElement('span', ...children);
exports.span = span;
const img = () => new DomElement('img');
exports.img = img;
const input = () => new DomElement('input');
exports.input = input;
const button = (...children) => new DomElement('button', ...children);
exports.button = button;
// Base Component class for state management
class Component {
    constructor(initialState = {}) {
        this._mountedElement = null;
        this._parentSelector = null;
        this.state = initialState;
        this.update = this.update.bind(this); // Bind update for callbacks
    }
    setState(newState) {
        this.state = Object.assign(Object.assign({}, this.state), newState);
        this.update(); // Trigger re-render
    }
    update() {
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
    _mount(selector) {
        this._parentSelector = selector;
        this._mountedElement = this.render().render();
        return this._mountedElement;
    }
}
exports.Component = Component;
// The top-level render function
function render(selector, component) {
    const app = document.querySelector(selector);
    if (app) {
        app.innerHTML = '';
        if (component instanceof Component) {
            app.appendChild(component._mount(selector));
        }
        else if (component instanceof DomElement) {
            app.appendChild(component.render());
        }
    }
}
exports.render = render;
