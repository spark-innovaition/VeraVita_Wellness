/* ============================================
   VeraVita Clinic â€” Main Entry Loader
   Loads modular layout & animations without
   requiring type="module" edits on HTML pages.
   ============================================ */

(async function bootVeraVita() {
  try {
    const [{ initLayout }, { initAnimations }] = await Promise.all([
      import('./layout.js'),
      import('./animations.js')
    ]);

    initLayout();
    initAnimations();
  } catch (err) {
    console.error('[VeraVita] Module boot failed:', err);
  }
})();
