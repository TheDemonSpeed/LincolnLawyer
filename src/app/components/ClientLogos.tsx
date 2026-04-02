import { motion } from 'motion/react';
import { useInView } from './hooks/useInView';

const clients = [
  'Fortune 500 Corporation',
  'Tech Innovators Ltd',
  'Global Finance Group',
  'Healthcare Partners',
  'Energy Solutions Inc',
  'Retail Ventures'
];

export function ClientLogos() {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-16 bg-white border-y border-gray-200">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gray-600 font-medium mb-2">Trusted by Leading Organizations</p>
          <h3 className="text-2xl font-semibold" style={{ color: 'var(--navy-blue)' }}>
            Our Clients
          </h3>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {clients.map((client, index) => (
            <motion.div
              key={client}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="h-20 flex items-center justify-center p-4 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                <div className="w-full">
                  <div 
                    className="h-12 w-12 mx-auto rounded-full mb-2"
                    style={{ background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-magenta))' }}
                  />
                  <p className="text-xs text-gray-500 font-medium line-clamp-2">{client}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
