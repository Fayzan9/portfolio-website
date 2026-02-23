import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="py-20">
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
            <span className="text-gradient">About Me</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Passionate AI/ML engineer dedicated to solving complex problems with data-driven solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm a dedicated machine learning engineer with a passion for building intelligent systems 
              that solve real-world problems. With expertise spanning across supervised learning, deep learning, 
              and NLP, I've successfully delivered multiple projects that have impacted businesses and users.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              My journey in AI/ML started with a curiosity about how machines can learn from data. 
              Since then, I've honed my skills in building scalable ML pipelines, deploying models to production, 
              and mentoring junior developers in the field.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              I believe in continuous learning and staying updated with the latest advancements in AI/ML. 
              When I'm not coding or training models, you'll find me contributing to open-source projects 
              or writing technical articles.
            </p>

            {/* Key Highlights */}
            <div className="pt-4 space-y-3">
              {[
                'Built and deployed 30+ machine learning models in production',
                'Reduced inference time by 60% through model optimization',
                'Led a team of 5 engineers on an AI-powered recommendation project',
                'Published research on efficient deep learning architectures',
              ].map((highlight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-primary-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary-400"></div>
                  </div>
                  <span className="text-gray-300">{highlight}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right side - Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              {/* Gradient background box */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-600 to-cyan-600 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-1000"></div>

              {/* Main card */}
              <div className="relative card-glass p-8 text-center">
                <div className="text-6xl mb-4">👨‍💻</div>
                <h3 className="text-2xl font-bold text-white mb-2">AI/ML Engineer</h3>
                <p className="text-primary-300 mb-6">Full-Stack Machine Learning Solutions</p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                  {[
                    { number: '10+', label: 'Years Coding' },
                    { number: '5+', label: 'ML Experience' },
                    { number: '50+', label: 'Projects' },
                  ].map((stat, index) => (
                    <div key={index}>
                      <div className="text-xl font-bold text-primary-400">{stat.number}</div>
                      <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Social Links */}
                <div className="flex justify-center gap-4 mt-6 pt-6 border-t border-white/10">
                  {['GitHub', 'LinkedIn', 'Twitter'].map((social, index) => (
                    <motion.a
                      key={index}
                      href="#"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-500/20 transition-colors"
                      title={social}
                    >
                      <span className="text-xs font-semibold">{social[0]}</span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
