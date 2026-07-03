import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './demo.css';
import { ScrollTimelineProvider } from 'scroll-timeline-react';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ScrollTimelineProvider>
      <App />
    </ScrollTimelineProvider>
  </React.StrictMode>
);
