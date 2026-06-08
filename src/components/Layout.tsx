import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { AnimatedBackground } from './AnimatedBackground';
import { Particles } from './Particles';
import { CursorGlow } from './CursorGlow';
import ScrollToTop from './ScrollToTop';

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen font-sans text-gray-900 bg-[#F7F7F7] relative">
      <CursorGlow />
      <ScrollToTop />
      <div className="fixed inset-0 pointer-events-none z-[-1]">
        <AnimatedBackground />
        <Particles />
      </div>
      <Navbar />
      <main className="flex-grow z-10 relative">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
