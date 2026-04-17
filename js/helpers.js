(function () {
  function formatPrice(value) {
    return "$" + Number(value).toFixed(2);
  }

  function calculateDiscountedPrice(originalPrice, couponCode) {
    const normalizedCouponCode = String(couponCode || "").trim().toUpperCase();
    const hasDiscount = normalizedCouponCode === window.AppConfig.DISCOUNT_COUPON;
    const finalPrice = hasDiscount
      ? originalPrice * (1 - window.AppConfig.DISCOUNT_PERCENTAGE)
      : originalPrice;

    return {
      hasDiscount,
      finalPrice
    };
  }

  window.AppHelpers = {
    formatPrice,
    calculateDiscountedPrice
  };
})();
