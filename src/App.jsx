import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ANNOUNCEMENTS,
  BRAND_STORY,
  HERO_DATA,
  MOMENTS,
  SEARCH_INDEX,
} from './data/editorial';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  SORT_OPTIONS,
} from './data/products';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MomentsSection } from './components/MomentsSection';
import { BrandStory } from './components/BrandStory';
import { ShopPage } from './components/ShopPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CheckoutPage } from './components/CheckoutPage';
import { Footer } from './components/Footer';
import { EditorialDrawer } from './components/EditorialDrawer';

const VALID_MOMENTS = new Set(MOMENTS.map((m) => m.id));
const PRODUCTS_BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]));
const BAG_STORAGE_KEY = 'threadline_bag_v1';
const WISHLIST_STORAGE_KEY = 'threadline_wishlist_v1';

function parseLocationHash() {
  const rawHash = window.location.hash || '';
  if (rawHash === '#checkout') {
    return { page: 'checkout', moment: 'all', productId: null };
  }

  if (rawHash.startsWith('#product/')) {
    const productId = rawHash.slice('#product/'.length);
    if (PRODUCTS_BY_ID.has(productId)) {
      return { page: 'product', moment: 'all', productId };
    }
    return { page: 'shop', moment: 'all', productId: null };
  }

  if (rawHash === '#shop' || rawHash.startsWith('#shop?')) {
    const queryString = rawHash.split('?')[1] || '';
    const params = new URLSearchParams(queryString);
    const momentParam = params.get('moment');
    return {
      page: 'shop',
      moment: momentParam && VALID_MOMENTS.has(momentParam) ? momentParam : 'all',
      productId: null,
    };
  }

  return { page: 'home', moment: 'all', productId: null };
}

function loadBagFromStorage() {
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry) =>
        entry &&
        typeof entry.productId === 'string' &&
        PRODUCTS_BY_ID.has(entry.productId) &&
        typeof entry.color === 'string' &&
        typeof entry.size === 'string' &&
        Number.isInteger(entry.quantity) &&
        entry.quantity >= 1
    );
  } catch {
    return [];
  }
}

function loadWishlistFromStorage() {
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return [...new Set(parsed.filter((id) => typeof id === 'string' && PRODUCTS_BY_ID.has(id)))];
  } catch {
    return [];
  }
}

export default function App() {
  const initialRoute = parseLocationHash();
  const [currentPage, setCurrentPage] = useState(initialRoute.page);
  const [shopMoment, setShopMoment] = useState(initialRoute.moment);
  const [activeProductId, setActiveProductId] = useState(initialRoute.productId);
  const [shopCategory, setShopCategory] = useState('All');
  const [shopSearch, setShopSearch] = useState('');
  const [shopSort, setShopSort] = useState('featured');
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [drawer, setDrawer] = useState(null);
  const [bagEntries, setBagEntries] = useState(loadBagFromStorage);
  const [wishlistIds, setWishlistIds] = useState(loadWishlistFromStorage);
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const newsletterInputRef = useRef(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagEntries));
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [bagEntries]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistIds)
      );
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }, [wishlistIds]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseLocationHash();
      setCurrentPage(next.page);
      if (next.page === 'shop') {
        setShopMoment(next.moment);
      }
      if (next.page === 'product') {
        setActiveProductId(next.productId);
      }
      if (next.page !== 'checkout') {
        setConfirmedOrder(null);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  const bagItems = useMemo(
    () =>
      bagEntries
        .map((entry) => {
          const product = PRODUCTS_BY_ID.get(entry.productId);
          if (!product) return null;
          return {
            ...entry,
            key: `${entry.productId}::${entry.color}::${entry.size}`,
            product,
          };
        })
        .filter(Boolean),
    [bagEntries]
  );

  const bagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems]
  );

  const bagSubtotal = useMemo(
    () =>
      bagItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      ),
    [bagItems]
  );

  const wishlistProducts = useMemo(
    () => wishlistIds.map((id) => PRODUCTS_BY_ID.get(id)).filter(Boolean),
    [wishlistIds]
  );

  const closeDrawer = useCallback(() => {
    setDrawer(null);
  }, []);

  const cycleAnnouncement = () => {
    setAnnouncementIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
  };

  const navigateHome = useCallback(() => {
    setDrawer(null);
    setConfirmedOrder(null);
    setCurrentPage('home');
    if (window.location.hash !== '#top') {
      window.history.pushState(null, '', '#top');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateToShop = useCallback((momentId = 'all') => {
    const nextMoment =
      momentId && VALID_MOMENTS.has(momentId) ? momentId : 'all';
    setDrawer(null);
    setConfirmedOrder(null);
    setShopMoment(nextMoment);
    setShopCategory('All');
    setShopSearch('');
    setShopSort('featured');
    setCurrentPage('shop');

    const nextHash =
      nextMoment === 'all' ? '#shop' : `#shop?moment=${nextMoment}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, []);

  const navigateToProduct = useCallback((productId) => {
    if (!PRODUCTS_BY_ID.has(productId)) return;
    setDrawer(null);
    setConfirmedOrder(null);
    setActiveProductId(productId);
    setCurrentPage('product');

    const nextHash = `#product/${productId}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, []);

  const navigateToCheckout = useCallback(() => {
    setDrawer(null);
    setConfirmedOrder(null);
    setCurrentPage('checkout');

    if (window.location.hash !== '#checkout') {
      window.history.pushState(null, '', '#checkout');
    }

    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, []);

  const handleSelectShopMoment = useCallback((momentId) => {
    const nextMoment =
      momentId && VALID_MOMENTS.has(momentId) ? momentId : 'all';
    setShopMoment(nextMoment);
    const nextHash =
      nextMoment === 'all' ? '#shop' : `#shop?moment=${nextMoment}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, []);

  const handleResetShopFilters = useCallback(() => {
    setShopMoment('all');
    setShopCategory('All');
    setShopSearch('');
    setShopSort('featured');
    if (window.location.hash !== '#shop') {
      window.history.replaceState(null, '', '#shop');
    }
  }, []);

  const goToSection = useCallback((sectionId) => {
    setDrawer(null);

    const scrollTarget = () => {
      window.requestAnimationFrame(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        if (sectionId === 'newsletter') {
          window.setTimeout(() => {
            newsletterInputRef.current?.focus({ preventScroll: true });
          }, 300);
        }
      });
    };

    if (sectionId === 'newsletter') {
      scrollTarget();
      return;
    }

    setConfirmedOrder(null);
    setCurrentPage('home');
    if (window.location.hash !== `#${sectionId}`) {
      window.history.pushState(null, '', `#${sectionId}`);
    }
    window.setTimeout(scrollTarget, 40);
  }, []);

  const handleToggleWishlist = useCallback((productId) => {
    if (!PRODUCTS_BY_ID.has(productId)) return;
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const handleAddToBag = useCallback(
    ({ productId, color, size, quantity }) => {
      setBagEntries((prev) => {
        const existingIndex = prev.findIndex(
          (entry) =>
            entry.productId === productId &&
            entry.color === color &&
            entry.size === size
        );

        if (existingIndex >= 0) {
          return prev.map((entry, idx) =>
            idx === existingIndex
              ? { ...entry, quantity: Math.min(99, entry.quantity + quantity) }
              : entry
          );
        }

        return [...prev, { productId, color, size, quantity }];
      });
    },
    []
  );

  const handleUpdateBagQuantity = useCallback((key, nextQuantity) => {
    setBagEntries((prev) =>
      prev.map((entry) => {
        const entryKey = `${entry.productId}::${entry.color}::${entry.size}`;
        if (entryKey !== key) return entry;
        return { ...entry, quantity: Math.max(1, Math.min(99, nextQuantity)) };
      })
    );
  }, []);

  const handleRemoveBagItem = useCallback((key) => {
    setBagEntries((prev) =>
      prev.filter(
        (entry) =>
          `${entry.productId}::${entry.color}::${entry.size}` !== key
      )
    );
  }, []);

  const handleContinueShopping = useCallback(() => {
    setDrawer(null);
    if (currentPage === 'home' || currentPage === 'checkout') {
      navigateToShop('all');
    }
  }, [currentPage, navigateToShop]);

  const handlePlaceDemoOrder = useCallback((orderRecord) => {
    setConfirmedOrder(orderRecord);
    setBagEntries([]);
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, []);

  const activeProduct = activeProductId
    ? PRODUCTS_BY_ID.get(activeProductId) || null
    : null;

  return (
    <div id="top">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <AnnouncementBar
        items={ANNOUNCEMENTS}
        activeIndex={announcementIndex}
        onCycle={cycleAnnouncement}
      />

      <Header
        currentPage={currentPage}
        bagCount={bagCount}
        wishlistCount={wishlistIds.length}
        onGoHome={navigateHome}
        onGoToShop={navigateToShop}
        onGoToSection={goToSection}
        onOpenSearch={() => setDrawer({ type: 'search' })}
        onOpenWishlist={() => setDrawer({ type: 'wishlist' })}
        onOpenBag={() => setDrawer({ type: 'bag' })}
      />

      <main id="main-content">
        {currentPage === 'home' && (
          <>
            <Hero
              hero={HERO_DATA}
              moments={MOMENTS}
              onExploreEdit={() => navigateToShop('all')}
              onSelectMoment={navigateToShop}
            />

            <MomentsSection
              moments={MOMENTS}
              onSelectMoment={navigateToShop}
            />

            <BrandStory story={BRAND_STORY} />
          </>
        )}

        {currentPage === 'shop' && (
          <ShopPage
            moments={MOMENTS}
            products={PRODUCTS}
            categories={PRODUCT_CATEGORIES}
            sortOptions={SORT_OPTIONS}
            activeMoment={shopMoment}
            activeCategory={shopCategory}
            searchQuery={shopSearch}
            sortBy={shopSort}
            wishlistIds={wishlistIds}
            onSelectMoment={handleSelectShopMoment}
            onSelectCategory={setShopCategory}
            onSearchChange={setShopSearch}
            onSortChange={setShopSort}
            onResetFilters={handleResetShopFilters}
            onToggleWishlist={handleToggleWishlist}
            onViewProduct={navigateToProduct}
            onGoHome={navigateHome}
          />
        )}

        {currentPage === 'product' && activeProduct && (
          <ProductDetailPage
            product={activeProduct}
            allProducts={PRODUCTS}
            isWishlisted={wishlistIds.includes(activeProduct.id)}
            onToggleWishlist={handleToggleWishlist}
            onAddToBag={handleAddToBag}
            onOpenBag={() => setDrawer({ type: 'bag' })}
            onSelectProduct={navigateToProduct}
            onGoToShop={navigateToShop}
            onGoHome={navigateHome}
          />
        )}

        {currentPage === 'checkout' && (
          <CheckoutPage
            bagItems={bagItems}
            bagCount={bagCount}
            subtotal={bagSubtotal}
            confirmedOrder={confirmedOrder}
            onPlaceDemoOrder={handlePlaceDemoOrder}
            onGoToShop={navigateToShop}
            onGoHome={navigateHome}
          />
        )}
      </main>

      <Footer
        moments={MOMENTS}
        emailInputRef={newsletterInputRef}
        onGoHome={navigateHome}
        onGoToShop={navigateToShop}
        onGoToSection={goToSection}
      />

      <EditorialDrawer
        drawer={drawer}
        moments={MOMENTS}
        products={PRODUCTS}
        wishlistProducts={wishlistProducts}
        bagItems={bagItems}
        bagCount={bagCount}
        subtotal={bagSubtotal}
        searchIndex={SEARCH_INDEX}
        onClose={closeDrawer}
        onGoToShop={navigateToShop}
        onSelectProduct={navigateToProduct}
        onGoToSection={goToSection}
        onToggleWishlist={handleToggleWishlist}
        onUpdateBagQuantity={handleUpdateBagQuantity}
        onRemoveBagItem={handleRemoveBagItem}
        onContinueShopping={handleContinueShopping}
        onGoToCheckout={navigateToCheckout}
      />
    </div>
  );
}
