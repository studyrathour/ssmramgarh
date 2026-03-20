"use client"
import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"

const images = [
  "grid-1.jpg", "grid-2.jpg", "grid-3.jpg", "grid-4.jpg",
  "grid-5.jpg", "grid-6.jpg", "grid-7.jpg", "grid-8.jpg",
  "baby-1.jpg", "baby-2.jpg", "baby-3.jpg", "image-1.jpg", "image-3.jpg"
]

export default function Gallery() {
  const { scrollYProgress } = useScroll()
  const rotateY = useTransform(scrollYProgress, [0, 1], [0, 45])

  return (
    <div className="py-12 flex flex-col gap-12 perspective-[2000px]">
      <motion.div
        style={{ rotateY }}
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h1 className="text-5xl md:text-6xl font-black neon-text bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600 dark:from-fuchsia-400 dark:to-purple-600">
          Our Gallery
        </h1>
        <p className="mt-4 text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Explore the vibrant moments captured at Sarswati Shishu Mandir.
        </p>
      </motion.div>

      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8, rotateZ: i % 2 === 0 ? -10 : 10 }}
            whileInView={{ opacity: 1, scale: 1, rotateZ: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: (i % 4) * 0.1, type: "spring" }}
            whileHover={{ scale: 1.05, rotateZ: i % 2 === 0 ? 3 : -3, zIndex: 10 }}
            className="break-inside-avoid relative group cursor-pointer glass-panel p-2 rounded-2xl neon-border shadow-lg transform-style-3d"
          >
            <div className="relative w-full h-auto min-h-[200px] overflow-hidden rounded-xl">
              <div className="absolute inset-0 bg-cyan-500/20 dark:bg-fuchsia-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
              <Image
                src={`/images/${img}`}
                alt={`Gallery ${i}`}
                width={500}
                height={500}
                className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
