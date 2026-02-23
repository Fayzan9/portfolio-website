import { motion } from 'framer-motion'

export default function Projects() {
  const projects = [
    {
      title: 'AI-Powered Recommendation Engine',
      description: 'Built a collaborative filtering recommendation system using PyTorch and FastAPI with 94% accuracy.',
      tags: ['Python', 'PyTorch', 'ML', 'FastAPI'],
      gradient: 'from-primary-600 to-blue-600',
      icon: '🤖',
    },
    {
      title: 'Natural Language Processing Chat',
      description: 'Developed a conversational AI using transformer models and BERT, deployed on AWS Lambda.',
      tags: ['NLP', 'BERT', 'Transformers', 'AWS'],
      gradient: 'from-blue-600 to-cyan-600',
      icon: '💬',
    },
    {
      title: 'Computer Vision Object Detection',
      description: 'Created real-time object detection system using YOLOv8 with edge deployment capabilities.',
      tags: ['OpenCV', 'YOLO', 'TensorFlow', 'Edge'],
      gradient: 'from-cyan-600 to-teal-600',
      icon: '👁️',
    },
    {
      title: 'Time Series Forecasting',
      description: 'LSTM and attention mechanisms for stock market prediction with 89% directional accuracy.',
      tags: ['LSTM', 'Time Series', 'TensorFlow', 'Analytics'],
      gradient: 'from-teal-600 to-emerald-600',
      icon: '📈',
    },
    {
      title: 'Anomaly Detection System',
      description: 'Unsupervised learning pipeline for detecting network anomalies in enterprise systems.',
      tags: ['Isolation Forest', 'Autoencoders', 'Scikit-learn'],
      gradient: 'from-emerald-600 to-green-600',
      icon: '🔍',
    },
    {
      title: 'Neural Network Optimization',
      description: 'Implemented advanced optimization techniques including quantization and pruning for mobile deployment.',
      tags: ['TensorFlow Lite', 'Optimization', 'Mobile ML'],
      gradient: 'from-green-600 to-primary-600',
      icon: '⚡',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="projects" className="py-20">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Featured Projects</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Showcasing my expertise in machine learning, deep learning, and AI solutions
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="group relative"
            >
              {/* Card */}
              <div className="card-glass h-full flex flex-col overflow-hidden">
                {/* Icon and title area */}
                <div className={`h-24 bg-gradient-to-br ${project.gradient} flex items-center justify-center mb-4 rounded-lg`}>
                  <span className="text-5xl">{project.icon}</span>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-sm mb-4 flex-grow">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs bg-primary-500/20 text-primary-300 rounded-full border border-primary-500/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-br from-primary-600/10 to-transparent pointer-events-none"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View More CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary"
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
