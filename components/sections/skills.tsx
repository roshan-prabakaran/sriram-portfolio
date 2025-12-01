"use client"

import { motion } from "framer-motion"
import { FaReact, FaNode, FaPython, FaDatabase, FaJava } from "react-icons/fa"
import { SiTypescript, SiTailwindcss, SiNextdotjs } from "react-icons/si"

export default function Skills() {
  const skills = [
    { icon: SiNextdotjs, name: "Next.js", color: "text-white" },
    { icon: FaReact, name: "React", color: "text-blue-400" },
    { icon: SiTypescript, name: "TypeScript", color: "text-blue-600" },
    { icon: SiTailwindcss, name: "Tailwind CSS", color: "text-cyan-400" },
    { icon: FaNode, name: "Node.js", color: "text-green-500" },
    { icon: FaDatabase, name: "Databases", color: "text-orange-400" },
    { icon: FaPython, name: "Python", color: "text-yellow-500" },
    { icon: FaJava, name: "Java", color: "text-orange-500" },,
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="skills" className="py-20 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-16 text-center"
        >
          Skills & Technologies
        </motion.h2>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skills.map((skill) => {
            const IconComponent = skill.icon
            return (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="flex flex-col items-center gap-3 p-6 bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors border border-gray-800 hover:border-blue-500/50"
              >
                <IconComponent className={`text-4xl ${skill.color}`} />
                <span className="text-gray-300 font-semibold">{skill.name}</span>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
