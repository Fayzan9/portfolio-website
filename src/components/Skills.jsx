import { motion } from 'framer-motion'

export default function Skills() {
  const skillCategories = [
    {
      category: 'Machine Learning',
      skills: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'XGBoost', 'LightGBM'],
      color: 'bg-primary-500',
    },
    {
      category: 'Deep Learning',
      skills: ['CNNs', 'RNNs', 'Transformers', 'GANs', 'Autoencoders'],
      color: 'bg-blue-500',
    },
    {
      category: 'NLP & LLMs',
      skills: ['BERT', 'GPT', 'Hugging Face', 'NLTK', 'SpaCy'],
      color: 'bg-cyan-500',
    },
    {
      category: 'Data Science',
      skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Plotly'],
      color: 'bg-emerald-500',
    },
    {
      category: 'Cloud & Deployment',
      skills: ['AWS', 'Google Cloud', 'Docker', 'Kubernetes', 'FastAPI'],
      color: 'bg-teal-500',
    },
    {
      category: 'Programming Languages',
      skills: ['Python', 'JavaScript', 'SQL', 'R', 'Bash'],
      color: 'bg-purple-500',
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
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="skills" className="py-20">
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
            <span className="text-gradient">Technical Expertise</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Proficient in a diverse range of tools and technologies across the ML/AI stack
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
              className="card-glass"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                <h3 className="text-lg font-bold text-white">{category.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <motion.span
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className={`px-3 py-1.5 text-sm rounded-lg bg-white/10 text-gray-200 border border-white/20 hover:border-primary-500/50 hover:bg-primary-500/10 transition-all cursor-default`}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16"
        >
          {[
            { label: 'Projects Completed', value: '50+' },
            { label: 'ML Models Deployed', value: '30+' },
            { label: 'Years Experience', value: '5+' },
            { label: 'Success Rate', value: '98%' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="card-glass text-center"
            >
              <div className="text-2xl md:text-3xl font-bold text-primary-400 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-300 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
