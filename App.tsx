import React from 'react';
import ResumeForm from './components/ResumeForm';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md">
        <ResumeForm />
      </div>
    </div>
  );
};

export default App;
