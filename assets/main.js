(function (global) {
  'use strict';

  function startApplication() {
    if (global.MahanApp && typeof global.MahanApp.bootstrap === 'function') {
      global.MahanApp.bootstrap();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startApplication);
  } else {
    startApplication();
  }
})(window);
