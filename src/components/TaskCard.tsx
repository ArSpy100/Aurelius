import React from 'react';
import { 
  Check, 
  Calendar, 
  Clock, 
  Repeat, 
  Trash2,
  Bookmark
} from 'lucide-react';
import { Task, PriorityIntensity } from '../types';

interface TaskCardProps {
  task: Task;
  folderName: string;
  folderColor: string;
  onToggleComplete: (id: string) => void;
  onDelete?: (id: string) => void;
}

const getPriorityDetails = (priority: PriorityIntensity) => {
  switch (priority) {
    case 'Low':
      return { dotColor: 'bg-blue-400', textColor: 'text-blue-400', bgColor: 'bg-blue-500/10' };
    case 'Medium':
      return { dotColor: 'bg-green-400', textColor: 'text-green-400', bgColor: 'bg-green-500/10' };
    case 'High':
      return { dotColor: 'bg-orange-400', textColor: 'text-orange-400', bgColor: 'bg-orange-500/10' };
    case 'Urgent':
      return { dotColor: 'bg-red-400/80 animate-pulse', textColor: 'text-red-400', bgColor: 'bg-red-500/10' };
    default:
      return { dotColor: 'bg-gray-400', textColor: 'text-gray-400', bgColor: 'bg-gray-500/10' };
  }
};

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  folderName,
  folderColor,
  onToggleComplete,
  onDelete,
}) => {
  const { dotColor, textColor, bgColor } = getPriorityDetails(task.priority);

  return (
    <div
      id={`task-card-${task.id}`}
      className={`glass-panel p-5 rounded-[22px] border transition-all duration-300 relative overflow-hidden group ${
        task.completed 
          ? 'bg-[#101010]/50 border-white/5 opacity-55' 
          : 'bg-[#181818]/95 border-white/5 hover:border-[#6366F1]/40 hover:translate-y-[-2px] hover:shadow-[0_8px_30px_rgba(99,102,241,0.06)]'
      }`}
      style={{
        backgroundImage: !task.completed 
          ? `linear-gradient(135deg, #181818 0%, #0F0F0F 100%)`
          : undefined
      }}
    >
      {/* Accent glow on non-completed hover */}
      {!task.completed && (
        <div 
          className="absolute inset-0 bg-radial from-[rgba(99,102,241,0.04)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ backgroundImage: `radial-gradient(circle at 50% 50%, ${folderColor}12 0%, transparent 80%)` }}
        />
      )}

      <div className="flex items-start gap-4.5 z-10 relative">
        {/* Check Circle Button */}
        <button
          onClick={() => onToggleComplete(task.id)}
          className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 border cursor-pointer ${
            task.completed
              ? 'bg-[#6366F1] border-[#6366F1] text-white scale-95 shadow-[0_0_12px_rgba(99,102,241,0.6)]'
              : 'border-white/20 hover:border-[#6366F1] text-transparent hover:bg-[#6366F1]/10'
          }`}
        >
          <Check className="w-3.5 h-3.5 stroke-[3]" />
        </button>

        {/* Task Details */}
        <div className="flex-1 min-w-0 pr-2">
          <h3 
            className={`font-sans text-[15px] font-medium tracking-tight transition-all duration-300 ${
              task.completed 
                ? 'text-gray-500 line-through' 
                : 'text-gray-100'
            }`}
          >
            {task.title}
          </h3>

          {task.notes && (
            <p 
              className={`text-xs mt-1.5 leading-relaxed truncate-2 font-light ${
                task.completed ? 'text-gray-600' : 'text-gray-400'
              }`}
            >
              {task.notes}
            </p>
          )}

          {/* Metadata Row */}
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 mt-4 text-[11px] font-medium text-gray-400/70">
            {/* System Archive Tag */}
            <span 
              className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-medium"
              style={{ backgroundColor: `${folderColor}15`, color: folderColor }}
            >
              <Bookmark className="w-3 h-3 stroke-[2.5]" />
              {folderName}
            </span>

            {/* Target Deadline */}
            <span className="flex items-center gap-1 font-mono">
              <Calendar className="w-3 h-3 text-gray-500/80" />
              {task.deadline}
            </span>

            {/* Focus Duration */}
            <span className="flex items-center gap-1 font-mono">
              <Clock className="w-3 h-3 text-gray-500/80" />
              {task.duration}m
            </span>

            {/* Recurring state */}
            {task.recurring && (
              <span className="flex items-center gap-1 text-[#6366F1]">
                <Repeat className="w-3 h-3" />
                Peak Loop
              </span>
            )}
          </div>
        </div>

        {/* Action Column */}
        <div className="flex flex-col items-end gap-3 self-stretch justify-between">
          {/* Priority Pill */}
          <span className={`flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide border border-white/5 ${bgColor} ${textColor}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
            {task.priority}
          </span>

          {/* Delete Icon on hover */}
          {onDelete && (
            <button
              onClick={() => onDelete(task.id)}
              className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-500/10 rounded-lg text-gray-500 hover:text-red-400 hover:scale-105 transition-all cursor-pointer"
              title="Delete Objective"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
