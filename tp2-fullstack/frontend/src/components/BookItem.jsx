const BookItem = ({ book, currentUser, onEdit, onDelete }) => {
  // Solo se puede editar/borrar si el usuario actual es el dueño
  const isOwner = currentUser && currentUser.id === book.userId;

  return (
    <div className="relative p-5 rounded-xl bg-orange-50/30 border border-orange-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col sm:flex-row gap-4 justify-between group">
      
      <div className="flex flex-col flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-md uppercase tracking-wider">Lectura</span>
          <span className="text-xs text-slate-400 font-medium font-mono">
            Subido por @{book.username || 'Anónimo'}
          </span>
        </div>
        
        <h3 className="font-bold text-xl text-slate-800 break-words mb-2 leading-tight">
          {book.title}
        </h3>
        
        {book.description && (
          <p className="text-sm text-slate-600 break-words italic border-l-2 border-orange-300 pl-3 py-1">
            "{book.description}"
          </p>
        )}
      </div>

      {isOwner && (
        <div className="flex gap-2 items-start opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity justify-end shrink-0 pt-1">
          <button 
            onClick={() => onEdit(book)}
            className="p-2 text-slate-400 hover:text-amber-500 hover:bg-amber-50 rounded-lg transition-colors border border-transparent hover:border-amber-200"
            title="Editar recomendación"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button 
            onClick={() => onDelete(book.id)}
            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-200"
            title="Eliminar recomendación"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default BookItem;
