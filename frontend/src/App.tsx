import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Pitch from './components/Pitch';
import type { Snapshot } from './lib/schema';
import { toSnapshot } from './lib/csv';

const API_BASE_URL = '/api';

function App() {
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showVelocity, setShowVelocity] = useState(false);

  const handleGenerate = async (prompt: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate visualization');
      }

      const data = await response.json();
      const newSnapshot = toSnapshot(data.csv);
      setSnapshot(newSnapshot);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      console.error('Generation error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileLoad = (csv: string) => {
    try {
      setError(null);
      const newSnapshot = toSnapshot(csv);
      setSnapshot(newSnapshot);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse CSV file');
      console.error('CSV parse error:', err);
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <div className="w-full md:w-96 flex-shrink-0">
        <Sidebar
          onGenerate={handleGenerate}
          onFileLoad={handleFileLoad}
          isLoading={isLoading}
          error={error}
        />
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="p-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Pitch Visualization
          </h2>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showVelocity}
              onChange={(e) => setShowVelocity(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500 focus:ring-2"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">Show velocity</span>
          </label>
        </div>

        <div className="flex-1 overflow-auto">
          {snapshot ? (
            <Pitch snapshot={snapshot} showVelocity={showVelocity} />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400">
              <div className="text-center">
                <svg
                  className="mx-auto h-12 w-12 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <p className="mt-2 text-sm">Generate or upload a match situation to visualize</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
