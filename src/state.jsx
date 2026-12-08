import { createContext, useContext, useEffect, useState } from 'react'

const NotesContext = createContext(null)
const ThemeContext = createContext(null)

function readStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key)
    return stored === null ? fallback : JSON.parse(stored)
  } catch {
    return fallback
  }
}

export function NotesProvider({ children }) {
  // Load the saved array once, then save it whenever notes change.
  const [notes, setNotes] = useState(() => {
    const saved = readStorage('notes', [])
    return Array.isArray(saved) ? saved : []
  })

  useEffect(() => {
    try {
      localStorage.setItem('notes', JSON.stringify(notes))
    } catch (error) {
      console.error('Unable to save notes locally:', error)
    }
  }, [notes])

  function createNote(title = '', content = '') {
    const note = { id: crypto.randomUUID(), title, content, updatedAt: Date.now() }
    setNotes((current) => [note, ...current])
    return note.id
  }

  function updateNote(id, changes) {
    // Keep the ID stable and record when a note is edited.
    setNotes((current) => current.map((note) =>
      note.id === id ? { ...note, ...changes, id, updatedAt: Date.now() } : note,
    ))
  }

  function deleteNote(id) {
    setNotes((current) => current.filter((note) => note.id !== id))
  }

  function deleteAllNotes() {
    setNotes([])
  }

  return (
    <NotesContext.Provider value={{ notes, createNote, updateNote, deleteNote, deleteAllNotes }}>
      {children}
    </NotesContext.Provider>
  )
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => readStorage('theme', 'light') === 'dark' ? 'dark' : 'light')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem('theme', JSON.stringify(theme))
    } catch (error) {
      console.error('Unable to save theme locally:', error)
    }
  }, [theme])

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>
}

export function useNotes() {
  return useContext(NotesContext)
}

export function useTheme() {
  return useContext(ThemeContext)
}