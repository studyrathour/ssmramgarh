"use client"
import { motion, useScroll, useTransform } from "framer-motion"
import { BookOpen, Monitor, ShieldAlert, Sparkles, Trophy } from "lucide-react"

const courses = [
  { icon: BookOpen, title: "Primary Education", desc: "Foundational learning based on cultural roots." },
  { icon: Monitor, title: "Computer Lab", desc: "Modern tech literacy for the upcoming digital age." },
  { icon: Sparkles, title: "Arts & Crafts", desc: "Creative expression and traditional arts training." },
  { icon: Trophy, title: "Physical Education", desc: "Yoga, sports, and holistic physical growth." },
  { icon: ShieldAlert, title: "Moral Sciences", desc: "Instilling deep-rooted cultural values and ethics." },
]

export default function Courses() {
  const { scrollYProgress } = useScroll()
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9])

  return (
    <div className="py-12 flex flex-col gap-16 overflow-hidden perspective-[1000px]">
      <motion.div
        style={{ scale }}
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8"
      >
        <h1 className="text-5xl md:text-6xl font-black neon-text bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600 dark:from-fuchsia-400 dark:to-purple-600">
          Our Courses & Facilities
        </h1>
        <p className="mt-4 text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          We blend state-of-the-art facilities with a structured curriculum designed to create tomorrow&apos;s leaders.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8, rotateX: 60 }}
            whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: i * 0.1, type: "spring" }}
            whileHover={{ y: -10, rotateX: 10, rotateY: 5, boxShadow: "0 20px 40px rgba(0,255,255,0.3)" }}
            className="glass-panel p-8 rounded-3xl border border-white/20 shadow-xl flex flex-col items-center text-center gap-4 cursor-pointer transform-style-3d group"
          >
            <div className="p-4 bg-cyan-500/10 dark:bg-fuchsia-500/10 rounded-2xl group-hover:bg-cyan-500/30 transition-colors">
              <c.icon size={48} className="text-cyan-500 dark:text-fuchsia-400 drop-shadow-[0_0_10px_rgba(0,255,255,0.8)]" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100">{c.title}</h3>
            <p className="text-gray-600 dark:text-gray-400">{c.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
