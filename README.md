# Lychee OnePay SDK

A payment popup where your customer types a OnePay voucher code. **Your server** does the payment.

## How it works

```
Popup in the browser          Your server                      Lychee
    |  onSubmit(code)               |                               |
    |------------------------------>|  sign, POST /public/one-pay/pay
    |                               |------------------------------>|
    |                               |<------------------------------|
    |   { paid, message }           |                               |
    |<------------------------------|                               |
```

The SDK never sees your API key or secret. Keep both on your server: anything in a web page can be read by
whoever opens it. Ask Lychee for the OnePay merchant API guide (server to server) to write the server part.

## Add it to your page

```html
<script src="https://onepay.lycheeapp.org/v2/Lychee-SDK.umd.js"></script>
<link rel="stylesheet" type="text/css" href="https://onepay.lycheeapp.org/v2/style.css">
```

```html
<div id="popup-root"></div>
```

```js
function openLycheePopup(orderId) {
  const container = document.getElementById('popup-root');
  const close = () => {
    const popup = document.getElementById('sdk-popup');
    popup && popup.remove();
  };

  window.Lychee_SDK.popupRender(container, {
    price: 99.99,                       // shown to the customer
    name: 'Your Store Name',
    logoImage: 'https://example.com/logo.png',
    togglePopup: close,
    onSubmit: (code) =>
      fetch('/checkout/lychee-pay', {   // your own server
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, code }),
      }).then((response) => {
        if (!response.ok) throw new Error('Payment not confirmed');
        return response.json();         // { paid: true } or { paid: false, message: '...' }
      }),
  });
}
```

Do not change the ID `sdk-popup`; the library uses it.

## Parameters

| Name | |
|---|---|
| `price` | The amount shown, in ILS. |
| `name` | Your store name. |
| `logoImage` | URL of your store's logo. |
| `togglePopup` | Called when the customer closes the popup. |
| `onSubmit(code)` | Required. Pays through your server and returns a promise, see below. |

### What `onSubmit` returns

| Your promise | The popup shows |
|---|---|
| resolves to `{ paid: true }` | Success |
| resolves to `{ paid: false, message }` | Failed, with your message |
| rejects | Not confirmed: the customer is told to check with the store |

Reject when you do not know whether the money moved (no answer, or a server error). Anything other than
`paid: true` is never shown as a success.

## On your server

- **Take the amount from your own order**, never from what the page sends.
- Answer `paid: true` only when Lychee answers status `700`.
- Use one `Idempotency-Key` per order. When you got no answer, or an HTTP 500, send the payment again with the
  same key, amount and code; it is not charged twice.

## Upgrading from version 1

Version 1 took `apiKey`, `secretKey` and `urlHost` in the page. Point your two tags at the `/v2/` addresses
above (the old ones keep serving version 1), remove all three settings, add `onSubmit`, and **ask
Lychee for a new API key**: a secret that was in a web page is no longer secret. Lychee stops accepting the old
signature after 30 June 2027.

## Build

```bash
pnpm install
pnpm build
```
