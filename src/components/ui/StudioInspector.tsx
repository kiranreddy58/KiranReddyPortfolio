import { useState } from 'react';
import { Shield, Activity, ChevronDown, ChevronUp, Layers, CheckCircle } from 'lucide-react';
import { sound } from '../../utils/sound';

interface StudioInspectorProps {
  scrollProgress: number;
  activeSection: string;
  isDocked: boolean;
  useGlbAvatar: boolean;
  useGlbCap: boolean;
  onToggleGlbAvatar: (val: boolean) => void;
  onToggleGlbCap: (val: boolean) => void;
  mouse: { x: number; y: number };
}

export function StudioInspector({
  scrollProgress,
  activeSection,
  isDocked,
  useGlbAvatar,
  useGlbCap,
  onToggleGlbAvatar,
  onToggleGlbCap,
  mouse,
}: StudioInspectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    sound.playClick();
    setIsOpen(!isOpen);
  };

  const getCapStateBadge = () => {
    if (isDocked && scrollProgress < 0.2) {
      return { text: 'DOCKED (HOME)', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30' };
    }
    if (isDocked && scrollProgress >= 0.9) {
      return { text: 'DOCKED (LANDED)', color: 'text-accent-blue bg-accent-blue/10 border-accent-blue/30' };
    }
    if (scrollProgress >= 0.84 && scrollProgress < 0.94) {
      return { text: 'CAMERA ZOOM', color: 'text-amber-400 bg-amber-500/10 border-amber-500/30' };
    }
    return { text: 'TRAVELLING', color: 'text-sky-400 bg-sky-500/10 border-sky-500/30' };
  };

  const capBadge = getCapStateBadge();

  return (
    <div className="fixed bottom-6 right-6 z-50 select-none">
      {/* Collapsed Pill Button */}
      {!isOpen && (
        <button
          onClick={toggleOpen}
          className="group flex items-center space-x-3 px-3.5 py-2 rounded-full glass-panel-glow border border-surface-border hover:border-accent-blue/50 transition-all duration-300 shadow-glow-subtle cursor-pointer"
          title="Open 3D Engine Diagnostics"
        >
          <div className="relative flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-accent-blue animate-ping absolute" />
            <span className="w-2 h-2 rounded-full bg-accent-blue" />
          </div>
          <span className="text-xs font-mono tracking-wider text-neutral-300 uppercase">
            3D ENGINE // {activeSection}
          </span>
          <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${capBadge.color}`}>
            CAP: {capBadge.text}
          </span>
          <ChevronUp className="w-3.5 h-3.5 text-neutral-400 group-hover:text-white transition-colors" />
        </button>
      )}

      {/* Expanded Studio HUD Panel */}
      {isOpen && (
        <div className="w-80 rounded-2xl glass-panel-glow border border-white/10 p-4 shadow-2xl backdrop-blur-2xl transition-all duration-300 animate-in fade-in slide-in-from-bottom-2">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
            <div className="flex items-center space-x-2">
              <Activity className="w-4 h-4 text-accent-blue" />
              <span className="text-xs font-semibold tracking-wider font-mono uppercase text-white">
                3D Avatar & Cap Studio
              </span>
            </div>
            <button
              onClick={toggleOpen}
              className="p-1 rounded-lg hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* Telemetry Grid */}
          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono mb-3">
            <div className="bg-charcoal/80 rounded-lg p-2 border border-white/5">
              <span className="text-neutral-500 block text-[9px] uppercase">Scroll Pos</span>
              <span className="text-white font-medium">{(scrollProgress * 100).toFixed(1)}%</span>
            </div>
            <div className="bg-charcoal/80 rounded-lg p-2 border border-white/5">
              <span className="text-neutral-500 block text-[9px] uppercase">Active Section</span>
              <span className="text-accent-blue-bright uppercase font-medium">{activeSection}</span>
            </div>
            <div className="bg-charcoal/80 rounded-lg p-2 border border-white/5">
              <span className="text-neutral-500 block text-[9px] uppercase">Mouse Gaze</span>
              <span className="text-neutral-300">
                X:{mouse.x.toFixed(2)} Y:{mouse.y.toFixed(2)}
              </span>
            </div>
            <div className="bg-charcoal/80 rounded-lg p-2 border border-white/5">
              <span className="text-neutral-500 block text-[9px] uppercase">Cap State</span>
              <span className={isDocked ? 'text-emerald-400 font-medium' : 'text-sky-400 font-medium'}>
                {capBadge.text}
              </span>
            </div>
          </div>

          {/* Model Pipeline Switcher */}
          <div className="space-y-2 mb-3 pt-2 border-t border-white/5">
            <div className="flex items-center justify-between text-xs text-neutral-300">
              <span className="flex items-center space-x-1.5">
                <Layers className="w-3.5 h-3.5 text-neutral-400" />
                <span>Avatar Pipeline</span>
              </span>
              <button
                onClick={() => {
                  sound.playClick();
                  onToggleGlbAvatar(!useGlbAvatar);
                }}
                className={`text-[10px] font-mono px-2.5 py-1 rounded-md border transition-all cursor-pointer ${
                  useGlbAvatar
                    ? 'bg-accent-blue/20 border-accent-blue text-accent-blue-bright'
                    : 'bg-white/5 border-white/10 text-neutral-300 hover:border-white/20'
                }`}
              >
                {useGlbAvatar ? 'GLB File' : 'Procedural Likeness'}
              </button>
            </div>

            <div className="flex items-center justify-between text-xs text-neutral-300">
              <span className="flex items-center space-x-1.5">
                <Shield className="w-3.5 h-3.5 text-neutral-400" />
                <span>ROG Cap Pipeline</span>
              </span>
              <button
                onClick={() => {
                  sound.playClick();
                  onToggleGlbCap(!useGlbCap);
                }}
                className={`text-[10px] font-mono px-2.5 py-1 rounded-md border transition-all cursor-pointer ${
                  useGlbCap
                    ? 'bg-accent-blue/20 border-accent-blue text-accent-blue-bright'
                    : 'bg-white/5 border-white/10 text-neutral-300 hover:border-white/20'
                }`}
              >
                {useGlbCap ? 'GLB Model' : 'Procedural Cap'}
              </button>
            </div>
          </div>

          {/* Reference Image Comparison Link */}
          <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5 text-[10px] text-neutral-400 space-y-1">
            <div className="flex items-center space-x-1.5 text-neutral-200">
              <CheckCircle className="w-3 h-3 text-emerald-400" />
              <span className="font-medium">Character Reference Calibrated</span>
            </div>
            <p className="leading-relaxed">
              Warm skin, almond eyes, short fade haircut, midnight navy ROG cap & hoodie with silver aglets.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
