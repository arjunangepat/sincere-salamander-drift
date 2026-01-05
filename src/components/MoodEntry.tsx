"use client";

import React, { useState } from 'react';

const MoodEntry = ({ onSave }) => {
  const [mood, setMood] = useState('');
  const [note, setNote] = useState('');

  const handleSave = () => {
    if (mood) {
      onSave({ mood, note, timestamp: new Date().toISOString() });
      setMood('');
      setNote('');
    } else {
      alert('Please select a mood.');
    }
  };

  return (
    <div className="p-4 border rounded-lg shadow-sm mb-4">
      <h2 className="text-lg font-semibold mb-2">How are you feeling today?</h2>
      <div className="flex items-center space-x-4 mb-4">
        {['Happy', 'Sad', 'Anxious', 'Calm', 'Excited', 'Tired'].map((m) => (
          <button
            key={m}
            className={`px-3 py-1 rounded-md border ${mood === m ? 'bg-blue-500 text-white' : 'bg-gray-100'}`}
            onClick={() => setMood(m)}
          >
            {m}
          </button>
        ))}
      </div>
      <textarea
        className="w-full p-2 border rounded-md mb-2"
        placeholder="Add a note (optional)..."
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />
      <button
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
        onClick={handleSave}
      >
        Save Entry
      </button>
    </div>
  );
};

export default MoodEntry;