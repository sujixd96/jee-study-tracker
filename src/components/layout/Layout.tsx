import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import { motion } from 'framer-motion';

export default function Layout() {
  return (
    <div className="flex min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      {/* Ambient gradient orbs */}
      <div
        className="fixed pointer-events-none"
        style={{
          width: 500,
          height: 500,
          background: 'radial-gradient(circle, rgba(36,208,242,0.2) 0%, transparent 70%)',
          filter: 'blur(100px)',
          top: '-10%',
          left: '-5%',
          zIndex: 0,
          animation: 'drift-1 25s linear infinite, pulse 15s ease-in-out infinite',
        }}
      />
      <div
        className="fixed pointer-events-none"
        style={{
          width: 400,
          height: 400,
          background: 'radial-gradient(circle, rgba(68,140,252,0.2) 0%, transparent 70%)',
          filter: 'blur(100px)',
          top: '40%',
          right: '-5%',
          zIndex: 0,
          animation: 'drift-2 30s linear infinite, pulse 18s ease-in-out infinite',
        }}
      />
      <div
        className="fixed pointer-events-none"
        style={{
          width: 450,
          height: 450,
          background: 'radial-gradient(circle, rgba(146,118,255,0.15) 0%, transparent 70%)',
          filter: 'blur(100px)',
          bottom: '-5%',
          left: '20%',
          zIndex: 0,
          animation: 'drift-3 22s linear infinite, pulse 20s ease-in-out infinite',
        }}
      />

      <Sidebar />
      <div className="flex-1 flex flex-col min-h-screen relative z-10">
        <TopBar />
        <motion.main
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 p-6 lg:p-8 overflow-auto"
        >
          <Outlet />
        </motion.main>
      </div>
    </div>
  );
}
