import './MomentsSection.css';

export function MomentsSection({ moments, onSelectMoment }) {
  return (
    <section
      id="moments"
      className="moments"
      aria-labelledby="moments-heading"
    >
      <div className="container">
        <header className="moments__header">
          <div className="moments__heading-group">
            <p className="eyebrow eyebrow--cobalt">The Edit · Three Chapters</p>
            <h2 id="moments-heading" className="moments__title">
              Choose your moment
            </h2>
          </div>
          <p className="moments__standfirst">
            We organize the wardrobe by lived hours rather than seasons—garments
            tailored for brisk pavement, unhurried linen light, and the stillness
            after dusk.
          </p>
        </header>

        <div className="moments__grid">
          {moments.map((moment, index) => (
            <article
              key={moment.id}
              className={`moment-card moment-card--slot-${index + 1}`}
            >
              <a
                href={`#shop?moment=${moment.id}`}
                className="moment-card__link"
                onClick={(event) => {
                  event.preventDefault();
                  onSelectMoment(moment.id);
                }}
              >
                <div className="moment-card__meta">
                  <span className="moment-card__plate">
                    Plate {moment.plate}
                  </span>
                  <span className="moment-card__hours">{moment.hours}</span>
                </div>

                <div
                  className="moment-card__media"
                  style={{ backgroundColor: moment.fallbackColor }}
                >
                  <img
                    src={moment.imageUrl}
                    alt={moment.imageAlt}
                    className="moment-card__image"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="moment-card__body">
                  <div className="moment-card__title-row">
                    <h3 className="moment-card__title">{moment.title}</h3>
                    <span className="moment-card__action" aria-hidden="true">
                      Shop moment &rarr;
                    </span>
                  </div>
                  <p className="moment-card__summary">{moment.subtitle}</p>
                  <p className="caption moment-card__caption">
                    <strong>Note</strong>
                    {moment.caption}
                  </p>
                </div>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
