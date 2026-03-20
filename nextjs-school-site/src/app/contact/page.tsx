"use client"
import { motion, useScroll, useTransform } from "framer-motion"
import { Mail, MapPin, Phone } from "lucide-react"

export default function Contact() {
  const { scrollYProgress } = useScroll()
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 30])

  return (
    <div className="py-12 flex flex-col gap-16 overflow-hidden perspective-[1000px]">

      <motion.div
        style={{ rotateX }}
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h1 className="text-5xl md:text-6xl font-black neon-text bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600 dark:from-fuchsia-400 dark:to-purple-600">
          Get in Touch
        </h1>
        <p className="mt-4 text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          We would love to hear from you. Whether you have questions, inquiries, or feedback.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="glass-panel p-8 rounded-3xl border border-white/20 shadow-[0_20px_50px_rgba(0,255,255,0.1)] flex flex-col gap-8 transform-style-3d hover:rotate-y-5"
        >
          <h2 className="text-3xl font-bold text-cyan-700 dark:text-fuchsia-300 mb-4">Contact Information</h2>
          <div className="flex items-center gap-4">
            <div className="p-4 bg-cyan-500/10 dark:bg-fuchsia-500/10 rounded-full neon-border">
              <MapPin className="text-cyan-500 dark:text-fuchsia-400" size={24} />
            </div>
            <div>
              <p className="font-semibold">Address</p>
              <p className="text-gray-600 dark:text-gray-400">Bandipur, Ramgarh, Kaimur - 821110</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-4 bg-cyan-500/10 dark:bg-fuchsia-500/10 rounded-full neon-border">
              <Phone className="text-cyan-500 dark:text-fuchsia-400" size={24} />
            </div>
            <div>
              <p className="font-semibold">Phone</p>
              <p className="text-gray-600 dark:text-gray-400">+91-9931456974 <br/> +91-9931429740 <br/> +91-9525654723</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-4 bg-cyan-500/10 dark:bg-fuchsia-500/10 rounded-full neon-border">
              <Mail className="text-cyan-500 dark:text-fuchsia-400" size={24} />
            </div>
            <div>
              <p className="font-semibold">Email</p>
              <p className="text-gray-600 dark:text-gray-400">info@sarswatishishumandir.edu.in</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, type: "spring", delay: 0.2 }}
          className="glass-panel p-8 rounded-3xl border border-white/20 shadow-[0_20px_50px_rgba(255,0,255,0.1)] transform-style-3d hover:-rotate-y-5"
        >
          <h2 className="text-3xl font-bold text-cyan-700 dark:text-fuchsia-300 mb-6">Send a Message</h2>
          <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-2">
              <label className="font-semibold text-gray-700 dark:text-gray-300">Your Name</label>
              <input type="text" className="bg-white/5 dark:bg-black/20 border border-white/20 rounded-xl px-4 py-3 outline-none focus:border-cyan-500 focus:shadow-[0_0_15px_rgba(0,255,255,0.5)] transition-all" placeholder="John Doe" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-semibold text-gray-700 dark:text-gray-300">Email Address</label>
              <input type="email" className="bg-white/5 dark:bg-black/20 border border-white/20 rounded-xl px-4 py-3 outline-none focus:border-cyan-500 focus:shadow-[0_0_15px_rgba(0,255,255,0.5)] transition-all" placeholder="john@example.com" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-semibold text-gray-700 dark:text-gray-300">Message</label>
              <textarea rows={4} className="bg-white/5 dark:bg-black/20 border border-white/20 rounded-xl px-4 py-3 outline-none focus:border-cyan-500 focus:shadow-[0_0_15px_rgba(0,255,255,0.5)] transition-all" placeholder="How can we help you?"></textarea>
            </div>
            <button type="submit" className="glass-button bg-cyan-500/80 hover:bg-cyan-600 dark:bg-fuchsia-500/80 dark:hover:bg-fuchsia-600 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(0,255,255,0.6)] dark:shadow-[0_0_20px_rgba(255,0,255,0.6)] hover:scale-105">
              Submit Message
            </button>
          </form>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 100, rotateX: 60 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, type: "spring" }}
        className="w-full h-[500px] glass-panel rounded-3xl p-2 border border-white/20 shadow-2xl neon-border mt-12 overflow-hidden"
      >
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.2076230756456!2d83.67290969999999!3d25.297227499999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398de37c108ab0d3%3A0xa4dfa8eff605afcd!2sSaraswati%20Vidya%20Mandir%2C%20Ramgarh%20%2CKaimur!5e0!3m2!1sen!2sin!4v1745132293602!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0, borderRadius: "1.5rem" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </motion.div>
    </div>
  )
}
