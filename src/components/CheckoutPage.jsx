import { useRef, useState } from 'react';
import './CheckoutPage.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function formatPrice(amount) {
  return `$${amount.toLocaleString('en-US')}`;
}

function generateOrderNumber() {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `THL-26-${digits}`;
}

const INITIAL_FORM = {
  name: '',
  email: '',
  address: '',
  city: '',
  postalCode: '',
  country: '',
  note: '',
};

export function CheckoutPage({
  bagItems,
  bagCount,
  subtotal,
  confirmedOrder,
  onPlaceDemoOrder,
  onGoToShop,
  onGoHome,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const fieldRefs = {
    name: useRef(null),
    email: useRef(null),
    address: useRef(null),
    city: useRef(null),
    postalCode: useRef(null),
    country: useRef(null),
  };

  const handleFieldChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your full name for delivery.';
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email =
        'Please enter a valid email address (for example, name@domain.com).';
    }
    if (!form.address.trim()) {
      nextErrors.address = 'Please enter a street address.';
    }
    if (!form.city.trim()) {
      nextErrors.city = 'Please enter your city.';
    }
    if (!form.postalCode.trim()) {
      nextErrors.postalCode = 'Please enter a postal or ZIP code.';
    }
    if (!form.country.trim()) {
      nextErrors.country = 'Please enter a country or region.';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstKey = [
        'name',
        'email',
        'address',
        'city',
        'postalCode',
        'country',
      ].find((key) => nextErrors[key]);
      if (firstKey) {
        fieldRefs[firstKey]?.current?.focus();
      }
      return;
    }

    onPlaceDemoOrder({
      orderNumber: generateOrderNumber(),
      placedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      customer: {
        name: form.name.trim(),
        email: form.email.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        postalCode: form.postalCode.trim(),
        country: form.country.trim(),
        note: form.note.trim(),
      },
      items: bagItems.map((item) => ({
        key: item.key,
        name: item.product.name,
        color: item.color,
        size: item.size,
        quantity: item.quantity,
        unitPrice: item.product.price,
        lineTotal: item.product.price * item.quantity,
        imageUrl: item.product.imageUrl,
        imageAlt: item.product.imageAlt,
        fallbackColor: item.product.fallbackColor,
      })),
      itemCount: bagCount,
      subtotal,
    });
  };

  if (confirmedOrder) {
    return (
      <section
        className="checkout"
        aria-labelledby="checkout-confirmation-title"
      >
        <div className="container">
          <div className="checkout__breadcrumb">
            <a
              href="#shop"
              className="checkout__back-link"
              onClick={(event) => {
                event.preventDefault();
                onGoToShop('all');
              }}
            >
              &larr; Return to the Shop
            </a>
            <span className="eyebrow eyebrow--cobalt">
              Demo Confirmation · {confirmedOrder.orderNumber}
            </span>
          </div>

          <div className="confirmation">
            <div className="confirmation__header">
              <p className="eyebrow eyebrow--cobalt">
                Demo Order Confirmed · {confirmedOrder.placedAt}
              </p>
              <h1
                id="checkout-confirmation-title"
                className="confirmation__title"
              >
                Thank you, {confirmedOrder.customer.name}.
              </h1>
              <p className="confirmation__lead">
                Your simulated order{' '}
                <strong>{confirmedOrder.orderNumber}</strong> has been recorded
                and your shopping bag has been cleared. Any saved pieces in your
                wishlist remain intact.
              </p>
              <p className="checkout__demo-note" role="note">
                <strong>Front-End Demo Notice:</strong> No real payment was
                processed and no order has been transmitted to a fulfillment
                service.
              </p>
            </div>

            <div className="confirmation__grid">
              <div className="confirmation__shipping">
                <h2 className="checkout__section-title">Delivery Details</h2>
                <dl className="confirmation__details">
                  <div className="confirmation__row">
                    <dt>Order Number</dt>
                    <dd>{confirmedOrder.orderNumber}</dd>
                  </div>
                  <div className="confirmation__row">
                    <dt>Recipient</dt>
                    <dd>{confirmedOrder.customer.name}</dd>
                  </div>
                  <div className="confirmation__row">
                    <dt>Confirmation Email</dt>
                    <dd>{confirmedOrder.customer.email}</dd>
                  </div>
                  <div className="confirmation__row">
                    <dt>Shipping Address</dt>
                    <dd>
                      {confirmedOrder.customer.address}
                      <br />
                      {confirmedOrder.customer.city},{' '}
                      {confirmedOrder.customer.postalCode}
                      <br />
                      {confirmedOrder.customer.country}
                    </dd>
                  </div>
                  {confirmedOrder.customer.note && (
                    <div className="confirmation__row">
                      <dt>Delivery Note</dt>
                      <dd>{confirmedOrder.customer.note}</dd>
                    </div>
                  )}
                </dl>

                <div className="confirmation__actions">
                  <button
                    type="button"
                    className="checkout__primary-btn"
                    onClick={() => onGoToShop('all')}
                  >
                    Return to the Shop
                  </button>
                  <button
                    type="button"
                    className="checkout__secondary-btn"
                    onClick={onGoHome}
                  >
                    Back to Home
                  </button>
                </div>
              </div>

              <aside
                className="checkout-summary"
                aria-label="Confirmed order summary"
              >
                <div className="checkout-summary__head">
                  <h2 className="checkout__section-title">Order Summary</h2>
                  <span className="eyebrow">
                    {confirmedOrder.itemCount}{' '}
                    {confirmedOrder.itemCount === 1 ? 'Piece' : 'Pieces'}
                  </span>
                </div>

                <ul className="checkout-summary__list">
                  {confirmedOrder.items.map((item) => (
                    <li key={item.key} className="checkout-summary__item">
                      <div
                        className="checkout-summary__media"
                        style={{ backgroundColor: item.fallbackColor }}
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.imageAlt}
                          className="checkout-summary__image"
                        />
                      </div>
                      <div className="checkout-summary__info">
                        <p className="checkout-summary__name">{item.name}</p>
                        <p className="checkout-summary__meta">
                          {item.color} · Size {item.size} · Qty {item.quantity}
                        </p>
                      </div>
                      <p className="checkout-summary__price">
                        {formatPrice(item.lineTotal)}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="checkout-summary__totals">
                  <div className="checkout-summary__row">
                    <span>Subtotal</span>
                    <span>{formatPrice(confirmedOrder.subtotal)}</span>
                  </div>
                  <div className="checkout-summary__row">
                    <span>Atelier Courier</span>
                    <span>Complimentary</span>
                  </div>
                  <div className="checkout-summary__row checkout-summary__row--total">
                    <span>Total (Demo)</span>
                    <span>{formatPrice(confirmedOrder.subtotal)}</span>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (bagItems.length === 0) {
    return (
      <section className="checkout" aria-labelledby="checkout-empty-title">
        <div className="container">
          <div className="checkout__breadcrumb">
            <a
              href="#shop"
              className="checkout__back-link"
              onClick={(event) => {
                event.preventDefault();
                onGoToShop('all');
              }}
            >
              &larr; Back to Shop
            </a>
            <span className="eyebrow">Demo Checkout</span>
          </div>

          <div className="checkout-empty" role="status">
            <p className="eyebrow eyebrow--cobalt">Bag Empty</p>
            <h1 id="checkout-empty-title" className="checkout-empty__title">
              Your shopping bag has no items to check out.
            </h1>
            <p className="checkout-empty__copy">
              Browse City Hours, Slow Mornings, or After Dark in the Shop to
              select your pieces before proceeding to demo checkout.
            </p>
            <div className="checkout-empty__actions">
              <button
                type="button"
                className="checkout__primary-btn"
                onClick={() => onGoToShop('all')}
              >
                Return to the Shop
              </button>
              <button
                type="button"
                className="checkout__secondary-btn"
                onClick={onGoHome}
              >
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="checkout" aria-labelledby="checkout-heading">
      <div className="container">
        <div className="checkout__breadcrumb">
          <a
            href="#shop"
            className="checkout__back-link"
            onClick={(event) => {
              event.preventDefault();
              onGoToShop('all');
            }}
          >
            &larr; Continue Shopping
          </a>
          <span className="eyebrow eyebrow--cobalt">
            Issue 04 · Demo Checkout
          </span>
        </div>

        <header className="checkout__header">
          <div>
            <p className="eyebrow eyebrow--cobalt">
              Front-End Demo · No Payment Required
            </p>
            <h1 id="checkout-heading" className="checkout__title">
              Atelier <em>Checkout</em>
            </h1>
          </div>
          <p className="checkout__demo-note" role="note">
            <strong>Demo Checkout:</strong> Enter sample delivery details below
            to preview your order confirmation. No credit card details are
            requested or processed.
          </p>
        </header>

        <div className="checkout__layout">
          <form
            className="checkout-form"
            onSubmit={handleSubmit}
            noValidate
            aria-label="Demo shipping details"
          >
            <h2 className="checkout__section-title">Shipping Information</h2>

            <div className="checkout-form__grid">
              <div className="checkout-field checkout-field--full">
                <label htmlFor="checkout-name" className="checkout-field__label">
                  Full name <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={fieldRefs.name}
                  id="checkout-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Clara Vance"
                  value={form.name}
                  onChange={handleFieldChange('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  className={`checkout-field__input ${
                    errors.name ? 'has-error' : ''
                  }`}
                />
                {errors.name && (
                  <p id="error-name" className="checkout-field__error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="checkout-field checkout-field--full">
                <label htmlFor="checkout-email" className="checkout-field__label">
                  Email address <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={fieldRefs.email}
                  id="checkout-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="clara@domain.com"
                  value={form.email}
                  onChange={handleFieldChange('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  className={`checkout-field__input ${
                    errors.email ? 'has-error' : ''
                  }`}
                />
                {errors.email && (
                  <p id="error-email" className="checkout-field__error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>

              <div className="checkout-field checkout-field--full">
                <label htmlFor="checkout-address" className="checkout-field__label">
                  Delivery street address <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={fieldRefs.address}
                  id="checkout-address"
                  name="address"
                  type="text"
                  autoComplete="street-address"
                  placeholder="148 Mercer Street, Apt 4B"
                  value={form.address}
                  onChange={handleFieldChange('address')}
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? 'error-address' : undefined}
                  className={`checkout-field__input ${
                    errors.address ? 'has-error' : ''
                  }`}
                />
                {errors.address && (
                  <p
                    id="error-address"
                    className="checkout-field__error"
                    role="alert"
                  >
                    {errors.address}
                  </p>
                )}
              </div>

              <div className="checkout-field">
                <label htmlFor="checkout-city" className="checkout-field__label">
                  City <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={fieldRefs.city}
                  id="checkout-city"
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  placeholder="New York"
                  value={form.city}
                  onChange={handleFieldChange('city')}
                  aria-invalid={Boolean(errors.city)}
                  aria-describedby={errors.city ? 'error-city' : undefined}
                  className={`checkout-field__input ${
                    errors.city ? 'has-error' : ''
                  }`}
                />
                {errors.city && (
                  <p id="error-city" className="checkout-field__error" role="alert">
                    {errors.city}
                  </p>
                )}
              </div>

              <div className="checkout-field">
                <label htmlFor="checkout-postal" className="checkout-field__label">
                  Postal / ZIP code <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={fieldRefs.postalCode}
                  id="checkout-postal"
                  name="postalCode"
                  type="text"
                  autoComplete="postal-code"
                  placeholder="10012"
                  value={form.postalCode}
                  onChange={handleFieldChange('postalCode')}
                  aria-invalid={Boolean(errors.postalCode)}
                  aria-describedby={
                    errors.postalCode ? 'error-postal' : undefined
                  }
                  className={`checkout-field__input ${
                    errors.postalCode ? 'has-error' : ''
                  }`}
                />
                {errors.postalCode && (
                  <p
                    id="error-postal"
                    className="checkout-field__error"
                    role="alert"
                  >
                    {errors.postalCode}
                  </p>
                )}
              </div>

              <div className="checkout-field checkout-field--full">
                <label htmlFor="checkout-country" className="checkout-field__label">
                  Country / Region <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={fieldRefs.country}
                  id="checkout-country"
                  name="country"
                  type="text"
                  autoComplete="country-name"
                  placeholder="United States"
                  value={form.country}
                  onChange={handleFieldChange('country')}
                  aria-invalid={Boolean(errors.country)}
                  aria-describedby={errors.country ? 'error-country' : undefined}
                  className={`checkout-field__input ${
                    errors.country ? 'has-error' : ''
                  }`}
                />
                {errors.country && (
                  <p
                    id="error-country"
                    className="checkout-field__error"
                    role="alert"
                  >
                    {errors.country}
                  </p>
                )}
              </div>

              <div className="checkout-field checkout-field--full">
                <label htmlFor="checkout-note" className="checkout-field__label">
                  Delivery note (optional)
                </label>
                <input
                  id="checkout-note"
                  name="note"
                  type="text"
                  placeholder="Leave with concierge or ring studio bell"
                  value={form.note}
                  onChange={handleFieldChange('note')}
                  className="checkout-field__input"
                />
              </div>
            </div>

            <div className="checkout-form__footer">
              <p className="checkout-form__demo-caption">
                Demo mode: clicking submit clears your bag and generates a
                preview confirmation without charging any payment method.
              </p>
              <button type="submit" className="checkout__primary-btn">
                Complete Demo Order &mdash; {formatPrice(subtotal)}
              </button>
            </div>
          </form>

          <aside className="checkout-summary" aria-label="Order summary">
            <div className="checkout-summary__head">
              <h2 className="checkout__section-title">Order Summary</h2>
              <span className="eyebrow">
                {bagCount} {bagCount === 1 ? 'Piece' : 'Pieces'}
              </span>
            </div>

            <ul className="checkout-summary__list">
              {bagItems.map((item) => (
                <li key={item.key} className="checkout-summary__item">
                  <div
                    className="checkout-summary__media"
                    style={{ backgroundColor: item.product.fallbackColor }}
                  >
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.imageAlt}
                      className="checkout-summary__image"
                    />
                  </div>
                  <div className="checkout-summary__info">
                    <p className="checkout-summary__name">
                      {item.product.name}
                    </p>
                    <p className="checkout-summary__meta">
                      {item.color} · Size {item.size} · Qty {item.quantity}
                    </p>
                  </div>
                  <p className="checkout-summary__price">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="checkout-summary__totals">
              <div className="checkout-summary__row">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="checkout-summary__row">
                <span>Atelier Courier</span>
                <span>Complimentary</span>
              </div>
              <div className="checkout-summary__row checkout-summary__row--total">
                <span>Demo Total</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
