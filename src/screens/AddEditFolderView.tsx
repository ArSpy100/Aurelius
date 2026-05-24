import React, { useState, useEffect } from 'react';
import { ArrowLeft, Check, Layers, Flame, Terminal, Compass, Brain, Briefcase, Heart, BookOpen, Target, Cpu } from 'lucide-react';
import { Folder } from '../types';

interface AddEditFolderViewProps {
  folder?: Folder | null; // If provided, we are editing; otherwise, creating
  onBack: () => void;
  onSave: (folderData: { id?: string; name: string; color: string; icon: string }) => void;
  id?: string;
}

const PRESET_COLORS = [
  { hex: '#6366F1', name: 'Indigo System' },
  { hex: '#10B981', name: 'Emerald Flux' },
  { hex: '#F43F5E', name: 'Crimson Core' },
  { hex: '#F59E0B', name: 'Amber Glow' },
  { hex: '#A855F7', name: 'Violet Sanctuary' },
  { hex: '#0EA5E9', name: 'Sky Vector' },
  { hex: '#FF453A', name: 'Solar Apex' }
];

const PRESET_ICONS = [
  { name: 'Layers', component: Layers, desc: 'Dimensional Modules' },
  { name: 'Flame', component: Flame, desc: 'High Intensity State' },
  { name: 'Terminal', component: Terminal, desc: 'Engineering & Syntax' },
  { name: 'Compass', component: Compass, desc: 'Orienteering / Sanctuary' },
  { name: 'Brain', component: Brain, desc: 'Intellectual Archiving' },
  { name: 'Briefcase', component: Briefcase, desc: 'Professional Targets' },
  { name: 'Heart', component: Heart, desc: 'Physiological Well-being' },
  { name: 'BookOpen', component: BookOpen, desc: 'Acquisition & Research' },
  { name: 'Target', component: Target, desc: 'Accuracy & Operations' },
  { name: 'Cpu', component: Cpu, desc: 'Logic & Computation' }
];

export const AddEditFolderView: React.FC<AddEditFolderViewProps> = ({
  folder = null,
  onBack,
  onSave,
  id = 'add-edit-folder-view'
}) => {
  const isEditing = !!folder;
  const [name, setName] = useState('');
  const [selectedColor, setSelectedColor] = useState('#6366F1');
  const [selectedIcon, setSelectedIcon] = useState('Layers');
  const [error, setError] = useState('');

  useEffect(() => {
    if (folder) {
      setName(folder.name);
      setSelectedColor(folder.color);
      setSelectedIcon(folder.icon);
    } else {
      setName('');
      setSelectedColor('#6366F1');
      setSelectedIcon('Layers');
    }
    setError('');
  }, [folder]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please specify a title for this Archive node.');
      return;
    }

    if (name.length > 28) {
      setError('Archive names must be 28 characters or fewer.');
      return;
    }

    onSave({
      id: folder?.id,
      name: name.trim(),
      color: selectedColor,
      icon: selectedIcon
    });
  };

  return (
    <div id={id} className="flex-1 flex flex-col h-full bg-[#0A0A0A] text-on-background select-none">
      
      {/* Top Header Navigation */}
      <header className="px-6 pt-6 pb-4 flex items-center justify-between border-b border-white/5 bg-[#0A0A0A] z-35">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#6366F1]" />
          <span>CANCEL</span>
        </button>

        <span className="text-[9px] font-mono tracking-widest uppercase font-semibold text-gray-500">
          {isEditing ? 'RECONFIGURING...' : 'ESTABLISHING...'}
        </span>
      </header>

      {/* Main Form content */}
      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 pb-32 space-y-6 pt-4">
        
        {/* Screen Introduction */}
        <div>
          <span className="text-[9.5px] font-mono font-semibold text-[#a855f7] tracking-widest block uppercase">
            REGISTRY PARAMETERS
          </span>
          <h1 className="font-sans font-bold text-xl text-white">
            {isEditing ? 'Modify Archive System' : 'Create Archive System'}
          </h1>
          <p className="text-xs text-gray-400 font-light leading-relaxed mt-1">
            Reallocate workspace capacity and configure the identity markers of your mental subsystem.
          </p>
        </div>

        {/* Name input */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-mono tracking-widest text-gray-400/60 uppercase ml-0.5">
            ARCHIVE SYSTEM NAME
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError('');
            }}
            placeholder="e.g. Organic Chemistry, Quantum Computing"
            className="w-full bg-[#141414] text-xs rounded-xl border border-white/5 focus:border-[#6366F1]/50 focus:ring-1 focus:ring-[#6366F1]/20 px-3.5 py-3 text-white placeholder:text-gray-600 outline-none transition-all font-sans"
          />
          {error && (
            <p className="text-[10px] text-red-400 font-mono ml-0.5">
              • {error}
            </p>
          )}
        </div>

        {/* Color presets selection */}
        <div className="space-y-2.5">
          <label className="text-[10px] font-mono tracking-widest text-gray-400/60 uppercase ml-0.5 block">
            VISUAL SPECTRUM SIGNAL
          </label>
          <div className="flex flex-wrap gap-2.5">
            {PRESET_COLORS.map((col) => {
              const isSelected = selectedColor.toLowerCase() === col.hex.toLowerCase();
              return (
                <button
                  key={col.hex}
                  type="button"
                  onClick={() => setSelectedColor(col.hex)}
                  style={{ backgroundColor: col.hex }}
                  className={`w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 relative ${
                    isSelected ? 'ring-2 ring-white scale-110 shadow-[0_0_12px_rgba(255,255,255,0.3)]' : 'hover:scale-105 opacity-80'
                  }`}
                  title={col.name}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 text-black stroke-[3]" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Icon picker grid */}
        <div className="space-y-2.5">
          <label className="text-[10px] font-mono tracking-widest text-gray-400/60 uppercase ml-0.5 block">
            SYMBOLIC SHIELD / IDENTIFIER
          </label>
          <div className="grid grid-cols-5 gap-3">
            {PRESET_ICONS.map((ic) => {
              const IconComp = ic.component;
              const isSelected = selectedIcon === ic.name;
              return (
                <button
                  key={ic.name}
                  type="button"
                  onClick={() => setSelectedIcon(ic.name)}
                  style={{
                    backgroundColor: isSelected ? `${selectedColor}15` : '#141414',
                    borderColor: isSelected ? selectedColor : 'rgba(255,255,255,0.03)',
                    color: isSelected ? selectedColor : '#71717A'
                  }}
                  className="p-3.5 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all duration-300 cursor-pointer hover:border-white/10"
                  title={ic.desc}
                >
                  <IconComp className="w-5 h-5" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Complete Submit trigger */}
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 bg-[#6366F1] text-white py-3 px-4 rounded-xl text-xs font-semibold hover:scale-[1.01] active:scale-95 cursor-pointer shadow-[0_4px_15px_rgba(99,102,241,0.3)] transition-all duration-200 border border-white/5"
          style={{ backgroundColor: selectedColor, boxShadow: `0 4px 15px ${selectedColor}35` }}
        >
          <Check className="w-4 h-4 stroke-[2.5]" />
          <span>{isEditing ? 'Reconfigure Registry System' : 'Establish Registry System'}</span>
        </button>

      </form>
    </div>
  );
};
