import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Check, Trash2, Edit2, AlertCircle, Bookmark, X, Save, Clock } from 'lucide-react';
import { Task } from '../types';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, updatedFields: Partial<Task>) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  onToggle,
  onDelete,
  onEdit,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedDesc, setEditedDesc] = useState(task.description || '');
  const [editedPriority, setEditedPriority] = useState(task.priority);
  const [editedCategory, setEditedCategory] = useState(task.category || '');
  const [editedDueDate, setEditedDueDate] = useState(task.dueDate || '');

  const priorityColors = {
    low: { bg: 'bg-stone-100', text: 'text-stone-600', dot: 'bg-stone-400', label: 'Basse' },
    medium: { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500', label: 'Moyenne' },
    high: { bg: 'bg-rose-50', text: 'text-rose-700', dot: 'bg-rose-500', label: 'Haute' },
  };

  const handleSave = () => {
    if (!editedTitle.trim()) return;
    onEdit(task.id, {
      title: editedTitle,
      description: editedDesc || undefined,
      priority: editedPriority,
      category: editedCategory || undefined,
      dueDate: editedDueDate || undefined,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedTitle(task.title);
    setEditedDesc(task.description || '');
    setEditedPriority(task.priority);
    setEditedCategory(task.category || '');
    setEditedDueDate(task.dueDate || '');
    setIsEditing(false);
  };

  const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate) < new Date(new Date().setHours(0,0,0,0));

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.2 }}
      className={`group relative border border-stone-200/80 rounded-xl bg-white p-4 md:p-5 shadow-xs hover:shadow-sm hover:border-stone-300 transition-all duration-200 ${
        task.completed ? 'bg-stone-50/50 opacity-80' : ''
      }`}
      id={`task-card-${task.id}`}
    >
      {isEditing ? (
        <div className="space-y-4" id={`task-edit-form-${task.id}`}>
          <div className="space-y-2">
            <label className="text-xs font-semibold text-stone-500 tracking-wider uppercase">Titre de la tâche</label>
            <input
              type="text"
              id={`edit-title-${task.id}`}
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:border-stone-400 transition"
              placeholder="ex: Acheter du pain"
              autoFocus
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-stone-500 tracking-wider uppercase">Description</label>
            <textarea
              id={`edit-desc-${task.id}`}
              value={editedDesc}
              onChange={(e) => setEditedDesc(e.target.value)}
              className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm text-stone-900 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:border-stone-400 transition resize-none h-20"
              placeholder="Ajouter des détails..."
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-stone-500 tracking-wider uppercase">Priorité</label>
              <select
                id={`edit-priority-${task.id}`}
                value={editedPriority}
                onChange={(e) => setEditedPriority(e.target.value as 'low' | 'medium' | 'high')}
                className="w-full px-2 py-1.5 bg-stone-50 border border-stone-200 rounded-lg text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-stone-400"
              >
                <option value="low">Basse</option>
                <option value="medium">Moyenne</option>
                <option value="high">Haute</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-stone-500 tracking-wider uppercase">Catégorie</label>
              <input
                type="text"
                id={`edit-category-${task.id}`}
                value={editedCategory}
                onChange={(e) => setEditedCategory(e.target.value)}
                className="w-full px-2 py-1.5 bg-stone-50 border border-stone-200 rounded-lg text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-stone-400 placeholder:text-stone-400"
                placeholder="ex: Travail"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-stone-500 tracking-wider uppercase">Date d'échéance</label>
              <input
                type="date"
                id={`edit-duedate-${task.id}`}
                value={editedDueDate}
                onChange={(e) => setEditedDueDate(e.target.value)}
                className="w-full px-2 py-1.5 bg-stone-50 border border-stone-200 rounded-lg text-xs text-stone-800 focus:outline-none focus:ring-1 focus:ring-stone-400"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-2">
            <button
              type="button"
              id={`btn-cancel-edit-${task.id}`}
              onClick={handleCancel}
              className="flex items-center px-3 py-1.5 border border-stone-200 text-stone-600 rounded-lg text-xs font-medium hover:bg-stone-50 transition"
            >
              <X className="w-3 h-3 mr-1" /> Annuler
            </button>
            <button
              type="button"
              id={`btn-save-edit-${task.id}`}
              onClick={handleSave}
              className="flex items-center px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-xs font-medium transition"
            >
              <Save className="w-3 h-3 mr-1" /> Sauvegarder
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-start gap-3.5" id={`task-view-${task.id}`}>
          {/* Custom Checkbox */}
          <div className="pt-0.5 select-none">
            <button
              type="button"
              id={`btn-checkbox-${task.id}`}
              onClick={() => onToggle(task.id)}
              className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all duration-200 focus:outline-none cursor-pointer ${
                task.completed
                  ? 'bg-stone-900 border-stone-900'
                  : 'border-stone-300 hover:border-stone-500 bg-white'
              }`}
              aria-label={task.completed ? "Marquer comme non complétée" : "Marquer comme complétée"}
            >
              {task.completed && (
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', damping: 15, stiffness: 300 }}
                >
                  <Check className="w-3.5 h-3.5 text-white stroke-[3px]" />
                </motion.div>
              )}
            </button>
          </div>

          {/* Task Info */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span
                className={`font-sans text-sm md:text-base font-medium text-stone-900 break-words transition-all duration-200 ${
                  task.completed ? 'line-through text-stone-400/90' : ''
                }`}
                id={`task-title-${task.id}`}
              >
                {task.title}
              </span>

              {/* Tags and badges */}
              <div className="flex flex-wrap gap-1.5 items-center">
                {/* Priority */}
                <span
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium border border-transparent ${priorityColors[task.priority].bg} ${priorityColors[task.priority].text}`}
                  id={`task-badge-priority-${task.id}`}
                >
                  <span className={`w-1 h-1 rounded-full mr-1 ${priorityColors[task.priority].dot}`} />
                  {priorityColors[task.priority].label}
                </span>

                {/* Category */}
                {task.category && (
                  <span
                    className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-stone-100 text-stone-600 border border-stone-200/50"
                    id={`task-badge-category-${task.id}`}
                  >
                    <Bookmark className="w-2.5 h-2.5 mr-0.5 text-stone-500" />
                    {task.category}
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            {task.description && (
              <p
                className={`text-xs md:text-sm text-stone-500 leading-relaxed mb-2 break-words ${
                  task.completed ? 'text-stone-400/70' : ''
                }`}
                id={`task-desc-${task.id}`}
              >
                {task.description}
              </p>
            )}

            {/* Meta row: Date */}
            {task.dueDate && (
              <div className="flex items-center gap-1.5 text-xs text-stone-400">
                <Calendar className={`w-3.5 h-3.5 ${isOverdue ? 'text-rose-500 animate-pulse' : 'text-stone-400'}`} />
                <span className={isOverdue ? 'text-rose-600 font-medium' : ''}>
                  {isOverdue ? "En retard : " : "Échéance : "}
                  {new Date(task.dueDate).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
                {isOverdue && <AlertCircle className="w-3.5 h-3.5 text-rose-500 ml-0.5" />}
              </div>
            )}
          </div>

          {/* Action buttons visible on hover / active */}
          <div className="flex items-center space-x-1 ml-2 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-150">
            <button
              type="button"
              id={`btn-edit-${task.id}`}
              onClick={() => setIsEditing(true)}
              className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-50 rounded-lg transition"
              title="Modifier la tâche"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              id={`btn-delete-${task.id}`}
              onClick={() => onDelete(task.id)}
              className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
              title="Supprimer la tâche"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
};
