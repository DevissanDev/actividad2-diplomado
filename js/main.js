(function () {
  const refs = window.AppRefs;
  const state = window.AppState;

  function notifySuccess(message) {
    window.AppUI.showStatus(message);
    window.alert(message);
  }

  function persistAndRender() {
    window.AppStorage.saveProductsToStorage(state.products);
    window.AppUI.renderProducts(state.products, startEditProduct, removeProduct);
  }

  function startEditProduct(productId) {
    const selectedProduct = window.AppCrudRead.findProductById(state.products, productId);

    if (!selectedProduct) {
      return;
    }

    state.editingProductId = selectedProduct.id;
    window.AppUI.activateEditMode(selectedProduct);
    window.AppUI.showStatus("Editando producto: " + selectedProduct.title);
  }

  function removeProduct(productId) {
    state.products = window.AppCrudDelete.deleteProductById(state.products, productId);

    if (state.editingProductId === productId) {
      state.editingProductId = null;
      window.AppUI.clearFormAndEditMode();
    }

    persistAndRender();
    notifySuccess("Producto eliminado.");
  }

  refs.productForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const productData = window.AppUI.readProductFormValues();

    if (!Number.isFinite(productData.originalPrice) || productData.originalPrice < 0) {
      window.AppUI.showStatus("Ingresa un valor numerico valido.", true);
      return;
    }

    if (state.editingProductId) {
      state.products = window.AppCrudUpdate.updateProductById(
        state.products,
        state.editingProductId,
        productData
      );
      state.editingProductId = null;
      window.AppUI.clearFormAndEditMode();
      persistAndRender();
      notifySuccess("Producto actualizado correctamente.");
      return;
    }

    const newProduct = window.AppCrudCreate.createProduct(productData);
    state.products.unshift(newProduct);
    window.AppUI.clearFormAndEditMode();
    persistAndRender();

    if (newProduct.hasDiscount) {
      notifySuccess("Producto guardado con descuento aplicado.");
    } else {
      notifySuccess("Producto guardado sin descuento.");
    }
  });

  refs.cancelEditButton.addEventListener("click", function () {
    state.editingProductId = null;
    window.AppUI.clearFormAndEditMode();
    window.AppUI.showStatus("Edicion cancelada.");
  });

  state.products = window.AppStorage.loadProductsFromStorage();
  window.AppUI.renderProducts(state.products, startEditProduct, removeProduct);
})();
