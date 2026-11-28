import { useEffect, useRef, useState } from 'react';
import './EditorialDrawer.css';

function formatPrice(amount) {
  return `$${amount.toLocaleString('en-US')}`;
}

export function EditorialDrawer({
  drawer,
  moments,
  products,
  wishlistProducts,
  bagItems,
  bagCount,
  subtotal,
  searchIndex,
  onClose,
  onGoToShop,
  onSelectProduct,
  onGoToSection,
  onToggleWishlist,
  onUpdateBagQuantity,
  onRemoveBagItem,
  onContinueShopping,
  onGoToCheckout,
}) {
  const [query, setQuery] = useState('');
  const closeBtnRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (!drawer) return undefined;

    const previousFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (drawer.type === 'search') {
      setQuery('');
      window.setTimeout(() => searchInputRef.current?.focus(), 0);
    } else {
      window.setTimeout(() => closeBtnRef.current?.focus(), 0);
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previousFocused instanceof HTMLElement) {
        previousFocused.focus();
      }
    };
  }, [drawer, onClose]);

  if (!drawer) return null;

  const normalizedQuery = query.trim().toLowerCase();
  const filteredSections = searchIndex.filter((item) => {
    if (!normalizedQuery) return true;
    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.meta.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery)
    );
  });

  const filteredProducts = normalizedQuery
    ? products.filter(
        (product) =>
          product.name.toLowerCase().includes(normalizedQuery) ||
          product.category.toLowerCase().includes(normalizedQuery) ||
          product.momentLabel.toLowerCase().includes(normalizedQuery) ||
          product.fabric.toLowerCase().includes(normalizedQuery)
      )
    : [];

  return (
    <div
      className="drawer-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
      >
        <div className="drawer__top">
          <span className="eyebrow eyebrow--cobalt">
            {drawer.type === 'search' && 'Archive & Index Search'}
            {drawer.type === 'wishlist' &&
              `Wishlist · ${wishlistProducts.length} ${
                wishlistProducts.length === 1 ? 'Saved Piece' : 'Saved Pieces'
              }`}
            {drawer.type === 'bag' &&
              `Shopping Bag · ${bagCount} ${
                bagCount === 1 ? 'Item' : 'Items'
              }`}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className="drawer__close"
            onClick={onClose}
            aria-label="Close panel"
          >
            Close &times;
          </button>
        </div>

        {drawer.type === 'search' && (
          <div className="drawer__body">
            <h2 id="drawer-title" className="drawer__title">
              Search THREADLINE
            </h2>
            <p className="drawer__subtitle">
              Jump to an editorial chapter, page section, or open any garment in
              the Shop archive.
            </p>

            <form
              className="drawer-search"
              onSubmit={(event) => {
                event.preventDefault();
                if (filteredProducts.length > 0) {
                  onSelectProduct(filteredProducts[0].id);
                  return;
                }
                const first = filteredSections[0];
                if (!first) return;
                if (first.type === 'moment') {
                  onGoToShop(first.id);
                } else if (first.type === 'page') {
                  onGoToShop('all');
                } else {
                  onGoToSection(first.id);
                }
              }}
            >
              <label htmlFor="editorial-search-input" className="sr-only">
                Search products, moments, and sections
              </label>
              <input
                ref={searchInputRef}
                id="editorial-search-input"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search trench, linen, City Hours, shoes..."
                className="drawer-search__input"
              />
            </form>

            {filteredProducts.length > 0 && (
              <div className="drawer-search__group">
                <p className="eyebrow">Shop Pieces ({filteredProducts.length})</p>
                <ul className="drawer-search__list">
                  {filteredProducts.slice(0, 5).map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        className="drawer-search__result"
                        onClick={() => onSelectProduct(product.id)}
                      >
                        <span className="drawer-search__meta">
                          {product.momentLabel} · {product.category} ·{' '}
                          {formatPrice(product.price)}
                        </span>
                        <span className="drawer-search__name">
                          {product.name}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="drawer-search__group">
              <p className="eyebrow">Pages &amp; Moments</p>
              <ul className="drawer-search__list">
                {filteredSections.length > 0 ? (
                  filteredSections.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        className="drawer-search__result"
                        onClick={() => {
                          if (item.type === 'moment') {
                            onGoToShop(item.id);
                          } else if (item.type === 'page') {
                            onGoToShop('all');
                          } else {
                            onGoToSection(item.id);
                          }
                        }}
                      >
                        <span className="drawer-search__meta">{item.meta}</span>
                        <span className="drawer-search__name">{item.title}</span>
                        <span className="drawer-search__desc">
                          {item.description}
                        </span>
                      </button>
                    </li>
                  ))
                ) : (
                  filteredProducts.length === 0 && (
                    <li className="drawer-search__empty">
                      No chapters or pieces matched &ldquo;{query}&rdquo;. Try
                      City Hours, Slow Mornings, After Dark, or Trench.
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>
        )}

        {drawer.type === 'wishlist' && wishlistProducts.length === 0 && (
          <div className="drawer__body">
            <h2 id="drawer-title" className="drawer__title">
              Your wishlist is empty.
            </h2>
            <p className="drawer__copy">
              Save garments, shoes, or accessories from the Shop or any product
              page to keep them bookmarked across visits and orders.
            </p>
            <div className="drawer__actions">
              <button
                type="button"
                className="drawer__primary-btn"
                onClick={() => onGoToShop('all')}
              >
                Explore the Shop
              </button>
              <button
                type="button"
                className="drawer__secondary-btn"
                onClick={onClose}
              >
                Close
              </button>
            </div>
          </div>
        )}

        {drawer.type === 'wishlist' && wishlistProducts.length > 0 && (
          <div className="drawer__body drawer-bag">
            <h2 id="drawer-title" className="drawer__title">
              Saved Pieces
            </h2>

            <ul className="bag-list" aria-label="Saved wishlist items">
              {wishlistProducts.map((product) => (
                <li key={product.id} className="bag-item">
                  <button
                    type="button"
                    className="bag-item__media-btn"
                    aria-label={`View ${product.name}`}
                    onClick={() => onSelectProduct(product.id)}
                  >
                    <div
                      className="bag-item__media"
                      style={{ backgroundColor: product.fallbackColor }}
                    >
                      <img
                        src={product.imageUrl}
                        alt={product.imageAlt}
                        className="bag-item__image"
                      />
                    </div>
                  </button>

                  <div className="bag-item__info">
                    <div className="bag-item__top">
                      <button
                        type="button"
                        className="bag-item__title-btn"
                        onClick={() => onSelectProduct(product.id)}
                      >
                        {product.name}
                      </button>
                      <span className="bag-item__price">
                        {formatPrice(product.price)}
                      </span>
                    </div>

                    <p className="bag-item__meta">
                      {product.momentLabel} · {product.category}
                    </p>

                    <div className="bag-item__controls">
                      <button
                        type="button"
                        className="wishlist-item__view"
                        onClick={() => onSelectProduct(product.id)}
                      >
                        View item &rarr;
                      </button>

                      <button
                        type="button"
                        className="bag-item__remove"
                        aria-label={`Remove ${product.name} from wishlist`}
                        onClick={() => onToggleWishlist(product.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="bag-summary">
              <div className="bag-summary__actions">
                <button
                  type="button"
                  className="drawer__primary-btn bag-summary__checkout"
                  onClick={() => onGoToShop('all')}
                >
                  Browse Full Shop
                </button>
              </div>
            </div>
          </div>
        )}

        {drawer.type === 'bag' && bagItems.length === 0 && (
          <div className="drawer__body">
            <h2 id="drawer-title" className="drawer__title">
              Your bag is empty.
            </h2>
            <p className="drawer__copy">
              Explore pieces organized by the hour across City Hours, Slow
              Mornings, and After Dark, then select a size and tone to add them
              here.
            </p>

            <div className="drawer__divider" />

            <p className="eyebrow">Browse by Moment</p>
            <ul className="drawer__moment-links">
              {moments.map((moment) => (
                <li key={moment.id}>
                  <button
                    type="button"
                    className="drawer__moment-btn"
                    onClick={() => onGoToShop(moment.id)}
                  >
                    <span>
                      {moment.plate} · {moment.title}
                    </span>
                    <span aria-hidden="true">&rarr;</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="drawer__actions">
              <button
                type="button"
                className="drawer__primary-btn"
                onClick={() => onGoToShop('all')}
              >
                Explore the Shop
              </button>
              <button
                type="button"
                className="drawer__secondary-btn"
                onClick={onContinueShopping}
              >
                Continue shopping
              </button>
            </div>
          </div>
        )}

        {drawer.type === 'bag' && bagItems.length > 0 && (
          <div className="drawer__body drawer-bag">
            <h2 id="drawer-title" className="drawer__title">
              Your Bag
            </h2>

            <ul className="bag-list" aria-label="Items in shopping bag">
              {bagItems.map((item) => (
                <li key={item.key} className="bag-item">
                  <button
                    type="button"
                    className="bag-item__media-btn"
                    aria-label={`View ${item.product.name}`}
                    onClick={() => onSelectProduct(item.product.id)}
                  >
                    <div
                      className="bag-item__media"
                      style={{ backgroundColor: item.product.fallbackColor }}
                    >
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.imageAlt}
                        className="bag-item__image"
                      />
                    </div>
                  </button>

                  <div className="bag-item__info">
                    <div className="bag-item__top">
                      <button
                        type="button"
                        className="bag-item__title-btn"
                        onClick={() => onSelectProduct(item.product.id)}
                      >
                        {item.product.name}
                      </button>
                      <span className="bag-item__price">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>

                    <p className="bag-item__meta">
                      {item.color} · Size {item.size}
                    </p>
                    <p className="bag-item__unit">
                      {formatPrice(item.product.price)} each
                    </p>

                    <div className="bag-item__controls">
                      <div
                        className="bag-qty"
                        role="group"
                        aria-label={`Quantity for ${item.product.name}`}
                      >
                        <button
                          type="button"
                          className="bag-qty__btn"
                          aria-label={`Decrease quantity of ${item.product.name}`}
                          disabled={item.quantity <= 1}
                          onClick={() =>
                            onUpdateBagQuantity(item.key, item.quantity - 1)
                          }
                        >
                          &minus;
                        </button>
                        <span className="bag-qty__value">{item.quantity}</span>
                        <button
                          type="button"
                          className="bag-qty__btn"
                          aria-label={`Increase quantity of ${item.product.name}`}
                          onClick={() =>
                            onUpdateBagQuantity(item.key, item.quantity + 1)
                          }
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className="bag-item__remove"
                        aria-label={`Remove ${item.product.name} (${item.color}, ${item.size}) from bag`}
                        onClick={() => onRemoveBagItem(item.key)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="bag-summary">
              <div className="bag-summary__row">
                <span className="bag-summary__label">Subtotal</span>
                <span className="bag-summary__amount">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="bag-summary__note">
                Demo checkout — complimentary atelier delivery, no real payment.
              </p>

              <div className="bag-summary__actions">
                <button
                  type="button"
                  className="drawer__primary-btn bag-summary__checkout"
                  onClick={onGoToCheckout}
                >
                  Checkout &mdash; {formatPrice(subtotal)}
                </button>
                <button
                  type="button"
                  className="drawer__secondary-btn bag-summary__continue"
                  onClick={onContinueShopping}
                >
                  Continue shopping
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
