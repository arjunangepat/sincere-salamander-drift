"use client";

import React, { useState } from 'react';
import MoodEntry from './components/MoodEntry';

function App() {
  const [moodEntries, setMoodEntries] = useState([]);

  const handleSaveMood = (entry) => {
    setMoodEntries([...moodEntries, { ...entry, timestamp: new Date() }]);
    alert('Mood saved successfully!');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Mood Journal & Tracker</h1>
      <div className="max-w-2xl mx-auto">
        <MoodEntry onSave={handleSaveMood} />

        {/* Mood History will go here */}
        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Your Mood History</h2>
          {moodEntries.length === 0 ? (
            <p className="text-gray-500">No mood entries yet. Log your first mood above!</p>
          ) : (
            <ul className="space-y-4">
              {moodEntries.map((entry, index) => (
                <li key={index} className="border-b pb-4 last:border-b-0 last:pb-0">
                  <p className="text-lg font-medium capitalize">{entry.mood}</p>
                  {entry.note && <p className="text-gray-600 mt-1">{entry.note}</p>}
                  <p className="text-xs text-gray-500 mt-2">
                    {new Date(entry.timestamp).toLocaleString()}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;