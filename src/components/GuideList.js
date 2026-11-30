import t from '../strings';

// The Grammar Guide's page: one button per guide.
export default function GuideList({ guides, onSelect, onBack }) {
  return (
    <main className="page">
      <button type="button" className="link-button" onClick={onBack}>{t.back}</button>
      <section className="lesson-section" aria-labelledby="section-guide">
        <h2 className="section-heading" id="section-guide">{t.grammarGuide}</h2>
        <p className="section-description">{t.grammarGuideDescription}</p>
        <ul className="lesson-list">
          {guides.map((guide) => (
            <li key={guide.id}>
              <button type="button" className="lesson-card section-card" onClick={() => onSelect(guide.id)}>
                <span className="lesson-icon" aria-hidden="true">{guide.icon}</span>
                <span className="lesson-text">
                  <span className="lesson-number">{t.guideLevels}</span>
                  <span className="lesson-title">{guide.title}</span>
                </span>
                <span className="section-arrow" aria-hidden="true">→</span>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
