import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import Calendar from './components/Calendar';

// There's no router: /calendari shows the personal calendar, every other path the app.
const isCalendar = window.location.pathname.replace(/\/+$/, '') === '/calendari';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {isCalendar ? <Calendar /> : <App />}
  </React.StrictMode>
);
