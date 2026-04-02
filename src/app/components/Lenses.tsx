import { motion } from 'motion/react';

export function Lenses() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Cyan Lens */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.5, scale: 1 }}
        transition={{ duration: 2, ease: 'easeOut' }}
        className="absolute w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, var(--lens-cyan) 0%, transparent 70%)',
          mixBlendMode: 'multiply',
          top: '10%',
          left: '5%',
        }}
      />
      
      {/* Magenta Lens */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.5, scale: 1 }}
        transition={{ duration: 2, delay: 0.2, ease: 'easeOut' }}
        className="absolute w-[700px] h-[700px] rounded-full"
        style={{
          background: 'radial-gradient(circle, var(--lens-magenta) 0%, transparent 70%)',
          mixBlendMode: 'multiply',
          top: '15%',
          right: '10%',
        }}
      />
      
      {/* Yellow Lens */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.5, scale: 1 }}
        transition={{ duration: 2, delay: 0.4, ease: 'easeOut' }}
        className="absolute w-[500px] h-[500px] rounded-full"
        style={{
          background: 'radial-gradient(circle, var(--lens-yellow) 0%, transparent 70%)',
          mixBlendMode: 'multiply',
          top: '40%',
          left: '15%',
        }}
      />
    </div>
  );
}