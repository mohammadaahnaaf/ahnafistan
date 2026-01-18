import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="w-full bg-white text-black py-12 md:py-16 px-6 md:px-12 lg:px-16 xl:px-24">
      <div className="w-full max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-16">
          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-2"
          >
            <h3 className="text-xs sm:text-sm font-bold uppercase mb-4 tracking-tight">
              Social
            </h3>
            <div className="space-y-2">
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm md:text-base font-bold hover:opacity-80 transition-opacity relative group"
              >
                Instagram
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"></span>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm md:text-base font-bold hover:opacity-80 transition-opacity relative group"
              >
                Twitter
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"></span>
              </a>
            </div>
          </motion.div>

          {/* Email */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-2"
          >
            <h3 className="text-xs sm:text-sm font-bold uppercase mb-4 tracking-tight">
              Email
            </h3>
            <a
              href="mailto:hey.jeanstak@gmail.com"
              className="block text-sm md:text-base font-bold hover:opacity-80 transition-opacity relative group"
            >
              hey.jeanstak@gmail.com
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300"></span>
            </a>
          </motion.div>

          {/* Status */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-2"
          >
            <h3 className="text-xs sm:text-sm font-bold uppercase mb-4 tracking-tight">
              Status
            </h3>
            <div className="space-y-2">
              <p className="text-sm md:text-base font-bold">Montevideo</p>
              <p className="text-sm md:text-base font-bold">
                Currently available
              </p>
            </div>
          </motion.div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-2"
          >
            <p className="text-sm md:text-base font-bold">©2024 Ahnafja</p>
          </motion.div>
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="mailto:hey.jeanstak@gmail.com"
            className="inline-block text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold uppercase hover:opacity-80 transition-opacity leading-tight tracking-tight"
          >
            Reach me out
          </a>
        </motion.div>
      </div>
    </footer>
  );
}
