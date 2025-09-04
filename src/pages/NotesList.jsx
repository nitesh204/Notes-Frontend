import React, { useEffect, useState } from 'react';
import api from '../api';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NotesList() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const nav = useNavigate();

  useEffect(() => {
    fetchNotes();
  }, []);

  async function fetchNotes() {
    try {
      const res = await api.get('/notes');
      setNotes(res.data);
    } catch (e) {
      if (e.response?.status === 401) nav('/login');
    }
  }

  async function create() {
    if (!title && !content) return alert('Please enter a title or content');
    try {
      await api.post('/notes', { title, content });
      setTitle('');
      setContent('');
      fetchNotes();
    } catch (e) {
      console.error(e);
      alert('Error creating note');
    }
  }

  async function del(id) {
    if (!confirm('Delete this note?')) return;
    try {
      await api.delete(`/notes/${id}`);
      fetchNotes();
    } catch (e) {
      console.error(e);
      alert('Error deleting note');
    }
  }

  async function share(id) {
    try {
      const res = await api.post(`/notes/${id}/share`, {
        expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
      });
      window.open(res.data.url, '_blank');
    } catch (e) {
      console.error(e);
      alert('Error sharing note');
    }
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6 text-indigo-600 text-center">Your Notes</h2>

      {/* Create Note Form */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-6 rounded-3xl shadow-md mb-8 flex flex-col space-y-4"
      >
        <input
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 text-lg font-semibold"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 h-36 resize-none"
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <div className="flex justify-end">
          <button
            onClick={create}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Create Note
          </button>
        </div>
        <p className="text-sm text-gray-500 italic">
          Click on the note title to edit an existing note
        </p>
      </motion.div>

      {/* Notes List */}
      <div className="grid gap-6 md:grid-cols-2">
        {notes.map((n) => (
          <motion.div
            key={n.id}
            whileHover={{ scale: 1.02 }}
            className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition flex flex-col justify-between"
          >
            <div>
              <Link
                to={`/notes/${n.id}`}
                className="text-xl font-semibold text-gray-800 hover:text-indigo-600 truncate"
              >
                {n.title || 'Untitled'}
              </Link>
              <p className="text-gray-600 mt-2 line-clamp-4">
                {n.content || 'No content'}
              </p>
            </div>
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => share(n.id)}
                className="text-sm bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition"
              >
                Share
              </button>
              <button
                onClick={() => del(n.id)}
                className="text-sm bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
