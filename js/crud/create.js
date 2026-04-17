(function () {
  function createId() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }

    return String(Date.now()) + "-" + String(Math.floor(Math.random() * 1000));
  }

  function createProduct(productData) {
    const discountResult = window.AppHelpers.calculateDiscountedPrice(
      productData.originalPrice,
      productData.couponCode
    );

    return {
      id: createId(),
      ...productData,
      hasDiscount: discountResult.hasDiscount,
      finalPrice: discountResult.finalPrice
    };
  }

  window.AppCrudCreate = {
    createProduct
  };
})();
