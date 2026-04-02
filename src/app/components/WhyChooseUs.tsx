import { motion } from 'motion/react';
import { Award, Users2, Globe2, TrendingUp } from 'lucide-react';
import { useInView } from './hooks/useInView';

const stats = [
  {
    icon: Award,
    value: '200+',
    label: 'Years of Combined Experience',
    color: 'var(--accent-cyan)'
  },
  {
    icon: Users2,
    value: '500+',
    label: 'Legal Professionals',
    color: 'var(--accent-magenta)'
  },
  {
    icon: Globe2,
    value: '30+',
    label: 'Countries Served',
    color: 'var(--accent-yellow)'
  },
  {
    icon: TrendingUp,
    value: '98%',
    label: 'Client Satisfaction',
    color: 'var(--accent-cyan)'
  }
];

const values = [
  {
    title: 'Excellence',
    description: 'We deliver the highest standards of legal expertise and service to every client.'
  },
  {
    title: 'Innovation',
    description: 'We embrace new thinking and technology to provide cutting-edge legal solutions.'
  },
  {
    title: 'Collaboration',
    description: 'We work as partners with our clients, understanding their business and goals.'
  },
  {
    title: 'Integrity',
    description: 'We operate with the highest ethical standards and transparency in all we do.'
  }
];

export function WhyChooseUs() {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, var(--navy-blue-dark) 0%, var(--navy-blue) 100%)' }}>
      {/* Decorative Background Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-10" style={{ background: 'var(--lens-cyan)' }} />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full opacity-10" style={{ background: 'var(--lens-magenta)' }} />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose Brodies?
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            A leading law firm with a reputation for excellence, innovation, and client service
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: `${stat.color}20`, border: `2px solid ${stat.color}` }}
                >
                  <Icon className="w-8 h-8" style={{ color: stat.color }} />
                </div>
                <div className="text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-white/70">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300"
            >
              <h3 className="text-xl font-semibold text-white mb-3">
                {value.title}
              </h3>
              <p className="text-white/70 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="text-center mt-16"
        >
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-[var(--accent-cyan)] text-white rounded-full hover:bg-[var(--accent-magenta)] transition-all duration-300 transform hover:scale-105"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}
