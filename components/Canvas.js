// components/Canvas.js
import { COLORS } from '@/constants/elements';

export default function Canvas() {
  return (
    <div 
      className="flex-1 h-full relative overflow-hidden transition-colors"
      style={{ backgroundColor: COLORS.canvas }}
    >
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
            backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
            backgroundSize: '20px 20px' 
        }}
      />

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center opacity-40">
          <h3 className="text-xl font-bold text-slate-400">Canvas Alanı</h3>
          <p className="text-sm text-slate-500">Sol menüden bir bileşen sürükleyin</p>
        </div>
      </div>
    </div>
  );
}