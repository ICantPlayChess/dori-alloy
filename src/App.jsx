import { useState, useEffect } from 'react';
import DouriPage from './pages/DouriPage';
import AlloyPage from './pages/AlloyPage';
import DocsSection from './components/DocsSection';
import { withBase } from './utils/paths';

function normalizeRoute(path) {
  if (path && path.includes('/docs')) return '/docs/';
  if (path && path.includes('/alloy')) return '/alloy/';
  return '/';
}

export default function App({ initialRoute }) {
  const [route, setRoute] = useState(() =>
    normalizeRoute(initialRoute || window.location.pathname)
  );
  const [initialDocId, setInitialDocId] = useState(null);

  useEffect(() => {
    if (route === '/docs/') {
      document.body.className = 'theme-docs';
      document.title = 'Dōri & Alloy Install Guide — Documentation';
    } else if (route === '/alloy/') {
      document.body.className = 'theme-dark';
      document.documentElement.dataset.brand = 'alloy';
      document.title = 'Alloy — Painting, NPR & Finishing in Blender';
    } else {
      document.body.className = 'theme-dark';
      document.documentElement.dataset.brand = 'douri';
      document.title = 'Dōri — Faster than sound. Pure-Rust DAW';
    }
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (targetPath, options = {}) => {
    const next = normalizeRoute(targetPath);
    const opts = typeof options === 'string' ? { docId: options } : options;
    if (opts.docId) {
      setInitialDocId(opts.docId);
    } else if (next === '/docs/') {
      setInitialDocId(route === '/alloy/' ? 'alloy-install' : 'douri-guide-home');
    }
    if (next !== route) {
      window.history.pushState({}, '', withBase(next));
      setRoute(next);
      if (opts.hash) {
        requestAnimationFrame(() => {
          setTimeout(() => {
            const el = document.querySelector(opts.hash);
            el?.scrollIntoView({ behavior: 'smooth' });
          }, 40);
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
    } else if (opts.hash) {
      const el = document.querySelector(opts.hash);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (route === '/docs/') {
    return <DocsSection onNavigate={handleNavigate} initialDocId={initialDocId} />;
  }
  if (route === '/alloy/') {
    return <AlloyPage onNavigate={handleNavigate} />;
  }

  return <DouriPage onNavigate={handleNavigate} />;
}
