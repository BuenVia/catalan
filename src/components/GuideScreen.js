import { useEffect, useState } from 'react';
import { marked } from 'marked';
import t from '../strings';

// Guides already downloaded, by URL, so going back and forth doesn't fetch them again.
const loaded = new Map();

// The guides write arrows as LaTeX ("$\rightarrow$"), which Markdown doesn't render.
const toHtml = (markdown) => marked.parse(markdown.replaceAll('$\\rightarrow$', '→'));

// One grammar guide, downloaded when opened and rendered from its Markdown. The guides are the
// app's own files, so their HTML is trusted.
export default function GuideScreen({ guide, onBack }) {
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
