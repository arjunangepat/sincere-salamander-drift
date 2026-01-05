"use client";

import React, { useState } from 'react';

const moods = ['Happy', 'Sad', 'Anxious', 'Excited', 'Calm', 'Frustrated'];

const MoodEntry = ({ onSave }) => {
  const [selectedMood, setSelectedMood] = useState('');
  const [note, setNote] = useState('');

  const handleSave = () => {
    if (selectedMood) {
      onSave({ mood: selectedMood, note });
      setSelectedMood('');
      setNote('');
    } else {
      alert('Please select a mood!');
    }
  };

  return (
    <div className="bg-white shadow-md rounded-lg p-6 mb-4">
      <h2 className="text-xl font-semibold mb-4">How are you feeling today?</h2>
      <div className="grid grid-cols-2 gap-4 mb-4">
        {moods.map((mood) => (
          <button
            key={mood}
            onClick={() => setSelectedMood(mood)}
            className={`py-2 px-4 rounded-md transition-colors 
              ${selectedMood === mood ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
          >
            {mood}
          </button>
        ))}
      </div>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Add a note (optional)..."
        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        rows={3}
      />
      <button
        onClick={handleSave}
        className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
      >
        Save Entry
      </button>
    </div>
  );
};

export default MoodEntry;