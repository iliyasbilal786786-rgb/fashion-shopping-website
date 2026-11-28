import { useState } from 'react';
import './Header.css';

function SearchIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="7" />
      <line x1="16.5" y1="16.5" x2="21" y2="21" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
    >
      <path d="M5 8h14l-1.2 12H6.2L5 8z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

function WishlistIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
    >
      <path d="M6 3h12v18l-6-4.5L6 21V3z" />
    </svg>
  );
}

function MenuIcon({ isOpen }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      {isOpen ? (
        <>
          <line x1="5" y1="5" x2="19" y2="19" />
          <line x1="19" y1="5" x2="5" y2="19" />
        </>
      ) : (
        <>
          <line x1="3" y1="8" x2="21" y2="8" />
          <line x1="3" y1="16" x2="21" y2="16" />
        </>
      )}
    </svg>
  );
}

export function Header({
  currentPage,
  bagCount,
  wishlistCount,
  onGoHome,
  onGoToShop,
  onGoToSection,
  onOpenSearch,
  onOpenWishlist,
  onOpenBag,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleHomeClick = (event) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onGoHome();
  };

  const handleShopClick = (event) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onGoToShop('all');
  };

  const handleSectionClick = (event, sectionId) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onGoToSection(sectionId);
  };

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <div className="site-header__left">
          <button
            type="button"
            className="site-header__menu-btn"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <MenuIcon isOpen={mobileMenuOpen} />
          </button>

          <nav className="site-header__nav" aria-label="Primary navigation">
            <ul className="site-header__nav-list">
              <li>
                <a
                  href="#top"
                  className={`site-header__link ${
                    currentPage === 'home' ? 'is-active' : ''
                  }`}
                  aria-current={currentPage === 'home' ? 'page' : undefined}
                  onClick={handleHomeClick}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#shop"
                  className={`site-header__link ${
                    currentPage === 'shop' ? 'is-active' : ''
                  }`}
                  aria-current={currentPage === 'shop' ? 'page' : undefined}
                  onClick={handleShopClick}
                >
                  Shop
                </a>
              </li>
              <li>
                <a
                  href="#moments"
                  className="site-header__link"
                  onClick={(event) => handleSectionClick(event, 'moments')}
                >
                  The Edit
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <a
          href="#top"
          className="site-header__wordmark"
          aria-label="THREADLINE home"
          onClick={handleHomeClick}
        >
          THREADLINE
        </a>

        <div className="site-header__actions">
          <button
            type="button"
            className="site-header__icon-btn"
            aria-label="Search shop and editorial sections"
            onClick={onOpenSearch}
          >
            <SearchIcon />
          </button>
          <button
            type="button"
            className="site-header__icon-btn"
            aria-label={`Open wishlist, ${wishlistCount} saved ${
              wishlistCount === 1 ? 'item' : 'items'
            }`}
            onClick={onOpenWishlist}
          >
            <WishlistIcon />
            <span className="site-header__bag-count" aria-hidden="true">
              {wishlistCount}
            </span>
          </button>
          <button
            type="button"
            className="site-header__icon-btn site-header__bag-btn"
            aria-label={`Open shopping bag, ${bagCount} ${
              bagCount === 1 ? 'item' : 'items'
            }`}
            onClick={onOpenBag}
          >
            <BagIcon />
            <span className="site-header__bag-count" aria-hidden="true">
              {bagCount}
            </span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <div className="container mobile-nav__inner">
            <ul className="mobile-nav__list">
              <li>
                <a
                  href="#top"
                  className={`mobile-nav__link ${
                    currentPage === 'home' ? 'is-active' : ''
                  }`}
                  aria-current={currentPage === 'home' ? 'page' : undefined}
                  onClick={handleHomeClick}
                >
                  <span>01</span>
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#shop"
                  className={`mobile-nav__link ${
                    currentPage === 'shop' ? 'is-active' : ''
                  }`}
                  aria-current={currentPage === 'shop' ? 'page' : undefined}
                  onClick={handleShopClick}
                >
                  <span>02</span>
                  Shop
                </a>
              </li>
              <li>
                <a
                  href="#moments"
                  className="mobile-nav__link"
                  onClick={(event) => handleSectionClick(event, 'moments')}
                >
                  <span>03</span>
                  The Edit
                </a>
              </li>
              <li>
                <a
                  href="#story"
                  className="mobile-nav__link"
                  onClick={(event) => handleSectionClick(event, 'story')}
                >
                  <span>04</span>
                  Brand Story
                </a>
              </li>
              <li>
                <a
                  href="#newsletter"
                  className="mobile-nav__link"
                  onClick={(event) => handleSectionClick(event, 'newsletter')}
                >
                  <span>05</span>
                  Dispatch
                </a>
              </li>
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
