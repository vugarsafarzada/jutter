export declare class DomElement {
    element: HTMLElement;
    constructor(tagName: string, ...children: (DomElement | HTMLElement | string)[]);
    private addChildren;
    style(styles: Partial<CSSStyleDeclaration>): this;
    settings(attributes: {
        [key: string]: string;
    }): this;
    onClick(handler: (e: MouseEvent) => void): this;
    on(event: string, handler: (e: Event) => void): this;
    render(): HTMLElement;
}
type Child = DomElement | HTMLElement | string;
export declare const div: (...children: Child[]) => DomElement;
export declare const h1: (...children: Child[]) => DomElement;
export declare const p: (...children: Child[]) => DomElement;
export declare const a: (...children: Child[]) => DomElement;
export declare const span: (...children: Child[]) => DomElement;
export declare const img: () => DomElement;
export declare const input: () => DomElement;
export declare const button: (...children: Child[]) => DomElement;
export declare abstract class Component<S extends object = {}> {
    protected state: S;
    private _mountedElement;
    private _parentSelector;
    constructor(initialState?: S);
    abstract render(): DomElement;
    protected setState(newState: Partial<S>): void;
    private update;
    _mount(selector: string): HTMLElement;
}
export declare function render(selector: string, component: Component | DomElement): void;
export {};
