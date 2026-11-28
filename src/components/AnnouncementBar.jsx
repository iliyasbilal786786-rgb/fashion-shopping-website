import './AnnouncementBar.css';

export function AnnouncementBar({ items, activeIndex, onCycle }) {
  const current = items[activeIndex];

  return (
    <div className="announcement" role="region" aria-label="Editorial dispatch">
      <div className="container announcement__inner">
        <span className="announcement__tag" aria-hidden="true">
          <span className="announcement__dot" />
          Dispatch
        </span>
        <p className="announcement__message">
          <span className="announcement__issue">{current.issue}</span>
          <span className="announcement__separator" aria-hidden="true">
            /
          </span>
          <span>{current.text}</span>
        </p>
        <button
          type="button"
          className="announcement__cycle"
          onClick={onCycle}
          aria-label={`Next dispatch note (${activeIndex + 1} of ${items.length})`}
        >
          0{activeIndex + 1} / 0{items.length} &rarr;
        </button>
      </div>
    </div>
  );
}
