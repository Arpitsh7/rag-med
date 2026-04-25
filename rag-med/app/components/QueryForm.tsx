import { useState } from 'react';

export default function QueryForm({ onSubmit }: { onSubmit: (query: string) => Promise<void> }) {
  const [query, setQuery] = useState<string>('\);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await onSubmit(query);
    } catch (err) {
      setError('Failed to submit query');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-4">
      <div>
        <label htmlFor="query" className="block text-sm font-medium text-gray-700">
          Enter your medical question
        </label>
        <textarea
          id="query"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          rows={4}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          placeholder="e.g., What are the symptoms of diabetes?"
          disabled={loading}
        />
      </div>
      {error && (
        <div className="rounded-md bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}
      <div className="flex items-center justify-between">
        <button
          type="submit"
          disabled={loading || !query.trim()}
          className={`w-full flex items-center justify-center px-4 py-2 text-sm font-medium transition-colors
            ${loading || !query.trim() ? 'bg-gray-300 text-gray-500 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>
    </form>
  );
}