import { motion } from 'motion/react';
import { ArrowRight, Briefcase, Scale, Users, Building, TrendingUp, FileText } from 'lucide-react';
import { useInView } from './hooks/useInView';

const services = [
  {
    icon: Briefcase,
    title: 'Corporate',
    description: 'Strategic advice on mergers, acquisitions, and corporate governance.',
    color: 'var(--accent-cyan)'
  },
  {
    icon: Scale,
    title: 'Dispute Resolution',
    description: 'Expert representation in litigation, arbitration, and mediation.',
    color: 'var(--accent-magenta)'
  },
  {
    icon: Users,
    title: 'Employment',
    description: 'Comprehensive employment law services for businesses and individuals.',
    color: 'var(--accent-yellow)'
  },
  {
    icon: Building,
    title: 'Real Estate',
    description: 'Full-service property law expertise for commercial and residential clients.',
    color: 'var(--accent-cyan)'
  },
  {
    icon: TrendingUp,
    title: 'Banking & Finance',
    description: 'Sophisticated financial and banking law solutions.',
    color: 'var(--accent-magenta)'
  },
  {
    icon: FileText,
    title: 'Intellectual Property',
    description: 'Protection and enforcement of your intellectual property rights.',
    color: 'var(--accent-yellow)'
  }
];

export function Services() {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <section id="services" ref={ref} className="py-24 bg-gray-50">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: 'var(--navy-blue)' }}>
            Explore Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive legal expertise across multiple practice areas
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="group bg-white rounded-2xl p-8 h-full hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden">
                  {/* Background gradient on hover */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                    style={{ background: `linear-gradient(135deg, ${service.color}, transparent)` }}
                  />

                  <div className="relative z-10">
                    <div 
                      className="w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `${service.color}20` }}
                    >
                      <Icon className="w-8 h-8" style={{ color: service.color }} />
                    </div>

                    <h3 className="text-2xl font-semibold mb-4" style={{ color: 'var(--navy-blue)' }}>
                      {service.title}
                    </h3>

                    <p className="text-gray-600 mb-6">
                      {service.description}
                    </p>

                    <div className="flex items-center text-sm font-medium group-hover:translate-x-2 transition-transform duration-300" style={{ color: service.color }}>
                      Learn more
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="#all-services"
            className="inline-flex items-center px-8 py-4 bg-[var(--navy-blue)] text-white rounded-full hover:bg-[var(--accent-cyan)] transition-all duration-300"
          >
            View All Services
            <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
