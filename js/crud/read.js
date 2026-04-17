(function () {
  function findProductById(products, productId) {
    return products.find(function (product) {
      return product.id === productId;
    });
  }

  window.AppCrudRead = {
    findProductById
  };
})();
