import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckSquare, Sparkles, ClipboardList, RefreshCw, Layers } from 'lucide-react';
import { Task, FilterType, SortType } from './types';
import { TaskForm } from './components/TaskForm';
import { TaskItem } from './components/TaskItem';
import { TaskStats } from './components/TaskStats';
import { TaskFilters } from './components/TaskFilters';

const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Organiser ma journée de travail ☕',
    description: 'Faire une liste des priorités du jour et planifier les réunions importantes.',
    completed: false,
    priority: 'high',
    category: 'Travail',
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(), // 4h ago
    dueDate: new Date().toISOString().split('T')[0], // Today
  },
  {
    id: '2',
    title: 'Acheter des légumes frais 🥕',
    description: 'Passer au marché local pour prendre des carottes, des épinards et des oignons.',
    completed: false,
    priority: 'medium',
    category: 'Maison',
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString(), // Yesterday
    dueDate: new Date(Date.now() + 3600000 * 24).toISOString().split('T')[0], // Tomorrow
  },
  {
    id: '3',
    title: 'Prendre 15 minutes de méditation 🧘',
    description: 'S\'asseoir au calme, respirer profondément et faire le vide.',
    completed: true,
    priority: 'low',
    category: 'Santé',
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString(), // 2 days ago
  },
];

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortType>('createdAt');
  const [currentDateString, setCurrentDateString] = useState('');

  // Hydrate from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('minimalist_tasks');
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse tasks from localStorage', e);
        setTasks(INITIAL_TASKS);
      }
    } else {
      setTasks(INITIAL_TASKS);
    }

    // Set readable date in French
    const dateOptions: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    const formatted = new Date().toLocaleDateString('fr-FR', dateOptions);
    setCurrentDateString(formatted.charAt(0).toUpperCase() + formatted.slice(1));
  }, []);

  // Sync to localStorage
  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem('minimalist_tasks', JSON.stringify(tasks));
    } else {
      localStorage.removeItem('minimalist_tasks');
    }
  }, [tasks]);

  // Handle task additions
  const handleAddTask = (taskData: Omit<Task, 'id' | 'completed' | 'createdAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 11),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  // Handle checking/unchecking task
  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  // Handle deleting tasks
  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // Handle editing task fields
  const handleEditTask = (id: string, updatedFields: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedFields } : t))
    );
  };

  // Clear completed tasks
  const handleClearCompleted = () => {
    setTasks((prev) => prev.filter((t) => !t.completed));
  };

  // Reset to initial demo tasks
  const handleResetDemo = () => {
    if (window.confirm('Voulez-vous réinitialiser la liste avec les tâches de démonstration ? Cela écrasera vos données actuelles.')) {
      setTasks(INITIAL_TASKS);
      setSearchQuery('');
      setFilter('all');
      setPriorityFilter('all');
      setCategoryFilter('all');
      setSortBy('createdAt');
    }
  };

  // Extract unique categories from tasks to populate filter dropdown
  const uniqueCategories = Array.from(
    new Set(tasks.map((t) => t.category).filter((c): c is string => !!c))
  ).sort();

  // Filter & Sort tasks
  const filteredAndSortedTasks = tasks
    .filter((task) => {
      // 1. Filter by completed status
      if (filter === 'active') return !task.completed;
      if (filter === 'completed') return task.completed;
      return true;
    })
    .filter((task) => {
      // 2. Filter by priority
      if (priorityFilter !== 'all') return task.priority === priorityFilter;
      return true;
    })
    .filter((task) => {
      // 3. Filter by category
      if (categoryFilter !== 'all') return task.category === categoryFilter;
      return true;
    })
    .filter((task) => {
      // 4. Search text matches title or description
      if (!searchQuery.trim()) return true;
      const query = searchQuery.toLowerCase();
      const matchTitle = task.title.toLowerCase().includes(query);
      const matchDesc = task.description?.toLowerCase().includes(query) || false;
      const matchCat = task.category?.toLowerCase().includes(query) || false;
      return matchTitle || matchDesc || matchCat;
    })
    .sort((a, b) => {
      // 5. Apply sorting logic
      if (sortBy === 'dueDate') {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      }
      if (sortBy === 'priority') {
        const priorityWeights = { high: 3, medium: 2, low: 1 };
        return priorityWeights[b.priority] - priorityWeights[a.priority];
      }
      // Default: createdAt (newest first)
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const hasCompleted = tasks.some((t) => t.completed);

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900 selection:bg-stone-200 selection:text-stone-900 pb-16" id="app-container">
      {/* Outer wrapper to center on ultra-wide screens */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12 space-y-8">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2" id="app-header">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="p-1.5 bg-stone-900 text-white rounded-lg inline-flex" id="logo-icon-container">
                <CheckSquare className="w-5 h-5" />
              </span>
              <h1 className="font-display text-2xl md:text-3xl font-extrabold tracking-tight text-stone-950" id="app-title">
                Gestionnaire de Tâches
              </h1>
            </div>
            <p className="text-xs md:text-sm text-stone-500 font-medium tracking-wide" id="app-subtitle">
              Une approche minimaliste pour organiser vos journées sans distraction.
            </p>
          </div>
          <div className="flex items-center justify-between md:justify-end gap-3 border-t border-stone-200/50 pt-2.5 md:pt-0 md:border-none">
            <span className="text-xs md:text-sm text-stone-500 font-medium font-display" id="app-date">
              {currentDateString}
            </span>
            <button
              type="button"
              id="reset-demo-btn"
              onClick={handleResetDemo}
              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-stone-500 hover:text-stone-800 border border-stone-200 hover:border-stone-400 bg-white rounded-lg transition"
              title="Réinitialiser avec des exemples"
            >
              <RefreshCw className="w-3 h-3" /> Exemples
            </button>
          </div>
        </header>

        {/* Form component to add tasks */}
        <section id="form-section">
          <TaskForm onAddTask={handleAddTask} />
        </section>

        {/* Dynamic completion statistics */}
        <section id="stats-section">
          <TaskStats tasks={tasks} />
        </section>

        {/* Filters and search options */}
        <section id="filters-section">
          <TaskFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filter={filter}
            onFilterChange={setFilter}
            priorityFilter={priorityFilter}
            onPriorityFilterChange={setPriorityFilter}
            categoryFilter={categoryFilter}
            onCategoryFilterChange={setCategoryFilter}
            sortBy={sortBy}
            onSortByChange={setSortBy}
            categories={uniqueCategories}
            hasCompleted={hasCompleted}
            onClearCompleted={handleClearCompleted}
          />
        </section>

        {/* List of Tasks */}
        <main className="space-y-4" id="tasks-list-section">
          <div className="flex items-center justify-between text-xs font-semibold text-stone-500 uppercase tracking-widest px-1">
            <span>Tâches ({filteredAndSortedTasks.length})</span>
            {sortBy === 'dueDate' && <span>Trié par date d'échéance</span>}
            {sortBy === 'priority' && <span>Trié par priorité</span>}
            {sortBy === 'createdAt' && <span>Trié par création</span>}
          </div>

          <div className="space-y-3" id="tasks-scroll-container">
            <AnimatePresence mode="popLayout">
              {filteredAndSortedTasks.length > 0 ? (
                filteredAndSortedTasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={handleToggleTask}
                    onDelete={handleDeleteTask}
                    onEdit={handleEditTask}
                  />
                ))
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-white border border-stone-200/80 rounded-2xl p-12 text-center space-y-4"
                  id="empty-tasks-view"
                >
                  <div className="w-12 h-12 bg-stone-50 rounded-full border border-stone-200/60 flex items-center justify-center mx-auto text-stone-400">
                    <ClipboardList className="w-6 h-6 text-stone-500" />
                  </div>
                  <div className="space-y-1.5 max-w-sm mx-auto">
                    <h4 className="font-display font-bold text-stone-900 text-sm md:text-base">
                      Aucune tâche trouvée
                    </h4>
                    <p className="text-xs md:text-sm text-stone-400">
                      {tasks.length === 0
                        ? "Votre liste est vide ! Ajoutez une tâche ci-dessus pour commencer l'organisation de vos journées."
                        : "Aucune tâche ne correspond à vos filtres actuels. Essayez de réinitialiser la recherche ou de changer de catégorie."}
                    </p>
                  </div>
                  {(searchQuery || filter !== 'all' || priorityFilter !== 'all' || categoryFilter !== 'all') && (
                    <button
                      type="button"
                      id="reset-filters-btn"
                      onClick={() => {
                        setSearchQuery('');
                        setFilter('all');
                        setPriorityFilter('all');
                        setCategoryFilter('all');
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold rounded-lg transition"
                    >
                      <Layers className="w-3.5 h-3.5" /> Réinitialiser les filtres
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>

        {/* Fine-print / Credits (Keep it minimal and humble) */}
        <footer className="text-center text-[10px] md:text-xs text-stone-400 pt-4" id="app-footer-credits">
          <p>© 2026 — Conçu avec soin pour une simplicité maximale. Toutes les données sont conservées localement dans votre navigateur.</p>
        </footer>

      </div>
    </div>
  );
}
