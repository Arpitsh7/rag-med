import QueryForm from "./components/QueryForm"; import Results from "./components/Results"; import { useState } from "react";

export default function Home() {
  const [answer, setAnswer] = useState<string | undefined>(undefined);
  const [sources, setSources] = useState<string[] | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (query: string) => {
    setLoading(true);
    setError(null);
    setAnswer(undefined);
    setSources(undefined);
    try {
      const response = await fetch("/api/query", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });
      if (!response.ok) {
        throw new Error("API request failed");
      }
      const data = await response.json();
      setAnswer(data.answer);
      setSources(data.sources || []);
    } catch (err) {
      setError("Failed to get answer from medical database");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
          Medical RAG Assistant
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Ask medical questions and get evidence-based answers
        </p>
        <QueryForm onSubmit={handleSubmit} />
        <Results answer={answer} sources={sources} loading={loading} error={error} />
      </div>
    </div>
  );
}