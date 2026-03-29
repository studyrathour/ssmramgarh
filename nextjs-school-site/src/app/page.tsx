"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"
import { ArrowRight, GraduationCap, Users } from "lucide-react"

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)

  // 3D Scroll effects for Hero
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8])
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 15])

  // 3D Scroll effects for Features
  const { scrollYProgress: featureProgress } = useScroll({
    offset: ["start end", "center center"]
  })
  const featureScale = useTransform(featureProgress, [0, 1], [0.8, 1])
  const featureRotateY = useTransform(featureProgress, [0, 1], [45, 0])

  return (
    <div className="flex flex-col gap-32 overflow-hidden" ref={containerRef}>

      {/* HERO SECTION */}
      <motion.section
        style={{ y, opacity, scale, rotateX, perspective: 1000 }}
        className="relative min-h-[80vh] flex flex-col justify-center items-center text-center glass-panel rounded-3xl p-8 border border-white/20 dark:border-white/10 shadow-[0_0_50px_rgba(0,255,255,0.2)] dark:shadow-[0_0_50px_rgba(255,0,255,0.2)] overflow-hidden"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent to-white/5 dark:to-black/20 pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotateY: 90 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: 1, type: "spring", bounce: 0.4 }}
          className="mb-8 relative"
        >
          <div className="absolute inset-0 bg-cyan-400 dark:bg-fuchsia-500 blur-3xl opacity-30 rounded-full" />
          <Image
            src="/images/logo.png"
            alt="School Logo"
            width={120}
            height={120}
            className="rounded-full relative z-10 neon-border p-1"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 dark:from-fuchsia-400 dark:via-purple-500 dark:to-fuchsia-400 drop-shadow-[0_0_15px_rgba(0,255,255,0.8)] dark:drop-shadow-[0_0_15px_rgba(255,0,255,0.8)]"
        >
          Welcome to <br /> Sarswati Shishu Mandir
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-2xl mb-10 font-medium"
        >
          Nurturing young minds with modern education and deep-rooted cultural values in Bandipur, Ramgarh.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="flex gap-4"
        >
          <Link href="/courses" className="glass-button px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-cyan-500/20 dark:hover:bg-fuchsia-500/20 transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(0,255,255,0.4)]">
            Explore Courses <ArrowRight size={20} />
          </Link>
          <Link href="/contact" className="glass-button px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all hover:scale-105 active:scale-95">
            Contact Us
          </Link>
        </motion.div>
      </motion.section>

      {/* ABOUT PREVIEW */}
      <section className="relative perspective-[1000px]">
        <motion.div
          style={{ scale: featureScale, rotateY: featureRotateY }}
          className="grid md:grid-cols-2 gap-12 items-center glass-panel rounded-3xl p-8 border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(255,0,255,0.1)]"
        >
          <div className="relative h-[400px] w-full rounded-2xl overflow-hidden neon-border group">
            <div className="absolute inset-0 bg-cyan-500/20 dark:bg-fuchsia-500/20 z-10 group-hover:opacity-0 transition-opacity duration-500" />
            <Image
              src="/images/image-1.jpg"
              alt="About Us"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </div>
          <div className="flex flex-col gap-6">
            <h2 className="text-4xl font-bold neon-text bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-blue-600 dark:from-fuchsia-500 dark:to-purple-600">
              Shaping The Future
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              We provide a conducive learning environment that empowers students to reach their full potential. Our holistic approach integrates academic excellence with physical, mental, and spiritual well-being.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="glass-panel p-4 rounded-xl border border-white/10 flex flex-col items-center justify-center text-center gap-2 hover:bg-white/5 transition-colors">
                <Users className="text-cyan-500 dark:text-fuchsia-400" size={32} />
                <span className="font-semibold">Expert Faculty</span>
              </div>
              <div className="glass-panel p-4 rounded-xl border border-white/10 flex flex-col items-center justify-center text-center gap-2 hover:bg-white/5 transition-colors">
                <GraduationCap className="text-cyan-500 dark:text-fuchsia-400" size={32} />
                <span className="font-semibold">Holistic Growth</span>
              </div>
            </div>
            <Link href="/about" className="text-cyan-600 dark:text-fuchsia-400 font-bold hover:underline flex items-center gap-1 mt-2">
              Read more about us <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* RECENT GALLERY CAROUSEL (3D Stack) */}
      <section className="relative flex flex-col items-center perspective-[1200px] mb-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold neon-text bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-blue-600 dark:from-fuchsia-500 dark:to-purple-600 mb-4">
            Campus Life
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            Glimpses of activities, learning, and joyous moments at Sarswati Shishu Mandir.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8 w-full">
          {[
            { src: "/images/baby-1.jpg", rotate: "-5deg", delay: 0 },
            { src: "/images/image-3.jpg", rotate: "2deg", delay: 0.2 },
            { src: "/images/baby-2.jpg", rotate: "-3deg", delay: 0.4 },
          ].map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 100, rotateX: 45 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateZ: img.rotate }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: img.delay, type: "spring" }}
              whileHover={{ scale: 1.05, rotateZ: "0deg", rotateX: 10, rotateY: -10, zIndex: 50 }}
              className="relative w-[300px] h-[300px] glass-panel p-3 rounded-2xl neon-border cursor-pointer shadow-xl transform-style-3d"
            >
              <div className="relative w-full h-full rounded-xl overflow-hidden">
                <Image src={img.src} alt={`Gallery Preview ${i}`} fill className="object-cover" />
              </div>
            </motion.div>
          ))}
        </div>

        <Link href="/gallery" className="mt-12 glass-button px-8 py-3 rounded-xl font-bold hover:bg-cyan-500/10 transition-colors border-cyan-500/50">
          View Full Gallery
        </Link>
      </section>

    </div>
  )
}
