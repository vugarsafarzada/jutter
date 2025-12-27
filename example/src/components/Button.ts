import { button } from 'jutter';

export function Button(text: string, onClick: () => void) {
    return button(text)
        .onClick(onClick)
        .settings({ class: 'btn' });
}
