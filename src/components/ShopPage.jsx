import { useMemo } from 'react';
import './ShopPage.css';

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

export function ShopPage({
  moments,
  products,
  categories,
  sortOptions,
  activeMoment,
  activeCategory,
  searchQuery,
  sortBy,
  wishlistIds,
  onSelectMoment,
  onSelectCategory,
  onSearchChange,
  onSortChange,
  onResetFilters,
  onToggleWishlist,
  onViewProduct,
  onGoHome,
}) {
  const countsByMoment = useMemo(() => {
    const counts = {};
    for (const product of products) {
      counts[product.moment] = (counts[product.moment] || 0) + 1;
    }
    return counts;
  }, [products]);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    const matches = products.filter((product) => {
      if (activeMoment !== 'all' && product.moment !== activeMoment) {
        return false;
      }

      if (activeCategory !== 'All' && product.category !== activeCategory) {
        return false;
      }

      if (!normalizedSearch) {
        return true;
      }

      const colorNames = product.colors.map((c) => c.name.toLowerCase()).join(' ');
      const haystack = [
        product.name,
        product.category,
        product.momentLabel,
        product.fabric,
        product.description,
        colorNames,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedSearch);
    });

    const sorted = [...matches];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price || a.featuredOrder - b.featuredOrder);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price || a.featuredOrder - b.featuredOrder);
    } else {
      sorted.sort((a, b) => a.featuredOrder - b.featuredOrder);
    }

    return sorted;
  }, [products, activeMoment, activeCategory, searchQuery, sortBy]);

  const activeMomentData =
    activeMoment === 'all'
      ? null
      : moments.find((item) => item.id === activeMoment);

  const hasActiveFilters =
    activeMoment !== 'all' ||
    activeCategory !== 'All' ||
    searchQuery.trim().length > 0 ||
    sortBy !== 'featured';

  return (
    <section className="shop" aria-labelledby="shop-heading">
      <div className="container">
        <div className="shop__breadcrumb">
          <a
            href="#top"
            className="shop__back-link"
            onClick={(event) => {
              event.preventDefault();
              onGoHome();
            }}
          >
            &larr; Back to Home
          </a>
          <span className="eyebrow">Issue 04 · Part 2 Archive</span>
        </div>

        <header className="shop__header">
          <div>
            <p className="eyebrow eyebrow--cobalt">The Shop · Curated Wardrobe</p>
            <h1 id="shop-heading" className="shop__title">
              The Edit <em>Archive</em>
            </h1>
          </div>
          <p className="shop__intro">
            Every garment, shoe, and object is indexed by the hour it serves.
            Select a moment below or filter across the full house archive to
            inspect proportions, cloths, and sizing.
          </p>
        </header>

        <section
          className="shop-moments"
          aria-labelledby="shop-moments-heading"
        >
          <div className="shop-moments__top">
            <h2 id="shop-moments-heading" className="shop-moments__label">
              Shop by moment
            </h2>
            <button
              type="button"
              className={`shop-moments__all-btn ${
                activeMoment === 'all' ? 'is-active' : ''
              }`}
              aria-pressed={activeMoment === 'all'}
              onClick={() => onSelectMoment('all')}
            >
              All moments ({products.length})
            </button>
          </div>

          <div className="shop-moments__grid">
            {moments.map((moment) => {
              const isSelected = activeMoment === moment.id;
              const pieceCount = countsByMoment[moment.id] || 0;

              return (
                <button
                  key={moment.id}
                  type="button"
                  className={`moment-tab ${isSelected ? 'is-selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() =>
                    onSelectMoment(isSelected ? 'all' : moment.id)
                  }
                >
                  <span className="moment-tab__top">
                    <span className="moment-tab__plate">
                      {moment.plate} · {moment.hours}
                    </span>
                    <span className="moment-tab__count">
                      {pieceCount} pieces
                    </span>
                  </span>
                  <span className="moment-tab__title">{moment.title}</span>
                  <span className="moment-tab__desc">{moment.subtitle}</span>
                </button>
              );
            })}
          </div>
        </section>

        <div className="shop-controls" role="region" aria-label="Catalog filters">
          <div
            className="shop-controls__categories"
            role="group"
            aria-label="Filter by category"
          >
            {categories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={`category-btn ${isSelected ? 'is-selected' : ''}`}
                  aria-pressed={isSelected}
                  onClick={() => onSelectCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="shop-controls__inputs">
            <div className="shop-search">
              <label htmlFor="shop-search-input" className="shop-control-label">
                Search
              </label>
              <div className="shop-search__field">
                <input
                  id="shop-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => onSearchChange(event.target.value)}
                  placeholder="Search trench, linen, loafer..."
                  className="shop-search__input"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="shop-search__clear"
                    aria-label="Clear search query"
                    onClick={() => onSearchChange('')}
                  >
                    &times;
                  </button>
                )}
              </div>
            </div>

            <div className="shop-sort">
              <label htmlFor="shop-sort-select" className="shop-control-label">
                Sort
              </label>
              <select
                id="shop-sort-select"
                value={sortBy}
                onChange={(event) => onSortChange(event.target.value)}
                className="shop-sort__select"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="shop-status" role="status" aria-live="polite">
          <p className="shop-status__count">
            Showing <strong>{filteredProducts.length}</strong> of{' '}
            {products.length}{' '}
            {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            {activeMomentData ? ` · ${activeMomentData.title}` : ''}
            {activeCategory !== 'All' ? ` · ${activeCategory}` : ''}
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              className="shop-status__reset"
              onClick={onResetFilters}
            >
              Reset all filters
            </button>
          )}
        </div>

        {filteredProducts.length > 0 ? (
          <div className="shop-grid">
            {filteredProducts.map((product) => {
              const isSaved = wishlistIds.includes(product.id);
              return (
                <article key={product.id} className="product-card">
                  <div className="product-card__meta">
                    <span className="product-card__plate">
                      No. {product.plate}
                    </span>
                    <span className="product-card__tag">
                      {product.momentLabel} · {product.category}
                    </span>
                  </div>

                  <button
                    type="button"
                    className="product-card__media-btn"
                    aria-label={`View item: ${product.name}`}
                    onClick={() => onViewProduct(product.id)}
                  >
                    <div
                      className="product-card__media"
                      style={{ backgroundColor: product.fallbackColor }}
                    >
                      <img
                        src={product.imageUrl}
                        alt={product.imageAlt}
                        className="product-card__image"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </button>

                  <div className="product-card__body">
                    <div className="product-card__head">
                      <h2 className="product-card__title">{product.name}</h2>
                      <p className="product-card__price">
                        {formatPrice(product.price)}
                      </p>
                    </div>

                    <p className="product-card__fabric">{product.fabric}</p>

                    <div className="product-card__footer">
                      <div
                        className="product-card__swatches"
                        aria-label={`Available colors: ${product.colors
                          .map((c) => c.name)
                          .join(', ')}`}
                      >
                        {product.colors.map((color) => (
                          <span
                            key={color.name}
                            className="product-card__swatch"
                            title={color.name}
                            style={{ backgroundColor: color.hex }}
                          />
                        ))}
                        <span className="product-card__color-count">
                          {product.colors.length}{' '}
                          {product.colors.length === 1 ? 'tone' : 'tones'}
                        </span>
                      </div>

                      <div className="product-card__actions">
                        <button
                          type="button"
                          className={`product-card__save-btn ${
                            isSaved ? 'is-saved' : ''
                          }`}
                          aria-pressed={isSaved}
                          aria-label={
                            isSaved
                              ? `Remove ${product.name} from wishlist`
                              : `Save ${product.name} to wishlist`
                          }
                          onClick={() => onToggleWishlist(product.id)}
                        >
                          <BookmarkIcon filled={isSaved} />
                          <span>{isSaved ? 'Saved' : 'Save'}</span>
                        </button>
                        <button
                          type="button"
                          className="product-card__view-btn"
                          onClick={() => onViewProduct(product.id)}
                        >
                          View item &rarr;
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="shop-empty" role="status">
            <p className="eyebrow eyebrow--cobalt">No Matches</p>
            <h2 className="shop-empty__title">
              No pieces matched your current selection.
            </h2>
            <p className="shop-empty__copy">
              Try broadening your search terms or clearing the active moment and
              category filters to browse the full 13-piece archive.
            </p>
            <button
              type="button"
              className="shop-empty__btn"
              onClick={onResetFilters}
            >
              Reset all filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
