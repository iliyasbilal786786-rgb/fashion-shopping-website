import { useEffect, useMemo, useState } from 'react';
import './ProductDetailPage.css';

function formatPrice(amount) {
  return `$${amount.toLocaleString('en-US')}`;
}

function BookmarkIcon({ filled }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="square"
      aria-hidden="true"
    >
      <path d="M6 3h12v18l-6-4.5L6 21V3z" />
    </svg>
  );
}

export function ProductDetailPage({
  product,
  allProducts,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
  onOpenBag,
  onSelectProduct,
  onGoToShop,
  onGoHome,
}) {
  const gallery = useMemo(() => {
    if (product.images && product.images.length > 0) {
      return product.images;
    }
    return [
      {
        url: product.imageUrl,
        alt: product.imageAlt,
        caption: product.fabric,
      },
    ];
  }, [product]);

  const requiresSizeSelection =
    product.category === 'Clothing' || product.category === 'Shoes';

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name || ''
  );
  const [selectedSize, setSelectedSize] = useState(
    requiresSizeSelection ? '' : product.sizes[0] || 'One Size'
  );
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState('');
  const [addedNotice, setAddedNotice] = useState(null);

  useEffect(() => {
    setActiveImageIndex(0);
    setSelectedColor(product.colors[0]?.name || '');
    setSelectedSize(
      product.category === 'Clothing' || product.category === 'Shoes'
        ? ''
        : product.sizes[0] || 'One Size'
    );
    setQuantity(1);
    setSizeError('');
    setAddedNotice(null);
  }, [product]);

  const relatedProducts = useMemo(() => {
    const sameMoment = allProducts.filter(
      (item) => item.id !== product.id && item.moment === product.moment
    );
    const others = allProducts.filter(
      (item) => item.id !== product.id && item.moment !== product.moment
    );
    return [...sameMoment, ...others].slice(0, 3);
  }, [allProducts, product]);

  const activePhoto = gallery[activeImageIndex] || gallery[0];

  const handleAdd = (event) => {
    event.preventDefault();

    if (requiresSizeSelection && !selectedSize) {
      setAddedNotice(null);
      setSizeError('Please select a size before adding this item to your bag.');
      return;
    }

    const finalSize = selectedSize || product.sizes[0] || 'One Size';
    onAddToBag({
      productId: product.id,
      color: selectedColor,
      size: finalSize,
      quantity,
    });

    setSizeError('');
    setAddedNotice({
      name: product.name,
      color: selectedColor,
      size: finalSize,
      quantity,
    });
  };

  return (
    <article className="product-page" aria-labelledby="product-page-title">
      <div className="container">
        <nav className="product-page__breadcrumb" aria-label="Breadcrumb">
          <div className="product-page__crumb-links">
            <a
              href="#top"
              className="product-page__crumb-link"
              onClick={(event) => {
                event.preventDefault();
                onGoHome();
              }}
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="#shop"
              className="product-page__crumb-link"
              onClick={(event) => {
                event.preventDefault();
                onGoToShop('all');
              }}
            >
              Shop
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={`#shop?moment=${product.moment}`}
              className="product-page__crumb-link"
              onClick={(event) => {
                event.preventDefault();
                onGoToShop(product.moment);
              }}
            >
              {product.momentLabel}
            </a>
          </div>
          <a
            href="#shop"
            className="product-page__back-link"
            onClick={(event) => {
              event.preventDefault();
              onGoToShop('all');
            }}
          >
            &larr; Back to Shop
          </a>
        </nav>

        <div className="product-page__layout">
          <div className="product-page__gallery">
            <figure className="product-page__figure">
              <div
                className="product-page__media"
                style={{ backgroundColor: product.fallbackColor }}
              >
                <img
                  src={activePhoto.url}
                  alt={activePhoto.alt}
                  className="product-page__image"
                />
              </div>
              <figcaption className="product-page__caption">
                <p className="caption">
                  <strong>
                    Plate {product.plate} · 0{activeImageIndex + 1}
                  </strong>
                  {activePhoto.caption || product.fabric}
                </p>
              </figcaption>
            </figure>

            {gallery.length > 1 && (
              <div
                className="product-page__thumbs"
                role="group"
                aria-label="Product image views"
              >
                {gallery.map((photo, index) => {
                  const isActive = index === activeImageIndex;
                  return (
                    <button
                      key={photo.url}
                      type="button"
                      className={`product-page__thumb-btn ${
                        isActive ? 'is-active' : ''
                      }`}
                      aria-label={`View image ${index + 1} of ${gallery.length}: ${photo.alt}`}
                      aria-pressed={isActive}
                      onClick={() => setActiveImageIndex(index)}
                    >
                      <img
                        src={photo.url}
                        alt=""
                        className="product-page__thumb-img"
                      />
                      <span className="product-page__thumb-label">
                        0{index + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="product-page__details">
            <div className="product-page__meta">
              <a
                href={`#shop?moment=${product.moment}`}
                className="product-page__moment-tag"
                onClick={(event) => {
                  event.preventDefault();
                  onGoToShop(product.moment);
                }}
              >
                {product.momentLabel}
              </a>
              <span className="product-page__category">
                {product.category} · No. {product.plate}
              </span>
            </div>

            <div className="product-page__title-row">
              <h1 id="product-page-title" className="product-page__title">
                {product.name}
              </h1>
              <p className="product-page__price">{formatPrice(product.price)}</p>
            </div>

            <p className="product-page__description">{product.description}</p>

            <div className="product-page__cloth-box">
              <span className="eyebrow">Materiality</span>
              <p className="product-page__fabric">{product.fabric}</p>
            </div>

            <form className="product-page__form" onSubmit={handleAdd} noValidate>
              <fieldset className="product-page__fieldset">
                <legend className="product-page__legend">
                  Color — <strong>{selectedColor}</strong>
                </legend>
                <div className="product-page__options">
                  {product.colors.map((color) => {
                    const isSelected = selectedColor === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        className={`product-page__color-btn ${
                          isSelected ? 'is-selected' : ''
                        }`}
                        aria-pressed={isSelected}
                        onClick={() => {
                          setSelectedColor(color.name);
                          setAddedNotice(null);
                        }}
                      >
                        <span
                          className="product-page__swatch"
                          style={{ backgroundColor: color.hex }}
                          aria-hidden="true"
                        />
                        {color.name}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset className="product-page__fieldset">
                <legend className="product-page__legend">
                  Size —{' '}
                  <strong>
                    {selectedSize ||
                      (requiresSizeSelection ? 'Select a size' : 'One Size')}
                  </strong>
                </legend>
                <div className="product-page__options">
                  {product.sizes.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        className={`product-page__size-btn ${
                          isSelected ? 'is-selected' : ''
                        }`}
                        aria-pressed={isSelected}
                        onClick={() => {
                          setSelectedSize(size);
                          setSizeError('');
                          setAddedNotice(null);
                        }}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
                {sizeError && (
                  <p className="product-page__error" role="alert">
                    {sizeError}
                  </p>
                )}
              </fieldset>

              <div className="product-page__purchase-row">
                <div className="product-page__qty">
                  <span className="product-page__qty-label" id="qty-label">
                    Quantity
                  </span>
                  <div
                    className="qty-stepper"
                    role="group"
                    aria-labelledby="qty-label"
                  >
                    <button
                      type="button"
                      className="qty-stepper__btn"
                      aria-label="Decrease quantity"
                      disabled={quantity <= 1}
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    >
                      &minus;
                    </button>
                    <span className="qty-stepper__value" aria-live="polite">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      className="qty-stepper__btn"
                      aria-label="Increase quantity"
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button type="submit" className="product-page__add-btn">
                  Add to Bag &mdash; {formatPrice(product.price * quantity)}
                </button>
              </div>

              <button
                type="button"
                className={`product-page__wishlist-btn ${
                  isWishlisted ? 'is-saved' : ''
                }`}
                aria-pressed={isWishlisted}
                onClick={() => onToggleWishlist(product.id)}
              >
                <BookmarkIcon filled={isWishlisted} />
                <span>
                  {isWishlisted
                    ? 'Saved in Wishlist'
                    : 'Save to Wishlist'}
                </span>
              </button>

              {addedNotice && (
                <div
                  className="product-page__added"
                  role="status"
                  aria-live="polite"
                >
                  <p className="product-page__added-text">
                    Added to your bag: <strong>{addedNotice.name}</strong> (
                    {addedNotice.color}, {addedNotice.size}, Qty{' '}
                    {addedNotice.quantity}).
                  </p>
                  <button
                    type="button"
                    className="product-page__view-bag-btn"
                    onClick={onOpenBag}
                  >
                    Open bag &rarr;
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>

        <section
          className="related-section"
          aria-labelledby="related-heading"
        >
          <div className="related-section__header">
            <div>
              <p className="eyebrow eyebrow--cobalt">Curated Pairings</p>
              <h2 id="related-heading" className="related-section__title">
                You may also like
              </h2>
            </div>
            <a
              href="#shop"
              className="related-section__all"
              onClick={(event) => {
                event.preventDefault();
                onGoToShop('all');
              }}
            >
              Browse full archive &rarr;
            </a>
          </div>

          <div className="related-section__grid">
            {relatedProducts.map((item) => (
              <article key={item.id} className="related-card">
                <a
                  href={`#product/${item.id}`}
                  className="related-card__link"
                  onClick={(event) => {
                    event.preventDefault();
                    onSelectProduct(item.id);
                  }}
                >
                  <div className="related-card__meta">
                    <span>No. {item.plate}</span>
                    <span className="related-card__moment">
                      {item.momentLabel} · {item.category}
                    </span>
                  </div>
                  <div
                    className="related-card__media"
                    style={{ backgroundColor: item.fallbackColor }}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      className="related-card__image"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="related-card__body">
                    <h3 className="related-card__title">{item.name}</h3>
                    <p className="related-card__price">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
