import { useState, useEffect } from 'react'
import BookForm from './components/BookForm'
import BookList from './components/BookList'
import SearchBar from './components/SearchBar'
import Auth from './components/Auth'
import * as api from './services/api'

function App() {
  const [user, setUser] = useState(null)
  const [books, setBooks] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [bookToEdit, setBookToEdit] = useState(null)

  useEffect(() => {
    const savedUser = localStorage.getItem('tp2_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, [])

  useEffect(() => {
    if (user) {
      loadBooks();
    }
  }, [user])

  const handleLogin = async (username, password, isLogin) => {
    const data = isLogin 
      ? await api.login(username, password)
      : await api.register(username, password);
    
    setUser(data);
    localStorage.setItem('tp2_user', JSON.stringify(data));
  };

  const handleLogout = () => {
    setUser(null);
    setBooks([]);
    localStorage.removeItem('tp2_user');
  };

  const loadBooks = async () => {
    try {
      setLoading(true)
      const data = await api.getBooks()
      // Recomendaciones más recientes primero
      setBooks(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))
      setError(null)
    } catch (err) {
      setError(err.message)
      if (err.message.includes('No autorizado')) handleLogout();
    } finally {
      setLoading(false)
    }
  }

  const handleCreateOrUpdate = async (bookData) => {
    try {
      if (bookToEdit) {
        const updated = await api.updateBook(bookToEdit.id, bookData)
        setBooks(books.map(b => b.id === bookToEdit.id ? updated : b))
        setBookToEdit(null)
      } else {
        const created = await api.createBook(bookData)
        setBooks([created, ...books])
      }
      setError(null)
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    try {
      await api.deleteBook(id)
      setBooks(books.filter(b => b.id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  if (!user) {
    return <Auth onLogin={handleLogin} />
  }

  const filteredBooks = books.filter(b => 
    b.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (b.username && b.username.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  return (
    <div className="min-h-screen bg-orange-50 py-10 px-4 font-sans text-slate-800 relative overflow-hidden">
      {/* Decorative Wattpad-Style gradient backgrounds */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <header className="mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-500 mb-2 tracking-tight">
              Comunidad Wattpad
            </h1>
            <p className="text-slate-600 font-medium">Lector: <span className="text-orange-600 font-bold">{user.username}</span></p>
          </div>
          
          <button 
            onClick={handleLogout}
            className="px-5 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 hover:text-red-500 transition-colors shadow-sm font-medium flex items-center gap-2"
          >
            Cerrar Sesión
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
          </button>
        </header>

        {error && (
          <div className="mb-6 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded shadow-sm">
            <p className="font-semibold">Error:</p>
            <p>{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 space-y-6">
            <div className="bg-white/80 backdrop-blur-xl shadow-lg rounded-2xl p-6 border border-white/50 border-t-4 border-t-orange-500">
              <h2 className="text-xl font-bold mb-4 text-slate-800">
                {bookToEdit ? 'Editar Reseña' : 'Recomendar Libro'}
              </h2>
              <BookForm 
                onSubmit={handleCreateOrUpdate} 
                bookToEdit={bookToEdit} 
                onCancelEdit={() => setBookToEdit(null)}
              />
            </div>
          </div>

          <div className="md:col-span-8 flex flex-col space-y-6">
            <div className="bg-white/80 backdrop-blur-xl shadow-lg rounded-2xl p-6 border border-white/50 flex-1 flex flex-col">
              <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4 border-b border-slate-200 pb-4">
                <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                  <svg className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                  Feed de Lecturas
                </h2>
                <SearchBar searchTerm={searchTerm} onSearch={setSearchTerm} />
              </div>

              {loading ? (
                <div className="flex-1 flex justify-center items-center py-12">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
                </div>
              ) : (
                <BookList 
                  books={filteredBooks} 
                  currentUser={user}
                  onEdit={setBookToEdit}
                  onDelete={handleDelete}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
