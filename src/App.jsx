import { useState } from 'react'
import { Link, NavLink, Outlet, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, FileText, LoaderCircle, Moon, Plus, Search, Settings, Sparkles, Sun, Trash2, X } from 'lucide-react'
import { useNotes, useTheme } from './state.jsx'

function Layout() {
  const { notes, createNote } = useNotes()
  const [search, setSearch] = useState('')
  const [loadingQuote, setLoadingQuote] = useState(false)
  const [quoteError, setQuoteError] = useState('')
  const navigate = useNavigate()
  const normalizedSearch = search.trim().toLowerCase()
  // Filtering changes the sidebar only, not the current URL.
  const filteredNotes = notes.filter((note) =>
    `${note.title} ${note.content}`.toLowerCase().includes(normalizedSearch),
  )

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
      <aside className="flex w-full shrink-0 flex-col border-b border-stone-200 bg-[#f7f7f5] dark:border-stone-700 dark:bg-[#272725] md:w-[320px] md:overflow-y-auto md:border-r md:border-b-0">
        <div className="px-6 pt-7 pb-5">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5" aria-label="Notes home">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f4d45b] text-stone-900"><FileText size={19} strokeWidth={2} /></span>
              <span className="font-display text-xl font-bold">Notes<span className="text-[#c9a536]">.</span></span>
            </Link>
            <NavLink to="/settings" title="Settings" aria-label="Settings" className={({ isActive }) => `icon-button ${isActive ? 'bg-stone-200 text-stone-900 dark:bg-stone-700 dark:text-white' : ''}`}><Settings size={19} /></NavLink>
          </div>
          <div className="mt-8 flex items-end justify-between">
            <div><p className="eyebrow">YOUR WORKSPACE</p><h1 className="font-display mt-1 text-[25px] font-bold leading-tight">All notes</h1></div>
            <span className="mb-1 text-xs font-medium text-stone-400 dark:text-stone-500">{notes.length} {notes.length === 1 ? 'note' : 'notes'}</span>
          </div>
          <div className="relative mt-5">
            <Search size={16} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-stone-400" />
            <input aria-label="Search notes" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search your notes" className="h-10 w-full rounded-md border border-stone-200 bg-white pr-9 pl-9 text-sm outline-none placeholder:text-stone-400 focus:border-[#c5a73c] dark:border-stone-600 dark:bg-[#333331] dark:text-stone-100 dark:placeholder:text-stone-400" />
            {search && <button type="button" title="Clear search" aria-label="Clear search" onClick={() => setSearch('')} className="absolute top-1/2 right-3 -translate-y-1/2 text-stone-400 hover:text-stone-700 dark:hover:text-white"><X size={15} /></button>}
          </div>
        </div>
        <div className="flex items-center justify-between px-6 pb-3"><span className="eyebrow">NOTES</span><button type="button" onClick={newNote} title="New note" aria-label="New note" className="icon-button h-8 w-8"><Plus size={19} /></button></div>
        <nav aria-label="Notes" className="min-h-[115px] max-h-[34vh] flex-1 overflow-y-auto px-3 pb-3 md:max-h-none">
          {filteredNotes.length ? filteredNotes.map((note) => (
            <NavLink key={note.id} to={`/notes/${note.id}`} className={({ isActive }) => `note-link ${isActive ? 'note-link-active' : ''}`}>
              <span className="block truncate text-sm font-semibold">{note.title.trim() || 'Untitled note'}</span>
              <span className="mt-1 block truncate text-xs leading-5 text-stone-500 dark:text-stone-400">{note.content.trim() || 'No additional text'}</span>
            </NavLink>
          )) : <p className="px-3 py-5 text-sm leading-6 text-stone-500 dark:text-stone-400">{notes.length === 0 ? 'No notes yet. Create your first note to get started.' : 'No notes match your search.'}</p>}
        </nav>
        <div className="border-t border-stone-200 p-4 dark:border-stone-700">
          <button type="button" onClick={newNote} className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#f3d45f] text-sm font-semibold text-stone-900 transition-colors hover:bg-[#e9c94e]"><Plus size={17} /> New note</button>
          <button type="button" onClick={newQuoteNote} disabled={loadingQuote} className="mt-2 flex h-10 w-full items-center justify-center gap-2 rounded-md border border-stone-200 bg-white text-sm font-medium text-stone-700 transition-colors hover:bg-stone-100 disabled:cursor-wait disabled:opacity-60 dark:border-stone-600 dark:bg-[#333331] dark:text-stone-200 dark:hover:bg-stone-600">
            {loadingQuote ? <LoaderCircle size={16} className="animate-spin" /> : <Sparkles size={16} />}{loadingQuote ? 'Getting a quote...' : 'New note from quote'}
          </button>
          {quoteError && <p role="alert" className="mt-2 text-xs leading-5 text-red-700 dark:text-red-400">{quoteError}</p>}
          <div className="mt-4 flex items-center gap-2 px-1 text-[11px] font-medium text-stone-400"><span className="h-1.5 w-1.5 rounded-full bg-[#81a789]" /> Stored on this device</div>
        </div>
      </aside>
      <main className="flex min-h-[500px] min-w-0 flex-1 flex-col md:min-h-0 md:overflow-y-auto"><Outlet /></main>
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="topbar"><span className="text-sm font-medium text-stone-400">Your workspace</span></div>
      <div className="flex flex-1 items-center justify-center px-6 py-20 text-center"><div className="max-w-sm">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-lg bg-[#fbf3d4] text-[#ab8930] dark:bg-[#4b432c] dark:text-[#e5ca70]"><FileText size={28} strokeWidth={1.5} /></div>
        <p className="eyebrow">A LITTLE SPACE TO THINK</p><h2 className="font-display mt-3 text-2xl font-bold">Make a little room for ideas.</h2>
        <p className="mt-3 text-sm leading-6 text-stone-500 dark:text-stone-400">Select a note or create a new one.</p>
      </div></div>
      <div className="px-8 pb-6 text-center text-xs text-stone-400">A quiet place for everything on your mind.</div>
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
  const edited = new Date(note.updatedAt).toLocaleString(undefined, { month: 'long', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' })

  function removeNote() {
    deleteNote(note.id)
    navigate('/')
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="topbar justify-between"><div className="flex items-center gap-2 text-sm text-stone-400"><span>Notes</span><span className="text-stone-300 dark:text-stone-600">/</span><span className="max-w-40 truncate font-medium text-stone-700 dark:text-stone-200">{note.title.trim() || 'Untitled note'}</span></div><button type="button" onClick={removeNote} title="Delete note" aria-label="Delete note" className="icon-button hover:text-red-600 dark:hover:text-red-400"><Trash2 size={18} /></button></div>
      <div className="mx-auto flex w-full max-w-[800px] flex-1 flex-col px-7 pt-12 pb-8 sm:px-12 md:pt-16">
        <p className="eyebrow">YOUR NOTE</p>
        <input aria-label="Note title" placeholder="Untitled note" value={note.title} onChange={(event) => updateNote(note.id, { title: event.target.value })} className="font-display mt-4 w-full border-0 bg-transparent text-3xl font-bold leading-tight outline-none placeholder:text-stone-300 dark:placeholder:text-stone-600 sm:text-4xl" />
        <p className="mt-4 text-xs text-stone-400 dark:text-stone-500">Last edited {edited}</p>
        <div className="mt-8 border-t border-stone-100 dark:border-stone-700" />
        <textarea aria-label="Note content" placeholder="Start writing..." value={note.content} onChange={(event) => updateNote(note.id, { content: event.target.value })} className="mt-7 min-h-[300px] w-full flex-1 resize-none border-0 bg-transparent text-[15px] leading-7 text-stone-700 outline-none placeholder:text-stone-300 dark:text-stone-200 dark:placeholder:text-stone-600" />
        <p className="pt-6 text-xs text-stone-400">{note.content.length} characters</p>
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

  return <div className="flex flex-1 flex-col"><div className="topbar"><span className="text-sm font-medium text-stone-700 dark:text-stone-200">Settings</span></div><div className="mx-auto w-full max-w-[800px] px-7 pt-12 pb-12 sm:px-12 md:pt-16">
    <p className="eyebrow">YOUR WORKSPACE</p><h2 className="font-display mt-3 text-3xl font-bold">Settings</h2><p className="mt-3 text-sm text-stone-500 dark:text-stone-400">Make this space feel like yours.</p>
    <section className="mt-10 border-t border-stone-200 py-7 dark:border-stone-700"><h3 className="font-display text-lg font-bold">Appearance</h3><p className="mt-1 text-sm text-stone-500 dark:text-stone-400">Choose your preferred theme.</p>
      <div className="mt-5 inline-flex rounded-md border border-stone-200 bg-stone-100 p-1 dark:border-stone-600 dark:bg-[#30302e]" role="group" aria-label="Theme">{['light', 'dark'].map((option) => <button key={option} type="button" aria-pressed={theme === option} onClick={() => setTheme(option)} className={`flex items-center gap-2 rounded px-4 py-2 text-sm font-medium capitalize ${theme === option ? 'bg-white text-stone-900 shadow-sm dark:bg-stone-600 dark:text-white' : 'text-stone-500 dark:text-stone-400'}`}>{option === 'light' ? <Sun size={16} /> : <Moon size={16} />}{option}</button>)}</div>
    </section>
    <section className="border-t border-stone-200 py-7 dark:border-stone-700"><h3 className="font-display text-lg font-bold">Your notes</h3><p className="mt-1 text-sm leading-6 text-stone-500 dark:text-stone-400">Permanently remove all notes stored on this device.</p><button type="button" onClick={clearNotes} disabled={!notes.length} className="mt-5 inline-flex items-center gap-2 rounded-md border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950"><Trash2 size={16} /> Delete all notes</button></section>
  </div></div>
}

function MessagePage({ title, message }) {
  return <div className="flex flex-1 flex-col"><div className="topbar"><span className="text-sm font-medium text-stone-400">Your workspace</span></div><div className="flex flex-1 items-center justify-center px-6 py-20 text-center"><div><p className="eyebrow">NOTHING HERE</p><h2 className="font-display mt-3 text-2xl font-bold">{title}</h2><p className="mt-3 text-sm text-stone-500 dark:text-stone-400">{message}</p><Link to="/" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#9a7920] hover:underline dark:text-[#e5ca70]"><ArrowLeft size={16} /> Back to notes</Link></div></div></div>
}

export default function App() {
  return <Routes><Route path="/" element={<Layout />}><Route index element={<EmptyState />} /><Route path="notes/:noteId" element={<NoteEditor />} /><Route path="settings" element={<SettingsPage />} /><Route path="*" element={<MessagePage title="Page not found" message="The page you are looking for does not exist." />} /></Route></Routes>
}