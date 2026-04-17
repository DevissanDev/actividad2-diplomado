(function () {
  function updateProductById(products, productId, updatedData) {
    const discountResult = window.AppHelpers.calculateDiscountedPrice(
      updatedData.originalPrice,
      updatedData.couponCode
    );

    return products.map(function (product) {
      if (product.id === productId) {
        return {
          id: productId,
          ...updatedData,
          hasDiscount: discountResult.hasDiscount,
          finalPrice: discountResult.finalPrice
        };
      }

      return product;
    });
  }

  window.AppCrudUpdate = {
    updateProductById
  };
})();
