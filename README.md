#  ComponentHTML
 
Reuse HTML pieces (nav, footer, etc.) across pages. Write them once, include them anywhere.
 
## Setup
 
```
project/
├── index.html
├── contact.html
├── style.css
├── components.js
└── components/
    └── nav.html
```
 
## 1. components.js
 
```js
async function loadComponents() {
    try {
        // Create slots from the document
      const slots = document.querySelectorAll('[data-component]');
      // Get the components
      await Promise.all([...slots].map(async el => {
        const res = await fetch(el.dataset.component);
        // Insert components
        el.outerHTML = await res.text();
      }));

    } finally {
        // Show the page after loading
        document.body.style.visibility = "visible";
    }
}

loadComponents();
```
 
## 2. Create a component
 
`components/nav.html` (only the piece, no `<html>` or `<body>`):
 
```html
<nav>
  <a href="index.html">Home</a>
  <a href="contact.html">Contact</a>
</nav>
```
 
## 3. Use it in a page
 
```html
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <div data-component="components/nav.html"></div>
 
  <h1>Home</h1>
 
  <script src="components.js"></script>
</body>
</html>
```
 
Edit `components/nav.html` once and every page updates.
 
## Run it
 
`fetch` needs a server. Double-clicking the file won't work.
 
- VS Code: install **Live Server**, right-click `index.html`, **Open with Live Server**
- or run `python -m http.server` in the folder

## Adding event listeners
Attach the listener to document, which always exists, and check what was clicked:

```js
// burger.js
document.addEventListener('click', e => {
  if (e.target.closest('.menu-btn')) {
    document.querySelector('nav').classList.toggle('open');
  }
});
```

## Notes
 
- `<script>` tags inside component files do not run. Put JS in normal files.
- Add CSS (including media queries) in `style.css` as usual.
- Event listeners for component elements must be added after loading, inside `loadComponents`, after the `await Promise.all(...)`.
- Pages in subfolders need absolute paths: `data-component="/components/nav.html"`.
- Content is added by JavaScript, so search engines that don't run JS won't see it.
 # ComponentHTML
