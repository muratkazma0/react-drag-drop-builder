import Sidebar from '@/components/Sidebar';
import Canvas from '@/components/Canvas';

export default function Home() {
  return (
    <main className="flex h-screen w-full overflow-hidden font-sans">
      <Sidebar />
      <Canvas />
    </main>
  );
}