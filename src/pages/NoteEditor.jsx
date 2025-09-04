import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

export default function NoteEditor() {
  const { id } = useParams();
  const navigate = useNavigate(); // for redirect
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (id) fetchNote();
  }, [id]);

  async function fetchNote() {
    try {
      const res = await api.get(`/notes/${id}`);
      setNote(res.data);
      setLoading(false);
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  }

  async function save() {
    try {
      setSaving(true);
      const res = await api.patch(`/notes/${id}`, {
        title: note.title,
        content: note.content,
        tags: note.tags,
        version: note.version,
      });
      setNote(res.data);
      alert('Saved successfully!');
      navigate('/'); // Redirect to Notes List
    } catch (e) {
      if (e.response?.status === 412)
        alert('Version conflict — refresh to get latest');
      else console.error(e);
    } finally {
      setSaving(false);
    }
  }

  if (loading)
    return <div className="text-center text-gray-500 mt-10">Loading note...</div>;

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-3xl shadow-lg flex flex-col space-y-4">
      <input
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 text-xl font-semibold"
        placeholder="Title"
        value={note.title}
        onChange={(e) => setNote({ ...note, title: e.target.value })}
      />

      <textarea
        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 h-64 resize-none"
        placeholder="Write your note here..."
        value={note.content}
        onChange={(e) => setNote({ ...note, content: e.target.value })}
      />

      {note.tags && note.tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {note.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex justify-end">
        <button
          onClick={save}
          disabled={saving}
          className={`px-6 py-2 rounded-lg font-semibold text-white transition ${
            saving ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
          }`}
        >
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>
    </div>
  );
}
