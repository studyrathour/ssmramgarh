"use client"
import { motion, useScroll, useTransform } from "framer-motion"

const data = [
  { sr: "1", info: "NAME OF THE SCHOOL", details: "SARSWATI SHISHU MANDIR RAMGARH KAIMUR" },
  { sr: "2", info: "AFFILIATION NO.(IF APPLICABLE)", details: "331006" },
  { sr: "3", info: "SCHOOL CODE (IF APPLICABLE)", details: "66710" },
  { sr: "4", info: "COMPLETE ADDRESS WITH PIN CODE", details: "SARSWATI SHISHU MANDIR BANDIPUR RAMGARH KAIMUR 821110" },
  { sr: "5", info: "PRINCIPAL NAME", details: "AKHAURESH TIWARI" },
  { sr: "6", info: "PRINCIPAL QUALIFICATION", details: "M.A. , B.Ed." },
  { sr: "7", info: "SCHOOL EMAIL ID", details: "ssmramgarh650@gmail.com" },
  { sr: "8", info: "CONTACT DETAILS", details: "9931456974" }
]

export default function Disclosure() {
  const { scrollYProgress } = useScroll()
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, 15])

  return (
    <div className="py-12 flex flex-col gap-12 perspective-[1000px]">
      <motion.div
        style={{ rotateX }}
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl md:text-5xl font-black neon-text bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600 dark:from-fuchsia-400 dark:to-purple-600">
          Mandatory Public Disclosure
        </h1>
        <p className="mt-4 text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          General Information as mandated for public transparency.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotateY: 30 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ duration: 1, type: "spring" }}
        className="glass-panel p-2 md:p-8 rounded-3xl border border-white/20 shadow-[0_20px_50px_rgba(0,255,255,0.1)] dark:shadow-[0_20px_50px_rgba(255,0,255,0.1)] overflow-hidden"
      >
        <div className="w-full overflow-x-auto rounded-2xl neon-border">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-cyan-500/20 dark:bg-fuchsia-500/20 text-cyan-800 dark:text-fuchsia-300">
                <th className="p-4 border-b border-white/20 font-bold whitespace-nowrap">S.NO.</th>
                <th className="p-4 border-b border-white/20 font-bold whitespace-nowrap">INFORMATION</th>
                <th className="p-4 border-b border-white/20 font-bold whitespace-nowrap">DETAILS</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr
                  key={i}
                  className="hover:bg-cyan-500/10 dark:hover:bg-fuchsia-500/10 transition-colors border-b border-white/10 last:border-none"
                >
                  <td className="p-4 text-gray-700 dark:text-gray-300 font-medium">{row.sr}</td>
                  <td className="p-4 text-gray-700 dark:text-gray-300">{row.info}</td>
                  <td className="p-4 text-gray-800 dark:text-gray-200 font-semibold">{row.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
