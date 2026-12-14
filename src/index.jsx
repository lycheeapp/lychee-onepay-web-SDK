import React from 'react';
import { createRoot } from 'react-dom/client'; // Import createRoot from ReactDOM
import Popup from "./Popup";

export function popupRender(element, props) {
    if (!props || typeof props.onSubmit !== 'function') {
        throw new Error('Lychee OnePay SDK 2: popupRender needs an onSubmit(code) function. See the README.');
    }
    if (props.apiKey || props.secretKey) {
        console.warn('Lychee OnePay SDK 2 does not use apiKey or secretKey. Remove them from your page, '
            + 'and ask Lychee for a new key: one that was in a web page is no longer secret.');
    }
    const root = createRoot(element); // Create a root for the provided element
    root.render(<Popup {...props} />);
}
