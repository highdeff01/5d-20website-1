// Emergency Canvas Disabler
// Run this on page load to prevent any canvas from appearing ON NON-CANVAS PAGES
// Allows canvas to function normally on dedicated Canvas page

export const disableAllCanvases = () => {
  // Check if we're on the Canvas page - if so, allow canvases
  const isCanvasPage = () => {
    const path = window.location.pathname;
    return path === '/canvas-control' || 
           path === '/canvas-control-center' ||
           path.startsWith('/canvas-control') ||
           path.includes('/visualization');
  };

  if (isCanvasPage()) {
    console.log("✅ Canvas Control page detected - canvas allowed");
    return; // Exit early, don't block canvases
  }

  console.log("🚫 Canvas Disabler Active (non-canvas page)");

  // Remove any existing AI canvases
  const removeCanvases = () => {
    const canvasIds = [
      "ai-visualization-canvas",
      "emergency-ai-canvas",
      "ai-canvas",
      "canvas-viewer",
    ];

    canvasIds.forEach((id) => {
      const canvas = document.getElementById(id);
      if (canvas) {
        console.log(`🗑️ Removing canvas: ${id}`);
        canvas.remove();
      }
    });

    // Remove any canvas with cyan border (the signature style)
    const allCanvases = document.querySelectorAll("canvas");
    allCanvases.forEach((canvas) => {
      const style = window.getComputedStyle(canvas);
      if (
        style.borderColor.includes("0, 255, 255") || // cyan
        style.position === "fixed" &&
        (parseInt(style.zIndex) > 9000)
      ) {
        console.log("🗑️ Removing fixed position canvas with high z-index");
        canvas.remove();
      }
    });
  };

  // Run immediately
  removeCanvases();

  // Run every 100ms for first 5 seconds to catch delayed canvases
  const intervalId = setInterval(removeCanvases, 100);
  setTimeout(() => {
    clearInterval(intervalId);
    console.log("✅ Canvas disabler monitoring stopped");
  }, 5000);

  // Watch for new canvases being added
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeName === "CANVAS") {
          const canvas = node as HTMLCanvasElement;
          const style = window.getComputedStyle(canvas);
          if (
            canvas.id.includes("ai") ||
            canvas.id.includes("canvas") ||
            style.position === "fixed" && parseInt(style.zIndex) > 9000
          ) {
            console.log("🗑️ Blocking new canvas:", canvas.id);
            canvas.remove();
          }
        }
      });
    });
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });

  console.log("✅ Canvas disabler installed - monitoring for new canvases");
};
