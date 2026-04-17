(function () {
  function deleteProductById(products, productId) {
    return products.filter(function (product) {
      return product.id !== productId;
    });
  }

  window.AppCrudDelete = {
    deleteProductById
  };
})();
