import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useBackToTop } from '../../hooks/useBackToTop';

export const BackToTop: React.FC = () => {
  const { visible, scrollToTop } = useBackToTop();

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Về đầu trang"
      className="fixed bottom-6 left-6 z-40 w-10 h-10 rounded-full bg-primary-800 text-white shadow-lg
                 flex items-center justify-center hover:bg-primary-900 active:scale-95
                 transition-all duration-200 animate-fade-in"
    >
      <ArrowUp size={18} />
    </button>
  );
};
