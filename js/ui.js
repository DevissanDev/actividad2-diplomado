(function () {
  const refs = window.AppRefs;

  function showStatus(message, isError = false) {
    refs.statusMessage.textContent = message;
    refs.statusMessage.style.color = isError ? "#8f1c1c" : "#004e89";
  }

  function readProductFormValues() {
    return {
      imageUrl: refs.imageUrlInput.value.trim(),
      title: refs.productTitleInput.value.trim(),
      description: refs.productDescriptionInput.value.trim(),
      originalPrice: Number(refs.productPriceInput.value),
      couponCode: refs.couponCodeInput.value.trim()
    };
  }

  function updateProductsCounter(amount) {
    refs.productsCounter.textContent = amount === 1 ? "1 producto" : amount + " productos";
  }

  function clearFormAndEditMode() {
    refs.productForm.reset();
    refs.saveButton.textContent = "Guardar";
    refs.cancelEditButton.classList.add("hidden");
  }

  function activateEditMode(product) {
    refs.imageUrlInput.value = product.imageUrl;
    refs.productTitleInput.value = product.title;
    refs.productDescriptionInput.value = product.description;
    refs.productPriceInput.value = product.originalPrice;
    refs.couponCodeInput.value = product.hasDiscount ? window.AppConfig.DISCOUNT_COUPON : "";

    refs.saveButton.textContent = "Actualizar";
    refs.cancelEditButton.classList.remove("hidden");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function createProductCard(product, onEdit, onDelete) {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.className = "product-image";
    image.src = product.imageUrl;
    image.alt = "Imagen de " + product.title;

    const content = document.createElement("div");
    content.className = "product-content";

    const title = document.createElement("h3");
    title.className = "product-title";
    title.textContent = product.title;

    const description = document.createElement("p");
    description.className = "product-description";
    description.textContent = product.description;

    const priceBox = document.createElement("div");
    priceBox.className = "price-box";

    if (product.hasDiscount) {
      const originalPrice = document.createElement("p");
      originalPrice.className = "price-original";
      originalPrice.textContent = window.AppHelpers.formatPrice(product.originalPrice);

      const discountBadge = document.createElement("span");
      discountBadge.className = "discount-badge";
      discountBadge.textContent = "-50%";

      priceBox.appendChild(originalPrice);
      priceBox.appendChild(discountBadge);
    }

    const finalPrice = document.createElement("p");
    finalPrice.className = "price-final";
    finalPrice.textContent = "Precio final: " + window.AppHelpers.formatPrice(product.finalPrice);
    priceBox.appendChild(finalPrice);

    const cardActions = document.createElement("div");
    cardActions.className = "card-actions";

    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "button-edit";
    editButton.textContent = "Editar";
    editButton.addEventListener("click", function () {
      onEdit(product.id);
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "button-delete";
    deleteButton.textContent = "Eliminar";
    deleteButton.addEventListener("click", function () {
      onDelete(product.id);
    });

    cardActions.appendChild(editButton);
    cardActions.appendChild(deleteButton);

    content.appendChild(title);
    content.appendChild(description);
    content.appendChild(priceBox);
    content.appendChild(cardActions);

    card.appendChild(image);
    card.appendChild(content);

    return card;
  }

  function renderProducts(products, onEdit, onDelete) {
    refs.productsContainer.innerHTML = "";

    if (products.length === 0) {
      refs.emptyState.classList.remove("hidden");
    } else {
      refs.emptyState.classList.add("hidden");

      products.forEach(function (product) {
        const card = createProductCard(product, onEdit, onDelete);
        refs.productsContainer.appendChild(card);
      });
    }

    updateProductsCounter(products.length);
  }

  window.AppUI = {
    showStatus,
    readProductFormValues,
    clearFormAndEditMode,
    activateEditMode,
    renderProducts
  };
})();
