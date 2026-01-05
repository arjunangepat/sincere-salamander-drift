"use client";

import React, { useState } from 'react';
import MoodEntry from '../components/MoodEntry';

export default function Home() {
  const [moodEntries, setMoodEntries] = useState([]);

  const handleSaveEntry = (entry) => {
    setMoodEntries([entry, ...moodEntries]);
    // In a real app, you'd save this to a database or local storage.
    console.log('Saved entry:', entry);
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Mood Journal & Tracker</h1>
      <MoodEntry onSave={handleSaveEntry} />

      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4">Your Entries</h2>
        {moodEntries.length === 0 ? (
          <p>No entries yet. Log your first mood above!</p>
        ) : (
          <div className="space-y-4">
            {moodEntries.map((entry, index) => (
              <div key={index} className="p-4 border rounded-lg shadow-sm">
                <p><span className="font-medium">Mood:</span> {entry.mood}</p>
                {entry.note && <p><span className="font-medium">Note:</span> {entry.note}</p>}
                <p className="text-sm text-gray-500">
                  {new Date(entry.timestamp).toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}