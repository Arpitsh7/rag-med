import { useState } from 'react';

export default function Results({ answer, sources, loading, error }: {
  answer?: string;
  sources?: string[];
  loading: boolean;
  error?: string;
}) {
  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Searching for medical information...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
        <p className="text-red-700">{error}</p>
      </div>
    );
  }

  if (!answer) {
    return null;
  }

  return (
    <>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Answer</h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{answer}</p>
      </div>

      {sources && sources.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Sources</h2>
          <ul className="space-y-2">
            {sources.map((source, index) => (
              <li key={index} className="flex items-start">
                <span className="flex-shrink-0 text-indigo-600">📄</span>
                <span className="ml-3 text-gray-700 dark:text-gray-300">{source}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}