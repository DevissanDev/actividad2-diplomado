(function () {
  function loadProductsFromStorage() {
    const storedProducts = localStorage.getItem(window.AppConfig.STORAGE_KEY);

    if (!storedProducts) {
      return [];
    }

    try {
      const parsedProducts = JSON.parse(storedProducts);
      return Array.isArray(parsedProducts) ? parsedProducts : [];
    } catch {
      return [];
    }
  }

  function saveProductsToStorage(products) {
    localStorage.setItem(window.AppConfig.STORAGE_KEY, JSON.stringify(products));
  }

  window.AppStorage = {
    loadProductsFromStorage,
    saveProductsToStorage
  };
})();
