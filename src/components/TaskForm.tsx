import React, { useState, useRef } from 'react';
import { Plus, Calendar, Bookmark, AlertCircle, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Task } from '../types';

interface TaskFormProps {
  onAddTask: (taskData: Omit<Task, 'id' | 'completed' | 'createdAt'>) => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({ onAddTask }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [category, setCategory] = useState('');
  const [dueDate, setDueDate] = useState('');

  const formRef = useRef<HTMLFormElement>(null);

  const categoryPresets = ['Travail', 'Personnel', 'Maison', 'Idées', 'Santé'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddTask({
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      category: category.trim() || undefined,
      dueDate: dueDate || undefined,
    });

    // Reset form
    setTitle('');
    setDescription('');
    setPriority('medium');
    setCategory('');
    setDueDate('');
    setIsExpanded(false);
  };

  return (
    <div className="w-full" id="task-creation-container">
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="bg-white border border-stone-200 rounded-2xl shadow-xs hover:shadow-sm focus-within:shadow-md focus-within:border-stone-400 transition-all duration-300 p-3 md:p-4 space-y-3"
        id="task-creation-form"
      >
        {/* Title Input (always visible) */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-stone-50 text-stone-400">
            <Plus className="w-4 h-4 text-stone-500" />
          </div>
          <input
            type="text"
            id="new-task-title-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            placeholder="Ajouter une nouvelle tâche..."
            className="flex-1 bg-transparent border-none outline-none text-stone-800 placeholder:text-stone-400 text-sm md:text-base font-medium py-1.5 focus:ring-0"
            required
          />
          {title.trim() && !isExpanded && (
            <button
              type="submit"
              id="quick-add-submit-btn"
              className="px-3 py-1.5 bg-stone-900 text-white hover:bg-stone-800 text-xs font-semibold rounded-lg transition-all duration-200"
            >
              Ajouter
            </button>
          )}
        </div>

        {/* Expanded fields with motion transition */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="overflow-hidden space-y-4 pt-1"
              id="expanded-creation-fields"
            >
              <hr className="border-stone-100" />

              {/* Description field */}
              <div className="space-y-1">
                <label htmlFor="new-task-desc" className="text-xs font-semibold text-stone-500 tracking-wider uppercase flex items-center gap-1">
                  Description <span className="text-[10px] text-stone-400 lowercase">(optionnelle)</span>
                </label>
                <textarea
                  id="new-task-desc"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Écrivez une note ou des détails supplémentaires..."
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs md:text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:border-stone-400 transition resize-none h-16"
                />
              </div>

              {/* Details grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {/* Priority Selection */}
                <div className="space-y-1">
                  <label htmlFor="new-task-priority" className="text-[11px] font-semibold text-stone-500 tracking-wider uppercase flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 text-stone-400" /> Priorité
                  </label>
                  <div className="grid grid-cols-3 gap-1 bg-stone-100 p-1 rounded-xl" id="new-task-priority">
                    {(['low', 'medium', 'high'] as const).map((p) => {
                      const labels = { low: 'Basse', medium: 'Moyenne', high: 'Haute' };
                      const activeColors = {
                        low: 'bg-white text-stone-700 shadow-xs border-stone-200',
                        medium: 'bg-white text-amber-700 shadow-xs border-amber-100',
                        high: 'bg-white text-rose-700 shadow-xs border-rose-100',
                      };
                      return (
                        <button
                          key={p}
                          type="button"
                          id={`priority-btn-${p}`}
                          onClick={() => setPriority(p)}
                          className={`py-1 text-[11px] font-medium rounded-lg text-center transition-all ${
                            priority === p
                              ? activeColors[p]
                              : 'text-stone-500 hover:text-stone-800 bg-transparent'
                          }`}
                        >
                          {labels[p]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Due Date */}
                <div className="space-y-1">
                  <label htmlFor="new-task-date" className="text-[11px] font-semibold text-stone-500 tracking-wider uppercase flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-stone-400" /> Échéance
                  </label>
                  <input
                    type="date"
                    id="new-task-date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full px-3 py-1 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-700 focus:outline-none focus:ring-1 focus:ring-stone-400 h-[30px]"
                  />
                </div>

                {/* Category tag */}
                <div className="space-y-1">
                  <label htmlFor="new-task-cat" className="text-[11px] font-semibold text-stone-500 tracking-wider uppercase flex items-center gap-1">
                    <Bookmark className="w-3.5 h-3.5 text-stone-400" /> Catégorie
                  </label>
                  <input
                    type="text"
                    id="new-task-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="ex: Travail, Personnel"
                    className="w-full px-3 py-1 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-700 focus:outline-none focus:ring-1 focus:ring-stone-400 h-[30px]"
                  />
                </div>
              </div>

              {/* Tag suggestions */}
              <div className="space-y-1 pt-1">
                <span className="text-[10px] font-semibold text-stone-400 tracking-wider uppercase flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-stone-400" /> Suggestions de catégories
                </span>
                <div className="flex flex-wrap gap-1.5" id="category-presets-list">
                  {categoryPresets.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      id={`preset-btn-${preset}`}
                      onClick={() => setCategory(preset)}
                      className={`px-2.5 py-0.5 rounded-full text-xs font-medium border transition-all ${
                        category === preset
                          ? 'bg-stone-900 border-stone-900 text-white'
                          : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100 hover:border-stone-300'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions row */}
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  id="cancel-add-task-btn"
                  onClick={() => setIsExpanded(false)}
                  className="px-3.5 py-1.5 text-xs font-semibold text-stone-500 hover:text-stone-800 transition"
                >
                  Fermer
                </button>
                <button
                  type="submit"
                  id="submit-add-task-btn"
                  className="px-4 py-1.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold rounded-xl transition"
                >
                  Ajouter la tâche
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
};
