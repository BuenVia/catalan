import { useEffect, useMemo, useState } from 'react';
import { marked } from 'marked';
import t from '../strings';
import { LEVELS } from '../guides';
import guideSection from '../guides/section';
import { MODES } from '../utils/answers';
import { canRecognizeSpeech } from '../utils/recognition';

// The practice panel above a guide that has practice sentences, as in BarceLang: a choice of level,
// then of concept at that level (with its number of sentences), then one button per mode, each with
// its best score for that concept. A round asks all of the concept's sentences.
function PracticePanel({ practice, level, set, onLevel, onConcept, bestFor, onPractise }) {
  const levels = LEVELS.filter((l) => practice[l]);
  const modes = MODES.filter((mode) => mode !== 'speak' || canRecognizeSpeech);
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
      <fieldset className="concept-picker">
        <legend>{t.guidePracticeConcept}</legend>
        {practice[level].map((s) => (
          <label key={s.slug} className={s === set ? 'concept-option is-selected' : 'concept-option'}>
            <input
              type="radio"
              name="concept"
              value={s.slug}
              checked={s === set}
              onChange={() => onConcept(s.slug)}
            />
            <span className="concept-name">{s.concept}</span>
            <span className="concept-count">{s.exercises.length}</span>
          </label>
        ))}
      </fieldset>
      <p className="note">{t.guidePracticeCount(set.concept, set.exercises.length)}</p>
      {modes.map((mode, i) => {
        const best = bestFor(level, set.slug)?.[mode];
        return (
          <button
            key={mode}
            type="button"
            className={i === 0 ? 'primary-button' : 'secondary-button'}
            onClick={() => onPractise(level, set.slug, mode)}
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

// Guides already downloaded and split into Markdown tokens, by URL, so going back and forth
// doesn't fetch them again.
const loaded = new Map();

// The guides write arrows as LaTeX ("$\rightarrow$"), which Markdown doesn't render.
const toTokens = (markdown) => marked.lexer(markdown.replaceAll('$\\rightarrow$', '→'));

// The guide as HTML: with a concept chosen to practise, only its section at its level (section.js).
function toHtml(tokens, practice, level, set) {
  if (!set) return marked.parser(tokens);
  const section = guideSection(tokens, level, set.heading, practice[level].map((s) => s.heading));
  section.links = tokens.links;
  return marked.parser(section);
}

// One grammar guide, downloaded when opened and rendered from its Markdown. With practice sentences,
// the practice panel comes first and only the section on the level and concept chosen there is
// shown: `set` is that concept's practice set. The guides are the app's own files, so their HTML is
// trusted.
export default function GuideScreen({ guide, level, set, onLevel, onConcept, bestFor, onPractise, onBack }) {
  const [state, setState] = useState(() =>
    loaded.has(guide.url) ? { tokens: loaded.get(guide.url) } : { loading: true }
  );
  const [attempt, setAttempt] = useState(0);
  const html = useMemo(
    () => state.tokens && toHtml(state.tokens, guide.practice, level, set),
    [state.tokens, guide.practice, level, set]
  );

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
        const tokens = toTokens(text);
        loaded.set(guide.url, tokens);
        if (!cancelled) setState({ tokens });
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
          set={set}
          onLevel={onLevel}
          onConcept={onConcept}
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
      {html && <article className="guide" dangerouslySetInnerHTML={{ __html: html }} />}
    </main>
  );
}
