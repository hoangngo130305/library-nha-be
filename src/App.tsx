import React from 'react';
import { ToastProvider } from './contexts/ToastContext';
import { AppRouter } from './router';

const App: React.FC = () => (
  <ToastProvider>
    <AppRouter />
  </ToastProvider>
);

export default App;
