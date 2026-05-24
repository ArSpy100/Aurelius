import React, { useState } from 'react';
import { 
  Calendar, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  CheckCircle2, 
  Radio 
} from 'lucide-react';
import { Task, Folder } from '../types';
import { TaskCard } from '../components/TaskCard';

interface CalendarViewProps {
  tasks: Task[];
  folders: Folder[];
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
  id?: string;
}

interface CalendarDay {
  dayName: string; // "Mon"
  dayNum: number;  // 24
  fullDate: string; // "2026-05-24"
  hasTasks: boolean;
  tasksCompleted: boolean;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  tasks,
  folders,
  onToggleComplete,
  onDeleteTask,
  id = 'calendar-view'
}) => {
  const currentMonthName = 'MAY 2026';
  
  // Create a structured list of calendar days around Saturday May 23rd, 2026
  const staticDays: CalendarDay[] = [
    { dayName: 'Mon', dayNum: 19, fullDate: '2026-05-19', hasTasks: false, tasksCompleted: true },
    { dayName: 'Tue', dayNum: 20, fullDate: '2026-05-20', hasTasks: true, tasksCompleted: true },
    { dayName: 'Wed', dayNum: 21, fullDate: '2026-05-21', hasTasks: false, tasksCompleted: false },
    { dayName: 'Thu', dayNum: 22, fullDate: '2026-05-22', hasTasks: true, tasksCompleted: true },
    { dayName: 'Fri', dayNum: 23, fullDate: '2026-05-23', hasTasks: true, tasksCompleted: false }, // Today
    { dayName: 'Sat', dayNum: 24, fullDate: '2026-05-24', hasTasks: true, tasksCompleted: false },
    { dayName: 'Sun', dayNum: 25, fullDate: '2026-05-25', hasTasks: true, tasksCompleted: false },
  ];

  const [selectedDate, setSelectedDate] = useState<string>('2026-05-23');

  // Filter tasks to show for the selected date
  const filteredTasks = tasks.filter((t) => {
    // If today is selected, grab tasks scheduled with "Today"
    if (selectedDate === '2026-05-23') {
      return t.deadline.toLowerCase().includes('today') || t.deadline.toLowerCase().includes('afternoon');
    }
    // If tomorrow is selected
    if (selectedDate === '2026-05-24') {
      return t.deadline.toLowerCase().includes('tomorrow');
    }
    // Static fallback: general distribution
    if (selectedDate === '2026-05-20') {
      return t.id === 'task-3';
    }
    if (selectedDate === '2026-05-22') {
      return t.id === 'task-4';
    }
    
    return false;
  });

  const getFolderDetails = (folderId: string) => {
    const folder = folders.find(f => f.id === folderId);
    return {
      name: folder ? folder.name : 'Unknown System',
      color: folder ? folder.color : '#8E8E93',
    };
  };

  return (
    <div id={id} className="flex-1 flex flex-col h-full bg-[#0A0A0A] text-on-background select-none">
      
      {/* Top Header */}
      <header className="px-6 pt-6 pb-4 flex justify-between items-center">
        <div>
          <span className="text-[9px] font-mono font-semibold text-[#6366F1] tracking-widest block uppercase">
            CHRONOLOGICAL FLOW
          </span>
          <h1 className="font-sans font-bold text-lg text-white">
            Temporal Axis
          </h1>
        </div>
        
        {/* Date Title switch Indicator */}
        <div className="flex items-center gap-1.5 bg-[#141414] border border-white/5 px-3.5 py-1.5 rounded-full">
          <Calendar className="w-3.5 h-3.5 text-[#6366F1]" />
          <span className="text-xs font-mono font-medium text-gray-200 tracking-wider">
            {currentMonthName}
          </span>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-6 pb-32 space-y-6">
        
        {/* Horizontal Calendar strip */}
        <div className="flex justify-between items-center py-2.5 bg-[#141414] px-3 rounded-[20px] border border-white/5 shadow-xl">
          {staticDays.map((day) => {
            const isSelected = selectedDate === day.fullDate;
            const isToday = day.fullDate === '2026-05-23';

            return (
              <button
                key={day.fullDate}
                onClick={() => setSelectedDate(day.fullDate)}
                className={`flex flex-col items-center p-2 rounded-[14px] transition-all duration-300 min-w-[42px] cursor-pointer ${
                  isSelected
                    ? 'bg-[#6366F1] text-white shadow-[0_4px_12px_rgba(99,102,241,0.4)] scale-105 font-medium border border-[#6366F1]'
                    : 'hover:bg-white/5 text-gray-400 border border-transparent'
                }`}
              >
                <span className={`text-[9px] font-mono tracking-widest uppercase ${
                  isSelected ? 'text-white' : 'text-gray-500'
                }`}>
                  {day.dayName}
                </span>
                <span className="text-sm font-mono font-bold mt-1 leading-none">
                  {day.dayNum}
                </span>

                {/* mini dot showing objective occupancy */}
                {day.hasTasks && (
                  <span className={`w-1 h-1 rounded-full mt-1.5 ${
                    isSelected 
                      ? 'bg-white' 
                      : isToday 
                        ? 'bg-[#a855f7]' 
                        : 'bg-[#6366F1]'
                  }`} />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected date overview card */}
        <div className="glass-panel p-4 rounded-[20px] bg-[#141414]/90 border border-white/5 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-gray-400 font-light">
            <Radio className="w-4 h-4 text-emerald-500 animate-pulse" />
            <span>
              {selectedDate === '2026-05-23' 
                ? 'Reviewing Today (Saturday, May 23rd)' 
                : `Focus State: Date ${selectedDate}`}
            </span>
          </div>
          <div className="text-[10px] uppercase font-mono text-[#6366F1] font-bold bg-[#6366F1]/10 px-2.5 py-0.5 rounded-full border border-[#6366F1]/20 tracking-wider">
            {filteredTasks.length} Mapped
          </div>
        </div>

        {/* Selected Day Agenda Header */}
        <div className="space-y-4">
          <h3 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#a855f7] ml-0.5">
            CHRONO TARGET AGENDA
          </h3>

          <div className="space-y-3">
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task) => {
                const details = getFolderDetails(task.folderId);
                return (
                  <TaskCard
                    key={task.id}
                    task={task}
                    folderName={details.name}
                    folderColor={details.color}
                    onToggleComplete={onToggleComplete}
                    onDelete={onDeleteTask}
                  />
                );
              })
            ) : (
              <div className="text-center py-12 px-6 glass-panel rounded-[22px] border border-dashed border-white/10 bg-[#141414]/20">
                <p className="text-xs font-semibold text-gray-500">
                  No chronological objectives assigned to this temporal node.
                </p>
                <p className="text-[10px] text-[#a855f7]/80 mt-2 font-mono uppercase tracking-wider">
                  Select Friday 22nd or Saturday 23rd to view populated mock days.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Historical Insight Box */}
        <div className="p-4.5 rounded-[22px] border border-white/5 bg-[#141414]/90 relative overflow-hidden shadow-lg">
          <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 opacity-5 pointer-events-none">
            <Calendar className="w-24 h-24" />
          </div>
          <h4 className="text-xs font-semibold text-gray-100 mb-1.5 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#a855f7]" />
            Temporal Consistency Theory
          </h4>
          <p className="text-[11px] leading-relaxed text-gray-400 font-light">
            Mapping items in advance reduces decision-fatigue. Aurelius urges creators to lock today's objectives before sleeping.
          </p>
        </div>

      </div>

    </div>
  );
};
