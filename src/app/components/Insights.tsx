import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useInView } from './hooks/useInView';

const insights = [
  {
    category: 'Article',
    title: 'Navigating Corporate Governance in 2026',
    author: 'Sarah McKenzie, Partner',
    image: 'https://images.unsplash.com/photo-1758518731706-be5d5230e5a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBidXNpbmVzcyUyMG1lZXRpbmd8ZW58MXx8fHwxNzc1MDY2NDQ2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'var(--accent-cyan)'
  },
  {
    category: 'Podcast',
    title: 'The Future of Employment Law',
    author: 'James Robertson, Senior Associate',
    image: 'https://images.unsplash.com/photo-1627667050609-d4ba6483a368?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb2RjYXN0JTIwcmVjb3JkaW5nJTIwc3R1ZGlvfGVufDF8fHx8MTc3NTAwMzU2OHww&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'var(--accent-magenta)'
  },
  {
    category: 'Webinar',
    title: 'Real Estate Investment Trends',
    author: 'Emma Watson, Partner',
    image: 'https://images.unsplash.com/photo-1694702740570-0a31ee1525c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBidWlsZGluZ3xlbnwxfHx8fDE3NzQ5NjU4NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'var(--accent-yellow)'
  },
  {
    category: 'Article',
    title: 'Digital Assets and Intellectual Property',
    author: 'Michael Chen, Partner',
    image: 'https://images.unsplash.com/photo-1611648694931-1aeda329f9da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwdGVjaG5vbG9neSUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NzUwNjkzMzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'var(--accent-cyan)'
  },
  {
    category: 'Case Study',
    title: 'Successful M&A Transaction',
    author: 'Laura Davidson, Partner',
    image: 'https://images.unsplash.com/photo-1745847768380-2caeadbb3b71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGhhbmRzaGFrZSUyMHBhcnRuZXJzaGlwfGVufDF8fHx8MTc3NTA0Mjc5OHww&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'var(--accent-magenta)'
  },
  {
    category: 'Article',
    title: 'ESG Compliance Framework',
    author: 'Robert Thompson, Senior Counsel',
    image: 'https://images.unsplash.com/photo-1741118843309-bbfe149f7b9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGdyZWVuJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzc0OTY5NjQyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    color: 'var(--accent-yellow)'
  }
];

export function Insights() {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <section id="insights" ref={ref} className="py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: 'var(--navy-blue)' }}>
            Insights & Knowledge
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay informed with our latest thinking on legal trends and developments
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {insights.map((insight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <a href="#" className="group block bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300">
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={insight.image}
                    alt={insight.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Category Badge */}
                  <div 
                    className="absolute top-4 left-4 px-4 py-2 rounded-full text-white text-sm font-medium"
                    style={{ backgroundColor: insight.color }}
                  >
                    {insight.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-[var(--accent-cyan)] transition-colors duration-200" style={{ color: 'var(--navy-blue)' }}>
                    {insight.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm mb-4">
                    {insight.author}
                  </p>

                  <div className="flex items-center text-sm font-medium group-hover:translate-x-2 transition-transform duration-300" style={{ color: insight.color }}>
                    Read more
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </div>
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="#all-insights"
            className="inline-flex items-center px-8 py-4 bg-[var(--navy-blue)] text-white rounded-full hover:bg-[var(--accent-cyan)] transition-all duration-300"
          >
            View All Insights
            <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}