"use client";

import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);

    const res = await fetch("/api/secret-santa", {
      method: "POST",
      body: formData,
    });

    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "secret_santa.csv";
    a.click();

    setLoading(false);
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-green-50 p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-2xl font-bold text-center mb-2">
          🎅 Secret Santa Generator
        </h1>

        <p className="text-sm text-gray-500 text-center mb-6">
          Upload employee CSV files and generate Secret Santa assignments
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Current Employees */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Current Employees CSV <span className="text-red-500">*</span>
            </label>
            <input
              type="file"
              name="current"
              accept=".csv"
              required
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm
                         file:mr-3 file:border-0 file:bg-red-100 file:text-red-700
                         hover:file:bg-red-200"
            />
          </div>

          {/* Previous Year */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Previous Year CSV <span className="text-gray-400">(optional)</span>
            </label>
            <input
              type="file"
              name="previous"
              accept=".csv"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm
                         file:mr-3 file:border-0 file:bg-green-100 file:text-green-700
                         hover:file:bg-green-200"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-medium
                       py-2.5 rounded-lg transition disabled:opacity-60"
          >
            {loading ? "Generating..." : "Generate Secret Santa 🎁"}
          </button>
        </form>
      </div>
    </main>
  );
}
