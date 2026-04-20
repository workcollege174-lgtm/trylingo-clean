'use client';

import { useState, useEffect } from 'react';

interface Language {
  id: number;
  name: string;
  code: string;
  description?: string;
  level?: string;
}

export default function Home() {
  const [languages, setLanguages] = useState<Language[]>([]);
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLanguages = async () => {
      try {
        const response = await fetch('/api/languages');
        if (!response.ok) {
          throw new Error('Failed to fetch languages');
        }
        const data = await response.json();
        setLanguages(data.languages || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchLanguages();
  }, []);

  return (
    <main className="min-h-screen bg-linear-to-br from-purple-600 to-blue-600 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">🚀 TryLingo</h1>
          <p className="text-xl text-purple-100">Master a new language, one lesson at a time</p>
        </div>

        {/* Status */}
        <div className="mb-8 p-4 bg-white bg-opacity-10 rounded-lg backdrop-blur">
          <p className="text-white text-sm">
            {loading ? '⏳ Loading languages...' : `✅ ${languages.length} languages available`}
            {error && ` ❌ ${error}`}
          </p>
        </div>

        {/* Languages Grid */}
        {!loading && !error && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-6">Select a Language</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {languages.length > 0 ? (
                languages.map((lang) => (
                  <button
                    key={lang.id}
                    onClick={() => setSelectedLanguage(lang)}
                    className="p-6 bg-white bg-opacity-20 hover:bg-opacity-30 text-white rounded-lg backdrop-blur transition-all duration-200 transform hover:scale-105"
                  >
                    <h3 className="text-xl font-bold mb-2">{lang.name}</h3>
                    <p className="text-sm text-purple-100">{lang.description || 'No description'}</p>
                    <div className="mt-4 text-xs text-purple-200">
                      Level: {lang.level || 'Beginner'}
                    </div>
                  </button>
                ))
              ) : (
                <div className="col-span-full text-center p-8 bg-white bg-opacity-10 rounded-lg backdrop-blur">
                  <p className="text-white text-lg">
                    No languages available yet. Set up your first language using the API!
                  </p>
                  <p className="text-purple-100 text-sm mt-4">
                    POST to /api/languages to add a language
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Selected Language Details */}
        {selectedLanguage && (
          <div className="p-8 bg-white bg-opacity-20 rounded-lg backdrop-blur border border-white border-opacity-30">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-white">{selectedLanguage.name}</h2>
              <button
                onClick={() => setSelectedLanguage(null)}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
            <p className="text-purple-100 mb-4">{selectedLanguage.description}</p>
            <p className="text-purple-100">
              Language Code: <span className="font-mono font-bold">{selectedLanguage.code}</span>
            </p>
            <button
              onClick={() => alert(`Starting ${selectedLanguage.name} lessons... (Coming soon!)`)}
              className="mt-6 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg transition-colors"
            >
              Start Learning
            </button>
          </div>
        )}

        {/* API Documentation */}
        <div className="mt-12 p-8 bg-white bg-opacity-10 rounded-lg backdrop-blur border border-white border-opacity-30">
          <h3 className="text-xl font-bold text-white mb-4">📚 API Endpoints</h3>
          <div className="space-y-3 text-sm text-purple-100 font-mono">
            <div>GET /api/health - Database health check</div>
            <div>GET /api/languages - List all languages</div>
            <div>POST /api/languages - Create a new language</div>
            <div>GET /api/lessons?languageId=1 - Get lessons for a language</div>
            <div>POST /api/lessons - Create a new lesson</div>
          </div>
        </div>
      </div>
    </main>
  );
}
