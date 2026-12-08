import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';
import App from './App.jsx';

const rootEl = document.getElementById('root');
const initialRoute = rootEl?.getAttribute('data-route') || window.location.pathname;

createRoot(rootEl).render(
  <StrictMode>
    <App initialRoute={initialRoute} />
  </StrictMode>
);
