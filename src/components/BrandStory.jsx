import './BrandStory.css';

export function BrandStory({ story }) {
  return (
    <section id="story" className="story" aria-labelledby="story-heading">
      <div className="container story__grid">
        <figure className="story__figure">
          <div
            className="story__media"
            style={{ backgroundColor: story.fallbackColor }}
          >
            <img
              src={story.imageUrl}
              alt={story.imageAlt}
              className="story__image"
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption className="story__caption">
            <p className="caption">
              <strong>{story.plateLabel}</strong>
              {story.caption}
            </p>
          </figcaption>
        </figure>

        <div className="story__content">
          <p className="eyebrow eyebrow--cobalt">{story.eyebrow}</p>
          <h2 id="story-heading" className="story__title">
            {story.headline}
          </h2>
          <p className="story__lead">{story.lead}</p>

          <div className="story__body">
            {story.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <dl className="story__pillars">
            {story.pillars.map((pillar) => (
              <div key={pillar.label} className="story__pillar-row">
                <dt className="story__pillar-term">{pillar.label}</dt>
                <dd className="story__pillar-desc">{pillar.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
