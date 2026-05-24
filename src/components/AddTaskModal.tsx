import React, { useState } from 'react';
import { X, Calendar, PlusCircle, MinusCircle, ArrowRight } from 'lucide-react';
import { Folder, PriorityIntensity, Task } from '../types';

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  folders: Folder[];
  onAddTask: (taskData: Omit<Task, 'id' | 'createdAt' | 'completed'>) => void;
  id?: string;
}

export const AddTaskModal: React.FC<AddTaskModalProps> = ({
  isOpen,
  onClose,
  folders,
  onAddTask,
  id = 'add-task-modal'
}) => {
  if (!isOpen) return null;

  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [folderId, setFolderId] = useState(folders[0]?.id || '');
  const [priority, setPriority] = useState<PriorityIntensity>('Medium');
  const [duration, setDuration] = useState(45);
  const [recurring, setRecurring] = useState(false);
  const [deadline, setDeadline] = useState('Today, 18:00');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddTask({
      title: title.trim(),
      notes: notes.trim() ? notes.trim() : undefined,
      folderId,
      priority,
      duration,
      recurring,
      deadline
    });

    // Reset values & close
    setTitle('');
    setNotes('');
    setPriority('Medium');
    setDuration(45);
    setRecurring(false);
    onClose();
  };

  const handlePrioritySelect = (level: PriorityIntensity) => {
    setPriority(level);
  };

  const incrementDuration = () => {
    setDuration(prev => Math.min(prev + 15, 240));
  };

  const decrementDuration = () => {
    setDuration(prev => Math.max(prev - 15, 15));
  };

  return (
    <div 
      id={id}
      className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-[8px] transition-all duration-300 animate-in fade-in"
    >
      <div className="glass-panel glow-violet w-full max-w-[440px] bg-[#121212]/95 rounded-[30px] border border-white/5 flex flex-col overflow-hidden max-h-[85%] animate-in zoom-in duration-200 shadow-2xl">
        
        {/* Header */}
        <div className="px-6 pt-6 pb-4 flex justify-between items-start border-b border-white/5">
          <div>
            <span className="text-[#a855f7] font-semibold text-[9px] tracking-widest block mb-0.5 uppercase font-mono">
              NEW OBJECTIVE
            </span>
            <h2 className="font-sans font-semibold text-base text-gray-100">
              Define High-Value Task
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors p-1.5 rounded-full hover:bg-white/5 cursor-pointer"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 flex-1 select-none">
          
          {/* Main Title Input */}
          <div className="space-y-1">
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-[16px] font-medium text-white placeholder:text-gray-600 p-0"
              placeholder="What needs to be established?"
              autoFocus
            />
            <div className="h-[1px] w-full bg-gradient-to-r from-[#6366F1] via-white/10 to-transparent opacity-60"></div>
          </div>

          {/* Description / Notes info box */}
          <div className="space-y-1.5">
            <label className="text-[9px] font-mono tracking-widest text-gray-400/60 uppercase block">
              NOTES & CONTEXT
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-[#1A1A1A] rounded-xl border border-white/5 focus:border-[#6366F1]/50 focus:ring-1 focus:ring-[#6366F1]/20 text-xs text-gray-200 px-3 py-2.5 min-h-[75px] resize-none transition-all placeholder:text-gray-600 outline-none"
              placeholder="Add supporting details or sub-steps..."
            />
          </div>

          {/* Core Configuration grid */}
          <div className="grid grid-cols-2 gap-4">
            
            {/* System select dropdown */}
            <div className="space-y-1.5">
              <label className="text-[9px] font-mono tracking-widest text-gray-400/60 uppercase block">
                SYSTEM ARCHIVE
              </label>
              <select
                value={folderId}
                onChange={(e) => setFolderId(e.target.value)}
                className="w-full bg-[#1A1A1A] text-xs rounded-xl border border-white/5 focus:border-[#6366F1]/50 focus:ring-1 focus:ring-[#6366F1]/20 p-2.5 text-gray-200 cursor-pointer outline-none"
              >
                {folders.map((f) => (
                  <option key={f.id} value={f.id} className="bg-[#121212] text-gray-200 text-xs">
                    {f.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Target deadline */}
            <div className="space-y-1.5">
              <label className="text-[9px] font-mono tracking-widest text-gray-400/60 uppercase block">
                TARGET DEADLINE
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full bg-[#1A1A1A] text-xs rounded-xl border border-white/5 focus:border-[#6366F1]/50 focus:ring-1 focus:ring-[#6366F1]/20 p-2.5 pr-8 text-gray-200 outline-none"
                  placeholder="Today, 18:00"
                />
                <Calendar className="w-3.5 h-3.5 text-[#6366F1] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

          </div>

          {/* Priority toggles */}
          <div className="space-y-1.5">
            <label className="text-[9px] font-mono tracking-widest text-gray-400/60 uppercase block">
              PRIORITY INTENSITY
            </label>
            <div className="flex flex-wrap gap-2">
              {(['Low', 'Medium', 'High', 'Urgent'] as PriorityIntensity[]).map((level) => {
                const isActive = priority === level;
                let activeStyle = '';
                let dotColor = '';

                switch (level) {
                  case 'Low':
                    activeStyle = isActive ? 'border-blue-500/40 bg-blue-500/10 text-blue-400' : 'border-white/5 bg-[#1A1A1A] text-gray-400 hover:bg-white/5';
                    dotColor = 'bg-blue-400';
                    break;
                  case 'Medium':
                    activeStyle = isActive ? 'border-green-500/40 bg-green-500/10 text-green-400' : 'border-white/5 bg-[#1A1A1A] text-gray-400 hover:bg-white/5';
                    dotColor = 'bg-green-400';
                    break;
                  case 'High':
                    activeStyle = isActive ? 'border-orange-500/40 bg-orange-500/10 text-orange-400' : 'border-white/5 bg-[#1A1A1A] text-gray-400 hover:bg-white/5';
                    dotColor = 'bg-orange-400';
                    break;
                  case 'Urgent':
                    activeStyle = isActive ? 'border-red-500/40 bg-red-500/15 text-red-400 font-semibold shadow-[0_0_8px_rgba(239,68,68,0.2)]' : 'border-white/5 bg-[#1A1A1A] text-gray-400 hover:bg-white/5';
                    dotColor = 'bg-red-400 animate-pulse';
                    break;
                }

                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => handlePrioritySelect(level)}
                    className={`${activeStyle} px-3 py-1.5 rounded-full border text-[11px] font-medium transition-all duration-200 flex items-center gap-1.5 cursor-pointer`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
                    {level}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Steppers + Recurring Footer block */}
          <div className="pt-4 border-t border-white/5 flex items-center justify-between gap-4">
            
            {/* Focus Duration timer select */}
            <div className="flex flex-col">
              <span className="text-[9px] font-mono font-medium text-gray-400/50 tracking-widest uppercase">
                FOCUS DURATION
              </span>
              <div className="flex items-center gap-2 mt-1">
                <button
                  type="button"
                  onClick={decrementDuration}
                  className="text-[#6366F1] hover:text-[#a855f7] transition-colors cursor-pointer"
                >
                  <MinusCircle className="w-4 h-4" />
                </button>
                <span className="font-mono text-xs font-semibold text-gray-200">{duration}m</span>
                <button
                  type="button"
                  onClick={incrementDuration}
                  className="text-[#6366F1] hover:text-[#a855f7] transition-colors cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Recurring toggle switch */}
            <div className="flex items-center gap-2.5">
              <div className="flex flex-col text-right">
                <span className="text-[9px] font-mono font-medium text-gray-400/50 tracking-widest uppercase">
                  RECURRING
                </span>
                <span className="text-[10px] text-gray-400/80">
                  {recurring ? 'Daily Loop' : 'Single Run'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setRecurring(!recurring)}
                className={`w-9 h-5 rounded-full relative transition-all duration-300 cursor-pointer ${
                  recurring ? 'bg-[#6366F1]' : 'bg-[#1A1A1A] border border-white/5'
                }`}
              >
                <span 
                  className={`absolute top-[3px] w-3 h-3 rounded-full transition-all duration-300 ${
                    recurring 
                      ? 'left-[22px] bg-white' 
                      : 'left-[4px] bg-gray-500'
                  }`}
                />
              </button>
            </div>

          </div>

          {/* Action Row */}
          <div className="pt-4 flex items-center justify-end gap-3 border-t border-white/5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full text-xs font-semibold text-gray-400 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1.5 bg-[#6366F1] text-white px-5 py-2.5 rounded-full font-semibold text-xs active:scale-95 hover:scale-[1.02] shadow-[0_4px_15px_rgba(99,102,241,0.35)] hover:shadow-[0_4px_22px_rgba(99,102,241,0.5)] transition-all cursor-pointer border border-[#8183f4]/20"
            >
              Establish Task
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
