import { useState, useEffect } from 'react';
import LogicProPage from './pages/LogicProPage';
import ShopPage from './pages/ShopPage';

function normalizeRoute(path) {
  if (!path) return '/logic-pro/';
  if (path.includes('/in/logic-pro')) return '/in/logic-pro/';
  if (path.includes('/us/shop/goto/buy_mac')) return '/us/shop/goto/buy_mac';
  if (path.includes('/us/shop/goto/buy_ipad')) return '/us/shop/goto/buy_ipad';
  if (path.includes('/us/shop/goto/store')) return '/us/shop/goto/store';
  return '/logic-pro/';
}

export default function App({ initialRoute }) {
  const [route, setRoute] = useState(() =>
    normalizeRoute(initialRoute || window.location.pathname)
  );

  useEffect(() => {
    const isLight = route.startsWith('/us/shop/');
    document.body.className = isLight ? 'theme-light' : 'theme-dark';

    const titles = {
      '/logic-pro/': 'Logic Pro - Apple',
      '/in/logic-pro/': 'Logic Pro - Apple (IN)',
      '/us/shop/goto/store': 'Apple Store Online - Apple',
      '/us/shop/goto/buy_mac': 'Buy Mac - Apple',
      '/us/shop/goto/buy_ipad': 'Buy iPad - Apple',
    };
    document.title = titles[route] || 'Logic Pro - Apple';
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (targetPath) => {
    const next = normalizeRoute(targetPath);
    if (next !== route) {
      window.history.pushState({}, '', next);
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  if (route === '/us/shop/goto/store') {
    return <ShopPage pageKey="store" onNavigate={handleNavigate} />;
  }
  if (route === '/us/shop/goto/buy_mac') {
    return <ShopPage pageKey="buy_mac" onNavigate={handleNavigate} />;
  }
  if (route === '/us/shop/goto/buy_ipad') {
    return <ShopPage pageKey="buy_ipad" onNavigate={handleNavigate} />;
  }
  if (route === '/in/logic-pro/') {
    return <LogicProPage isIndia={true} onNavigate={handleNavigate} />;
  }

  return <LogicProPage isIndia={false} onNavigate={handleNavigate} />;
}
