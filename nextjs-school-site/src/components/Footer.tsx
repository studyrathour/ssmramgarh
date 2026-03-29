import Link from "next/link"
import Image from "next/image"

export default function Footer() {
  return (
    <footer className="relative mt-24 py-12 px-6 glass-panel border-t border-white/20 shadow-[0_-10px_30px_-15px_rgba(0,255,255,0.4)] dark:shadow-[0_-10px_30px_-15px_rgba(255,0,255,0.4)] overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">

        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-3 mb-4">
            <Image src="/images/footer-logo.png" alt="Footer Logo" width={50} height={50} className="rounded-full neon-border drop-shadow-md" />
            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-600 dark:from-fuchsia-400 dark:to-purple-600">
              Sarswati Shishu Mandir
            </span>
          </Link>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            Bandipur, Ramgarh, Kaimur - 821110. Providing excellent education with modern values and deep-rooted traditions.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-semibold text-lg text-cyan-800 dark:text-fuchsia-300 neon-text">Quick Links</h3>
          <ul className="flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-400">
            <li><Link href="/about" className="hover:text-cyan-500 transition-colors">About Us</Link></li>
            <li><Link href="/courses" className="hover:text-cyan-500 transition-colors">Courses</Link></li>
            <li><Link href="/gallery" className="hover:text-cyan-500 transition-colors">Gallery</Link></li>
            <li><Link href="/contact" className="hover:text-cyan-500 transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-semibold text-lg text-cyan-800 dark:text-fuchsia-300 neon-text">Contact Info</h3>
          <ul className="flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-400">
            <li>+91-9931456974</li>
            <li>+91-9931429740</li>
            <li>+91-9525654723</li>
            <li>Bandipur, Ramgarh, Kaimur</li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-semibold text-lg text-cyan-800 dark:text-fuchsia-300 neon-text">Newsletter</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Subscribe for the latest updates.</p>
          <div className="flex glass-button rounded-xl overflow-hidden border border-white/20 p-1">
            <input type="email" placeholder="Your Email" className="bg-transparent w-full outline-none px-3 text-sm" />
            <button className="bg-cyan-500/80 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg text-sm transition-colors shadow-[0_0_10px_rgba(0,255,255,0.6)]">
              Send
            </button>
          </div>
        </div>

      </div>
      <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-gray-500 relative z-10">
        &copy; {new Date().getFullYear()} Sarswati Shishu Mandir. All rights reserved. Designed with Neon Glass UI.
      </div>
    </footer>
  )
}
