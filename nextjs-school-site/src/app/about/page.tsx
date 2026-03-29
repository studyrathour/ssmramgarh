"use client"
import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"

export default function About() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, -100])

  return (
    <div className="flex flex-col gap-24 py-12 overflow-hidden perspective-[1000px]">

      <motion.div
        initial={{ opacity: 0, rotateX: -30 }}
        animate={{ opacity: 1, rotateX: 0 }}
        transition={{ duration: 1, type: "spring" }}
        className="text-center"
      >
        <h1 className="text-5xl md:text-6xl font-black neon-text bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600 dark:from-fuchsia-400 dark:to-purple-600">
          About Us
        </h1>
        <p className="mt-4 text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Dedicated to molding strong individuals with impeccable moral values.
        </p>
      </motion.div>

      <motion.div
        style={{ y }}
        className="grid lg:grid-cols-2 gap-12 items-center"
      >
        <div className="flex flex-col gap-6 p-8 glass-panel rounded-3xl border border-cyan-500/20 dark:border-fuchsia-500/20 shadow-[0_0_30px_rgba(0,255,255,0.1)]">
          <h2 className="text-3xl font-bold text-cyan-700 dark:text-fuchsia-300">Our History</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            Sarswati Shishu Mandir was established with a vision to provide quality education emphasizing traditional Indian values. We focus on intellectual, physical, spiritual, and moral development, striving for a completely developed personality.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            Our school is a place of rigorous academic pursuit mixed with co-curricular excellence, guiding young learners through every phase of their early life.
          </p>
        </div>

        <div className="relative h-[500px] w-full rounded-3xl overflow-hidden glass-panel p-2 neon-border">
          <Image src="/images/image-3.jpg" alt="About School" fill className="object-cover rounded-2xl" />
        </div>
      </motion.div>

      {/* 3D Mission Cards */}
      <div className="grid md:grid-cols-3 gap-8 pb-12">
        {[
          { title: "Our Mission", text: "To foster holistic development by providing a nurturing environment." },
          { title: "Our Vision", text: "Empowering every child with knowledge, values, and life skills." },
          { title: "Core Values", text: "Integrity, Respect, Excellence, and Cultural pride in all actions." }
        ].map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50, rotateY: 90 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: i * 0.2, type: "spring" }}
            whileHover={{ scale: 1.05, rotateX: 10, rotateY: -10 }}
            className="glass-panel p-8 rounded-3xl border border-white/20 text-center flex flex-col gap-4 shadow-[0_10px_30px_rgba(0,255,255,0.1)] dark:shadow-[0_10px_30px_rgba(255,0,255,0.1)] transform-style-3d cursor-pointer"
          >
            <h3 className="text-2xl font-bold neon-text text-cyan-600 dark:text-fuchsia-400">{card.title}</h3>
            <p className="text-gray-600 dark:text-gray-400">{card.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
