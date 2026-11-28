import './Hero.css';

export function Hero({ hero, moments, onExploreEdit, onSelectMoment }) {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__meta-row">
            <span className="eyebrow eyebrow--cobalt">{hero.issueLabel}</span>
            <span className="hero__edition">{hero.edition}</span>
          </div>

          <h1 id="hero-heading" className="hero__title">
            Dress for the <em>in-between.</em>
          </h1>

          <p className="hero__intro">{hero.intro}</p>

          <div className="hero__cta-row">
            <a
              href="#shop"
              className="hero__cta"
              onClick={(event) => {
                event.preventDefault();
                onExploreEdit();
              }}
            >
              <span>{hero.ctaLabel}</span>
              <span className="hero__cta-arrow" aria-hidden="true">
                &rarr;
              </span>
            </a>
            <a href="#story" className="hero__secondary-link">
              Read the house note
            </a>
          </div>

          <div className="hero__index" aria-label="Moment index">
            <p className="hero__index-label">Current Chapters</p>
            <ul className="hero__index-list">
              {moments.map((moment) => (
                <li key={moment.id}>
                  <a
                    href={`#shop?moment=${moment.id}`}
                    className="hero__index-link"
                    onClick={(event) => {
                      event.preventDefault();
                      onSelectMoment(moment.id);
                    }}
                  >
                    <span className="hero__index-num">{moment.plate}</span>
                    <span className="hero__index-name">{moment.title}</span>
                    <span className="hero__index-hours">{moment.hours}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <figure className="hero__figure">
          <div
            className="hero__media-frame"
            style={{ backgroundColor: hero.fallbackColor }}
          >
            <img
              src={hero.imageUrl}
              alt={hero.imageAlt}
              className="hero__image"
              loading="eager"
              decoding="async"
            />
          </div>
          <figcaption className="hero__caption">
            <p className="caption">
              <strong>{hero.plateLabel}</strong>
              {hero.caption}
            </p>
            <span className="hero__stamp">{hero.stamp}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
