import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api'
import { motion } from 'framer-motion'

export default function PublicView() {
  const { slug } = useParams()
  const [note, setNote] = useState(null)
  const [err, setErr] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchNote = async () => {
      setLoading(true)
      try {
        const res = await api.get(`/s/${slug}`)
        setNote(res.data)
        setErr(null)
      } catch (e) { setErr(e.response?.data?.detail || 'Note not found or link expired') }
      finally { setLoading(false) }
    }
    fetchNote()
  }, [slug])

  if(loading) return <div className="text-center mt-10">Loading...</div>
  if(err) return <div className="text-center text-red-500 mt-10">{err}</div>

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-md"
    >
      <h1 className="text-3xl font-bold mb-4 text-indigo-600">{note.title || 'Untitled'}</h1>
      <div className="text-gray-700 whitespace-pre-wrap">{note.content}</div>
      <p className="text-sm text-gray-400 mt-4">This note is shared publicly</p>
    </motion.div>
  )
}
