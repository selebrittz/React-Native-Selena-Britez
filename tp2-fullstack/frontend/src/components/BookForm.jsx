import { useState, useEffect } from 'react';

const BookForm = ({ onSubmit, bookToEdit, onCancelEdit }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (bookToEdit) {
      setTitle(bookToEdit.title);
      setDescription(bookToEdit.description);
    } else {
      setTitle('');
      setDescription('');
    }
  }, [bookToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    onSubmit({ title, description });
    
    if (!bookToEdit) {
      setTitle('');
      setDescription('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-bold text-slate-700 mb-1" htmlFor="title">
          Título del Libro <span className="text-orange-500">*</span>
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ej: A través de mi ventana"
          className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent outline-none transition-all duration-200 bg-white"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-bold text-slate-700 mb-1" htmlFor="description">
          ¿Por qué lo recomiendas?
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="¡Cuéntanos tu opinión!"
          rows="4"
          className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent outline-none transition-all duration-200 bg-white resize-none"
        ></textarea>
      </div>
      
      <div className="pt-2 flex gap-3">
        <button
          type="submit"
          className="flex-1 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold py-2 px-4 rounded-xl shadow-md hover:shadow-lg transition-transform duration-200 transform active:scale-95"
        >
          {bookToEdit ? 'Publicar Edición' : 'Recomendar Libro'}
        </button>
        
        {bookToEdit && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="w-1/3 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-2 px-4 rounded-xl transition-all duration-200"
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default BookForm;
