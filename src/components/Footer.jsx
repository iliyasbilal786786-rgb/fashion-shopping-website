import { useState } from 'react';
import './Footer.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Footer({
  moments,
  emailInputRef,
  onGoHome,
  onGoToShop,
  onGoToSection,
}) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed) {
      setSubmittedEmail('');
      setError('Please enter your email address.');
      return;
    }

    if (!EMAIL_PATTERN.test(trimmed)) {
      setSubmittedEmail('');
      setError('Please enter a valid email address (for example, name@domain.com).');
      return;
    }

    setError('');
    setSubmittedEmail(trimmed);
    setEmail('');
  };

  return (
    <footer id="newsletter" className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <a
              href="#top"
              className="site-footer__wordmark"
              onClick={(event) => {
                event.preventDefault();
                onGoHome();
              }}
            >
              THREADLINE
            </a>
            <p className="site-footer__colophon">
              An editorial fashion house organized around the rhythm of the day.
              Explore Issue 04 moments and browse the curated archive in the
              Shop.
            </p>
          </div>

          <div className="site-footer__nav-columns">
            <nav aria-label="Footer navigation">
              <h3 className="site-footer__heading">Index</h3>
              <ul className="site-footer__list">
                <li>
                  <a
                    href="#top"
                    className="site-footer__link"
                    onClick={(event) => {
                      event.preventDefault();
                      onGoHome();
                    }}
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#shop"
                    className="site-footer__link"
                    onClick={(event) => {
                      event.preventDefault();
                      onGoToShop('all');
                    }}
                  >
                    Shop
                  </a>
                </li>
                <li>
                  <a
                    href="#moments"
                    className="site-footer__link"
                    onClick={(event) => {
                      event.preventDefault();
                      onGoToSection('moments');
                    }}
                  >
                    The Edit
                  </a>
                </li>
                <li>
                  <a
                    href="#story"
                    className="site-footer__link"
                    onClick={(event) => {
                      event.preventDefault();
                      onGoToSection('story');
                    }}
                  >
                    Brand Story
                  </a>
                </li>
              </ul>
            </nav>

            <nav aria-label="Moments navigation">
              <h3 className="site-footer__heading">Moments</h3>
              <ul className="site-footer__list">
                {moments.map((moment) => (
                  <li key={moment.id}>
                    <a
                      href={`#shop?moment=${moment.id}`}
                      className="site-footer__link"
                      onClick={(event) => {
                        event.preventDefault();
                        onGoToShop(moment.id);
                      }}
                    >
                      {moment.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="site-footer__newsletter">
            <p className="eyebrow eyebrow--cobalt">The Dispatch</p>
            <h2 className="site-footer__newsletter-title">
              Receive issue notes &amp; early capsule access.
            </h2>
            <p className="site-footer__newsletter-copy">
              Occasional letters when a new moment opens. No noise, no daily
              promotions.
            </p>

            <form
              className="newsletter-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <div className="newsletter-form__row">
                <input
                  ref={emailInputRef}
                  id="newsletter-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (error) setError('');
                  }}
                  aria-invalid={Boolean(error)}
                  aria-describedby={
                    error
                      ? 'newsletter-feedback'
                      : submittedEmail
                        ? 'newsletter-feedback'
                        : undefined
                  }
                  className={`newsletter-form__input ${
                    error ? 'newsletter-form__input--error' : ''
                  }`}
                />
                <button type="submit" className="newsletter-form__submit">
                  Subscribe
                </button>
              </div>

              <div
                id="newsletter-feedback"
                className="newsletter-form__feedback"
                role="status"
                aria-live="polite"
              >
                {error && <p className="newsletter-form__error">{error}</p>}
                {submittedEmail && (
                  <p className="newsletter-form__success">
                    Thank you — <strong>{submittedEmail}</strong> is noted for
                    the Issue 04 dispatch. (Local validation only; no external
                    mailing list connected.)
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__legal">
            &copy; 2026 THREADLINE Studio. Issue No. 04 · Editorial &amp; Shop
            Archive.
          </p>
          <a href="#top" className="site-footer__back-top">
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
