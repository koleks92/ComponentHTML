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