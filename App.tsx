import React from 'react';
import { BingoGame } from './components/BingoGame';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="w-full bg-white border-b border-slate-100 px-4 py-4 sm:py-6 text-center shadow-sm z-10 sticky top-0">
        <h1 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
          6x6 Bingo 派對
        </h1>
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full px-2 py-6 sm:px-4 sm:py-8">
        <BingoGame />
      </main>

      {/* Footer */}
      <footer className="w-full py-6 text-center text-slate-400 text-xs">
        <p>&copy; {new Date().getFullYear()} Bingo Game. Created with React & Tailwind.</p>
      </footer>
    </div>
  );
};

export default App;