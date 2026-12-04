import { useEffect, useState } from 'react';
import { marked } from 'marked';
import t from '../strings';
import { LEVELS } from '../guides';
import { MODES } from '../utils/answers';
import { canRecognizeSpeech } from '../utils/recognition';

export const GUIDE_ROUND_SIZE = 20;

// The buttons above a guide that has practice sentences: a choice of level, then one button per
// mode, each with its best score at that level.
function PracticePanel({ practice, level, onLevel, bestFor, onPractise }) {
  const levels = LEVELS.filter((l) => practice[l]);
  const modes = MODES.filter((mode) => mode !== 'speak' || canRecognizeSpeech);
  const count = practice[level].length;
  return (
    <section className="practice-panel">
      <h3 className="practice-heading">{t.guidePractice}</h3>
      <div className="level-picker" role="group" aria-label={t.guidePracticeLevel}>
        {levels.map((l) => (
          <button
            key={l}
            type="button"
            className={l === level ? 'level-button is-selected' : 'level-button'}
            aria-pressed={l === level}
            onClick={() => onLevel(l)}
          >
            {l}
          </button>
        ))}
      </div>
      <p className="note">{t.guidePracticeCount(Math.min(GUIDE_ROUND_SIZE, count), count)}</p>
      {modes.map((mode, i) => {
        const best = bestFor(level)?.[mode];
        return (
          <button
            key={mode}
            type="button"
            className={i === 0 ? 'primary-button' : 'secondary-button'}
            onClick={() => onPractise(level, mode)}
          >
            {t.guideModes[mode]}
            {best && <span className="mode-best"> · ✓ {t.best(best.correct, best.total)}</span>}
          </button>
        );
      })}
      {!canRecognizeSpeech && <p className="note">{t.noRecognition}</p>}
    </section>
  );
}

// Guides already downloaded, by URL, so going back and forth doesn't fetch them again.
const loaded = new Map();

// The guides write arrows as LaTeX ("$\rightarrow$"), which Markdown doesn't render.
const toHtml = (markdown) => marked.parse(markdown.replaceAll('$\\rightarrow$', '→'));

// One grammar guide, downloaded when opened and rendered from its Markdown, with its practice
// buttons above it if it has any. The guides are the app's own files, so their HTML is trusted.
export default function GuideScreen({ guide, level, onLevel, bestFor, onPractise, onBack }) {
  const [state, setState] = useState(() =>
    loaded.has(guide.url) ? { html: loaded.get(guide.url) } : { loading: true }
  );
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (loaded.has(guide.url)) return;
    let cancelled = false;
    setState({ loading: true });
    fetch(guide.url)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.text();
      })
      .then((text) => {
        const html = toHtml(text);
        loaded.set(guide.url, html);
        if (!cancelled) setState({ html });
      })
      .catch(() => {
        if (!cancelled) setState({ failed: true });
      });
    return () => {
      cancelled = true;
    };
  }, [guide.url, attempt]);

  return (
    <main className="page">
      <button type="button" className="link-button" onClick={onBack}>{t.back}</button>
      {guide.practice && (
        <PracticePanel
          practice={guide.practice}
          level={level}
          onLevel={onLevel}
          bestFor={bestFor}
          onPractise={onPractise}
        />
      )}
      {state.loading && <p className="guide-status">{t.guideLoading}</p>}
      {state.failed && (
        <div className="guide-status">
          <p>{t.guideFailed}</p>
          <button type="button" className="secondary-button" onClick={() => setAttempt((n) => n + 1)}>
            {t.tryAgain}
          </button>
        </div>
      )}
      {state.html && <article className="guide" dangerouslySetInnerHTML={{ __html: state.html }} />}
    </main>
  );
}
