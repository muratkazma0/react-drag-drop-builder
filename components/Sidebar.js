import { ELEMENTS, COLORS } from '@/constants/elements';

export default function Sidebar() {
  return (
    <div 
      className="w-72 h-full flex flex-col border-r border-gray-200 shadow-sm z-10"
      style={{ backgroundColor: COLORS.sidebar }} 
    >
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-lg font-semibold text-white">Page Builder</h2>
        <p className="text-xs text-gray-400 mt-1">Bileşenleri sürükleyin</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {Object.values(ELEMENTS).map((item) => (
          <div
            key={item.type}
            draggable={true} 
            className="flex items-center p-3 rounded-lg cursor-grab transition-all hover:scale-102 hover:shadow-md active:cursor-grabbing group"
            style={{ backgroundColor: '#334155' }}
          >
            <div className="w-8 h-8 rounded bg-blue-500/20 flex items-center justify-center text-blue-400 mr-3 group-hover:bg-blue-500 group-hover:text-white transition-colors">
              <span className="font-bold text-xs">{item.name[0]}</span>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-200">{item.name}</h3>
              <p className="text-[10px] text-gray-400">
                {item.width} x {item.height}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 text-center border-t border-gray-700">
        <p className="text-[10px] text-gray-500">Native Drag & Drop</p>
        <p className="text-[10px] text-gray-200">created by <a href="https://muratkazma.com" target="_blank">Murat Kazma</a></p>
      </div>
    </div>
  );
}