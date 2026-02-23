import { motion } from 'framer-motion'

export default function Hero({ setActiveSection }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section id="home" className="min-h-screen flex items-center pt-20">
      <div className="section-container w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-4 py-2 rounded-full bg-primary-500/20 border border-primary-500/50 text-primary-300 text-sm font-medium">
              ✨ Welcome to My ML Portfolio
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="text-gradient">AI & Machine Learning</span>
            <br />
            <span className="text-white">Engineer & Innovator</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            Transforming data into insights through cutting-edge machine learning solutions. 
            Specializing in deep learning, NLP, and computer vision with a passion for solving 
            real-world problems.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(14, 165, 233, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setActiveSection('projects')
                document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })
              }}
              className="btn-primary"
            >
              View My Projects
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setActiveSection('contact')
                document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })
              }}
              className="btn-secondary"
            >
              Get in Touch
            </motion.button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex justify-center"
          >
            <div className="w-6 h-10 border border-primary-500 rounded-full flex items-center justify-center">
              <div className="w-1 h-2 bg-primary-500 rounded-full animate-pulse"></div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
