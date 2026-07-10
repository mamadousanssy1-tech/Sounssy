import React from 'react';
import { Search, SlidersHorizontal, Trash2, ArrowUpDown, Tag } from 'lucide-react';
import { FilterType, SortType } from '../types';

interface TaskFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  priorityFilter: string;
  onPriorityFilterChange: (priority: string) => void;
  categoryFilter: string;
  onCategoryFilterChange: (category: string) => void;
  sortBy: SortType;
  onSortByChange: (sort: SortType) => void;
  categories: string[];
  hasCompleted: boolean;
  onClearCompleted: () => void;
}

export const TaskFilters: React.FC<TaskFiltersProps> = ({
  searchQuery,
  onSearchChange,
  filter,
  onFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  categoryFilter,
  onCategoryFilterChange,
  sortBy,
  onSortByChange,
  categories,
  hasCompleted,
  onClearCompleted,
}) => {
  return (
    <div className="w-full bg-white border border-stone-200 rounded-2xl p-4 md:p-5 space-y-4" id="filters-container">
      {/* Search Bar & Clear Completed (Row) */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1" id="search-input-wrapper">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            id="task-search-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Rechercher une tâche par titre ou description..."
            className="w-full pl-9 pr-4 py-2 bg-stone-50 border border-stone-200 rounded-xl text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:border-stone-400 transition"
          />
        </div>

        {hasCompleted && (
          <button
            type="button"
            id="clear-completed-btn"
            onClick={onClearCompleted}
            className="flex items-center justify-center gap-1.5 px-3 py-2 text-rose-600 hover:text-rose-700 bg-rose-50/50 hover:bg-rose-50 rounded-xl text-xs font-semibold transition"
          >
            <Trash2 className="w-3.5 h-3.5" /> Éliminer terminées
          </button>
        )}
      </div>

      <hr className="border-stone-100" />

      {/* Advanced Filters and Sorts */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="advanced-filters-grid">
        {/* Status Pills */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block">État</label>
          <div className="flex bg-stone-100 p-1 rounded-xl" id="filter-status-group">
            {(['all', 'active', 'completed'] as const).map((f) => {
              const labels = { all: 'Toutes', active: 'À faire', completed: 'Faites' };
              return (
                <button
                  key={f}
                  type="button"
                  id={`filter-status-btn-${f}`}
                  onClick={() => onFilterChange(f)}
                  className={`flex-1 py-1 text-xs font-medium rounded-lg text-center transition-all ${
                    filter === f
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-500 hover:text-stone-800 bg-transparent'
                  }`}
                >
                  {labels[f]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Priority Filter */}
        <div className="space-y-1.5">
          <label htmlFor="filter-priority" className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block">Priorité</label>
          <div className="relative">
            <select
              id="filter-priority"
              value={priorityFilter}
              onChange={(e) => onPriorityFilterChange(e.target.value)}
              className="w-full pl-3 pr-8 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-700 focus:outline-none focus:ring-1 focus:ring-stone-400 appearance-none cursor-pointer"
            >
              <option value="all">Toutes les priorités</option>
              <option value="high">Haute uniquement</option>
              <option value="medium">Moyenne uniquement</option>
              <option value="low">Basse uniquement</option>
            </select>
            <SlidersHorizontal className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 pointer-events-none" />
          </div>
        </div>

        {/* Category Filter */}
        <div className="space-y-1.5">
          <label htmlFor="filter-category" className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block">Catégorie</label>
          <div className="relative">
            <select
              id="filter-category"
              value={categoryFilter}
              onChange={(e) => onCategoryFilterChange(e.target.value)}
              className="w-full pl-3 pr-8 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-700 focus:outline-none focus:ring-1 focus:ring-stone-400 appearance-none cursor-pointer"
            >
              <option value="all">Toutes les catégories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <Tag className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 pointer-events-none" />
          </div>
        </div>

        {/* Sorting options */}
        <div className="space-y-1.5">
          <label htmlFor="sort-select" className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block">Trier par</label>
          <div className="relative">
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value as SortType)}
              className="w-full pl-3 pr-8 py-1.5 bg-stone-50 border border-stone-200 rounded-xl text-xs text-stone-700 focus:outline-none focus:ring-1 focus:ring-stone-400 appearance-none cursor-pointer"
            >
              <option value="createdAt">Date de création</option>
              <option value="dueDate">Date d'échéance</option>
              <option value="priority">Niveau de priorité</option>
            </select>
            <ArrowUpDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
};
