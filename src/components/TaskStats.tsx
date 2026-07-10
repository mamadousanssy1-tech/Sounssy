import React from 'react';
import { CheckCircle2, AlertCircle, Clock, Award } from 'lucide-react';
import { Task } from '../types';

interface TaskStatsProps {
  tasks: Task[];
}

export const TaskStats: React.FC<TaskStatsProps> = ({ tasks }) => {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const completionPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  const highPriorityPending = tasks.filter((t) => !t.completed && t.priority === 'high').length;
  
  const now = new Date().setHours(0,0,0,0);
  const overdueCount = tasks.filter(
    (t) => !t.completed && t.dueDate && new Date(t.dueDate) < new Date(now)
  ).length;

  // Dynamic dynamic messages based on completion
  const getMotivationalMessage = () => {
    if (total === 0) {
      return {
        message: "Aucune tâche pour le moment. Profitez de cet esprit libre !",
        sub: "Saisissez une nouvelle tâche ci-dessus pour démarrer."
      };
    }
    if (completed === total) {
      return {
        message: "Félicitations ! Toutes vos tâches sont accomplies. ✨",
        sub: "Profitez de votre temps libre ou planifiez la suite !"
      };
    }
    if (completionPercentage >= 75) {
      return {
        message: "Presque fini ! Excellent travail, vous y êtes presque. 💪",
        sub: "Plus que quelques efforts pour vider votre liste."
      };
    }
    if (completionPercentage >= 40) {
      return {
        message: "Vous progressez bien ! Continuez sur cette lancée. 🌱",
        sub: "Chaque tâche accomplie libère de l'espace mental."
      };
    }
    if (completed > 0) {
      return {
        message: "Un bon départ ! Un pas après l'autre.",
        sub: "Concentrez-vous sur la prochaine action la plus simple."
      };
    }
    return {
      message: "Prêt pour une journée productive ? 🚀",
      sub: "Sélectionnez une tâche et commencez par de petits pas."
    };
  };

  const motivation = getMotivationalMessage();

  return (
    <div className="w-full bg-stone-50 border border-stone-200/60 rounded-2xl p-5 md:p-6 space-y-5" id="stats-panel">
      {/* Motivational & Overview */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h3 className="font-display text-base md:text-lg font-bold text-stone-900 leading-tight">
            {motivation.message}
          </h3>
          <p className="text-xs md:text-sm text-stone-500">
            {motivation.sub}
          </p>
        </div>
        <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-white border border-stone-200 text-stone-700 shadow-2xs">
          <Award className="w-5 h-5 text-stone-600" />
        </div>
      </div>

      {/* Progress Bar */}
      {total > 0 && (
        <div className="space-y-2" id="stats-progress-container">
          <div className="flex justify-between items-center text-xs">
            <span className="font-semibold text-stone-600">Progression globale</span>
            <span className="font-mono font-bold text-stone-900">{completionPercentage}%</span>
          </div>
          <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-stone-900 h-full rounded-full transition-all duration-500 ease-out"
              style={{ width: `${completionPercentage}%` }}
              id="stats-progress-bar"
            />
          </div>
        </div>
      )}

      {/* Stats Cards Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3" id="stats-cards-grid">
        {/* Total completed */}
        <div className="bg-white border border-stone-200/80 rounded-xl p-3 shadow-2xs">
          <div className="flex items-center justify-between text-stone-500 mb-1">
            <span className="text-[11px] font-semibold tracking-wider uppercase">Terminées</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-xl md:text-2xl font-display font-bold text-stone-950">
            {completed} <span className="text-xs font-normal text-stone-400">/ {total}</span>
          </p>
        </div>

        {/* Total pending */}
        <div className="bg-white border border-stone-200/80 rounded-xl p-3 shadow-2xs">
          <div className="flex items-center justify-between text-stone-500 mb-1">
            <span className="text-[11px] font-semibold tracking-wider uppercase">À faire</span>
            <span className="w-2 h-2 rounded-full bg-amber-500" />
          </div>
          <p className="text-xl md:text-2xl font-display font-bold text-stone-950">
            {pending}
          </p>
        </div>

        {/* High Priority pending */}
        <div className="bg-white border border-stone-200/80 rounded-xl p-3 shadow-2xs">
          <div className="flex items-center justify-between text-stone-500 mb-1">
            <span className="text-[11px] font-semibold tracking-wider uppercase">Prioritaires</span>
            <AlertCircle className={`w-4 h-4 ${highPriorityPending > 0 ? 'text-rose-500 animate-pulse' : 'text-stone-400'}`} />
          </div>
          <p className="text-xl md:text-2xl font-display font-bold text-stone-950">
            {highPriorityPending}
          </p>
        </div>

        {/* Overdue */}
        <div className="bg-white border border-stone-200/80 rounded-xl p-3 shadow-2xs">
          <div className="flex items-center justify-between text-stone-500 mb-1">
            <span className="text-[11px] font-semibold tracking-wider uppercase">En retard</span>
            <Clock className={`w-4 h-4 ${overdueCount > 0 ? 'text-rose-500' : 'text-stone-400'}`} />
          </div>
          <p className={`text-xl md:text-2xl font-display font-bold ${overdueCount > 0 ? 'text-rose-600' : 'text-stone-950'}`}>
            {overdueCount}
          </p>
        </div>
      </div>
    </div>
  );
};
