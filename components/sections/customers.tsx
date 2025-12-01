"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

export default function Customers() {
  const Customers = [
    {
      name: "Iniyavan",
      role: "Cashier",
      company: "Ganesan Stores",
      content: "Exceptional work! The developer delivered ahead of schedule and the code quality was outstanding.",
      rating: 5,
    },
    {
      name: "Harishma",
      role: "owner",
      company: "Atlas Cycles",
      content: "Amazing attention to detail and responsive communication throughout the entire project.",
      rating: 5,
    },
    {
      name: "Kishore",
      role: "Logistics head",
      company: "SaaS Company",
      content: "Transformed our vision into reality. The performance improvements were significant.",
      rating: 5,
    },
  ]

  return (
    <section id="testimonials" className="py-20 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-16 text-center"
        >
          Happy Customers
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {Customers.map((Customers, idx) => (
            <motion.div
              key={Customers.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-900/50 p-8 rounded-lg border border-gray-800 hover:border-blue-500/50 transition-colors"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array(Customers.rating)
                  .fill(0)
                  .map((_, i) => (
                    <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
              </div>

              {/* Content */}
              <p className="text-gray-300 mb-6 leading-relaxed italic">"{Customers.content}"</p>

              {/* Author */}
              <div>
                <p className="font-semibold">{Customers.name}</p>
                <p className="text-sm text-gray-400">
                  {Customers.role} at {Customers.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
