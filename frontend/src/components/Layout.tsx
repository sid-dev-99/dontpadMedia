import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Layout = () => {
  const navigate = useNavigate();
  const [padName, setPadName] = useState('');

  const createPad = () => {
    let finalPadName = padName.trim();

    if (!finalPadName) {
      finalPadName = 'create-name-link';
    }

    finalPadName = finalPadName.replace(/[^a-zA-Z0-9-_]/g, '-').toLowerCase();

    navigate(`/${finalPadName}`);
  };

  const handleKeyUp = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      createPad();
    }
  };

  return (
    <div className="bg-gray-50 flex items-center justify-center min-h-screen p-4 font-inter">
      <div className="max-w-xl w-full bg-white shadow-xl rounded-xl p-8 space-y-8 border border-gray-200">
        <header className="text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            SnapPad
          </h1>
          <p className="text-lg text-gray-500">
            Your instant, collaborative, no-fuss online scratchpad.
          </p>
        </header>

        <main className="text-center">
          <p className="text-gray-700 leading-relaxed mb-6">
            Need a quick place to jot down notes, share code snippets, or
            transfer data in real-time without the hassle of accounts or complex
            setups? SnapPad is designed for simplicity and speed, perfect for
            media sharing, or quick data exchanges.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Just type your custom URL, hit enter, and start using. Your content
            is saved automatically and accessible to anyone with the link.
          </p>
        </main>

        <section className="text-center pt-4">
          <div className="mb-4">
            <input
              id="padNameInput"
              type="text"
              placeholder="Enter a pad name (e.g., my-notes-123)"
              className="w-full max-w-sm px-5 py-3 border border-gray-300 rounded-lg text-gray-800 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out shadow-sm"
              value={padName}
              onChange={(e) => setPadName(e.target.value)}
              onKeyUp={handleKeyUp}
            />
          </div>
          <button
            onClick={createPad}
            className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-300 ease-in-out transform hover:scale-105"
          >
            Create Your Pad
          </button>
        </section>

        <footer className="text-center text-sm text-gray-500 pt-8">
          <p>&copy; 2025 SnapPad. All rights reserved.</p>
          <p>Built with simplicity in mind.</p>
        </footer>
      </div>
    </div>
  );
};

export default Layout;