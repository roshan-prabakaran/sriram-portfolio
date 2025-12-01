"use client"

import { motion } from "framer-motion"

export default function About() {
  return (
    <section id="about" className="py-20 px-4 bg-gradient-to-b from-black to-blue-900/10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4 text-gray-300">
              <p className="text-lg leading-relaxed">
                Innovative Full Stack Java Developer with a Master’s in Software and Data Science, blending strong backend expertise
                  with modern front-end frameworks to deliver scalable, user-centric applications. Currently pursuing a B.Tech in Artificial Intelligence and Data Science (2nd year),
                  I bring a unique mix of academic depth and practical development experience. Skilled in designing end-to-end solutions, integrating data-driven insights, and collaborating across
                  teams to drive impactful results. Passionate about continuous learning, problem-solving, and applying AI-driven approaches to real-world challenges.
              </p>
              <p className="text-lg leading-relaxed">
                As a student developer and freelancer, I'm constantly learning and pushing my skills to create solutions
                that look great and perform exceptionally well.
              </p>
              <p className="text-lg leading-relaxed">
                I have experience developing software across various settings, from startups to established companies,
                and I'm committed to delivering excellence in every project.
              </p>

              <p className="text-lg leading-relaxed">
                I Have Completed a Data science Internship nAt VCODEZ, chennai and DIPLOMA in MASTER IN SOFTWARE AND DATA SCIENCE in Apollo computer education at Avadi.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 p-8 rounded-lg border border-blue-500/20"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-blue-400 rounded-full" />
                  <span>Full-stack web development</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-blue-400 rounded-full" />
                  <span>JAVA developer</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-blue-400 rounded-full" />
                  <span>Backend Worker</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-blue-400 rounded-full" />
                  <span>Data Engineer </span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
