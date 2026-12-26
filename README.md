# Tabs — reusable tab control

A small reusable tab UI control in plain JavaScript + CSS, originally built as a job interview assignment. JS module pattern; the constructor takes the DOM id where tabs are placed plus the tab data (title and content).

Old JSBin demos: https://jsbin.com/hefeyulili and https://jsbin.com/hefeyulili/4/edit?html,css,js,output

## Live demo (GitHub Pages)

Demo URL after Pages is enabled: https://ashokrao1.github.io/tabs/

A `gh-pages` branch is already prepared. To switch Pages on (one-time, repo owner):
Settings -> Pages -> Deploy from a branch -> `gh-pages` / `/ (root)` -> Save.
Settings link: https://github.com/ashokrao1/tabs/settings/pages

## Run / test

No build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Usage

Include `tabs.js` and `tabs.css`, then instantiate:

```js
var tabs = new Tabs({
  domId: "test",
  data: [
    { title: "Hotels in New York", content: hotelList },
    { title: "Hotels in UK", content: hotelList },
    { title: "Hotels in Bangalore", content: hotelList }
  ]
});
```

`hotelList` in the demo is an HTML string with a sample hotel list.

## Security fixes (Dec 2026)

- Tab titles are escaped before being inserted with `innerHTML` (XSS fix).
- JSBin demo links updated to HTTPS.

## Limitations / TODO from the original

- Public methods `addTab` / `removeTab` and event handlers `onOpen` / `onClose` were planned but not implemented.
- Tab *content* is inserted as HTML by design (demo markup) — only pass trusted content.
