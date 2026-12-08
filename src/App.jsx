import { useState } from 'react'
import { Link, NavLink, Outlet, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, LoaderCircle, Moon, Plus, Settings, Sparkles, Sun, Trash2 } from 'lucide-react'
import { useNotes, useTheme } from './state.jsx'

function Layout() {
  const { createNote } = useNotes()
  const [loadingQuote, setLoadingQuote] = useState(false)
  const [quoteError, setQuoteError] = useState('')
  const navigate = useNavigate()

  function newNote() {
    navigate(`/notes/${createNote()}`)
  }

  async function newQuoteNote() {
    setLoadingQuote(true)
    setQuoteError('')
    try {
      const response = await fetch('https://dummyjson.com/quotes/random')
      if (!response.ok) throw new Error('Quote request failed')
      const quote = await response.json()
      if (typeof quote.author !== 'string' || typeof quote.quote !== 'string') throw new Error('Invalid quote')
      navigate(`/notes/${createNote(quote.author, quote.quote)}`)
    } catch {
      setQuoteError('Could not fetch a quote. Please try again.')
    } finally {
      setLoadingQuote(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-stone-800 dark:bg-[#1d1d1c] dark:text-stone-100 md:h-screen md:flex-row md:overflow-hidden">
      <aside className="flex w-full shrink-0 flex-col border-b border-stone-200 bg-stone-100 dark:border-stone-700 dark:bg-stone-800 md:w-72 md:overflow-y-auto md:border-r md:border-b-0">
        <div className="p-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-xl font-semibold">Notes</Link>
            <NavLink to="/settings" title="Settings" aria-label="Settings" className="icon-button"><Settings size={19} /></NavLink>
          </div>
          <div className="mt-4 flex gap-2">
            <button type="button" onClick={newNote} className="flex flex-1 items-center justify-center gap-2 rounded-md bg-amber-300 px-3 py-2 text-sm font-medium text-stone-900 hover:bg-amber-400"><Plus size={16} /> New note</button>
            <button type="button" onClick={newQuoteNote} disabled={loadingQuote} title="New note from quote" aria-label="New note from quote" className="icon-button border border-stone-300 bg-white disabled:opacity-50 dark:border-stone-600 dark:bg-stone-700">
              {loadingQuote ? <LoaderCircle size={16} className="animate-spin" /> : <Sparkles size={16} />}
            </button>
          </div>
          {loadingQuote && <p role="status" className="mt-2 text-xs text-stone-500 dark:text-stone-400">Getting a quote...</p>}
          {quoteError && <p role="alert" className="mt-2 text-xs text-red-700 dark:text-red-400">{quoteError}</p>}
        </div>
        <NoteList />
      </aside>
      <main className="flex min-h-[500px] min-w-0 flex-1 flex-col md:min-h-0 md:overflow-y-auto"><Outlet /></main>
    </div>
  )
}

function NoteList() {
  const { notes } = useNotes()
  const [search, setSearch] = useState('')
  // Filtering changes the sidebar only, not the current URL.
  const filteredNotes = notes.filter((note) =>
    `${note.title} ${note.content}`.toLowerCase().includes(search.trim().toLowerCase()),
  )

  return (
    <div className="flex min-h-0 flex-1 flex-col px-4 pb-4">
      <input aria-label="Search notes" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search notes" className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm dark:border-stone-600 dark:bg-stone-700" />
      <nav aria-label="Notes" className="mt-2 min-h-[100px] max-h-[34vh] overflow-y-auto md:max-h-none">
        {filteredNotes.length ? filteredNotes.map((note) => (
          <NavLink key={note.id} to={`/notes/${note.id}`} className={({ isActive }) => `note-link ${isActive ? 'note-link-active' : ''}`}>
            <span className="block truncate text-sm font-semibold">{note.title.trim() || 'Untitled note'}</span>
            <span className="mt-1 block truncate text-xs text-stone-500 dark:text-stone-400">{note.content.trim() || 'No additional text'}</span>
          </NavLink>
        )) : <p className="px-3 py-5 text-sm text-stone-500 dark:text-stone-400">{notes.length === 0 ? 'No notes yet.' : 'No notes match your search.'}</p>}
      </nav>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-1 items-center justify-center p-8 text-center text-stone-500 dark:text-stone-400">
      Select a note or create a new one.
    </div>
  )
}

function NoteEditor() {
  const { noteId } = useParams()
  const { notes, updateNote, deleteNote } = useNotes()
  const navigate = useNavigate()
  // The URL decides which note is open, including after a refresh.
  const note = notes.find((item) => item.id === noteId)

  if (!note) return <MessagePage title="Note not found" message="This note may have been deleted or the link may be incorrect." />
  function removeNote() {
    deleteNote(note.id)
    navigate('/')
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="topbar justify-end">
        <button type="button" onClick={removeNote} title="Delete note" aria-label="Delete note" className="icon-button hover:text-red-600 dark:hover:text-red-400"><Trash2 size={18} /></button>
      </div>
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col p-6 sm:p-10">
        <input aria-label="Note title" placeholder="Untitled note" value={note.title} onChange={(event) => updateNote(note.id, { title: event.target.value })} className="w-full bg-transparent text-2xl font-semibold outline-none placeholder:text-stone-400" />
        <textarea aria-label="Note content" placeholder="Start writing..." value={note.content} onChange={(event) => updateNote(note.id, { content: event.target.value })} className="mt-6 min-h-[300px] w-full flex-1 resize-none bg-transparent leading-7 outline-none placeholder:text-stone-400" />
      </div>
    </div>
  )
}

function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const { notes, deleteAllNotes } = useNotes()
  function clearNotes() {
    if (window.confirm('Delete all notes? This cannot be undone.')) deleteAllNotes()
  }

  return (
    <div className="mx-auto w-full max-w-3xl p-6 sm:p-10">
      <h2 className="text-2xl font-semibold">Settings</h2>
      <section className="mt-8 border-t border-stone-200 py-6 dark:border-stone-700">
        <h3 className="font-semibold">Theme</h3>
        <div className="mt-3 inline-flex rounded-md border border-stone-300 p-1 dark:border-stone-600" role="group" aria-label="Theme">
          {['light', 'dark'].map((option) => (
            <button key={option} type="button" aria-pressed={theme === option} onClick={() => setTheme(option)} className={`flex items-center gap-2 rounded px-4 py-2 text-sm capitalize ${theme === option ? 'bg-amber-300 text-stone-900' : 'text-stone-500 dark:text-stone-400'}`}>
              {option === 'light' ? <Sun size={16} /> : <Moon size={16} />} {option}
            </button>
          ))}
        </div>
      </section>
      <section className="border-t border-stone-200 py-6 dark:border-stone-700">
        <h3 className="font-semibold">Notes</h3>
        <button type="button" onClick={clearNotes} disabled={!notes.length} className="mt-3 inline-flex items-center gap-2 rounded-md border border-red-300 px-4 py-2 text-sm text-red-700 hover:bg-red-50 disabled:opacity-40 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950"><Trash2 size={16} /> Delete all notes</button>
      </section>
    </div>
  )
}

function MessagePage({ title, message }) {
  return (
    <div className="flex flex-1 items-center justify-center p-8 text-center">
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">{message}</p>
        <Link to="/" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-amber-700 hover:underline dark:text-amber-300"><ArrowLeft size={16} /> Back to notes</Link>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<EmptyState />} />
        <Route path="notes/:noteId" element={<NoteEditor />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<MessagePage title="Page not found" message="The page you are looking for does not exist." />} />
      </Route>
    </Routes>
  )
}