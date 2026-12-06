import t from '../strings';

// Shown at the bottom of every page.
export default function Footer() {
  return (
    <footer className="app-footer">
      {t.poweredBy}{' '}
      <a href="https://mjclifford.com" target="_blank" rel="noopener noreferrer">MJClifford.com</a>
    </footer>
  );
}
