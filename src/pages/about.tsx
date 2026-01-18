import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <>
      <Head>
        <title>About — Ahnafja</title>
        <meta
          name="description"
          content="Learn more about Ahnafja, a creative designer based in Montevideo specializing in art direction and brand strategy."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen w-full bg-white text-black overflow-x-hidden">
        <NavBar />

        <main className="w-full pt-20 px-6 md:px-12 lg:px-16 xl:px-24 pb-20">
          <div className="w-full max-w-[1600px] mx-auto">
            <Link
              href="/"
              className="inline-block mb-12 text-sm font-bold hover:opacity-80 transition-opacity"
            >
              ← Back to Home
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight tracking-tight">
                  About
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-6"
              >
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight tracking-tight">
                  Creative Designer Based in Montevideo
                </h2>
                <div className="space-y-6 text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                  <p>
                    I mix creative flair with a strategic mindset to deliver
                    designs that are both beautiful and functional. Your vision
                    becomes my mission, ensuring every detail aligns with your
                    goals.
                  </p>
                  <p>
                    From initial concept to final delivery, every project is
                    handled with care, innovation, and attention to detail.
                  </p>
                  <p>
                    Offering custom design services that align perfectly with
                    your goals, whether you&apos;re a studio, agency, or individual.
                  </p>
                  <p>
                    From branding strategies to full-scale digital designs, I&apos;m
                    here to guide you through every step of the process.
                  </p>
                </div>

                <div className="pt-12 border-t border-gray-300 mt-12">
                  <h3 className="text-2xl sm:text-3xl font-bold mb-6 tracking-tight">
                    Services
                  </h3>
                  <ul className="space-y-4 text-base sm:text-lg">
                    <li>• Art Direction</li>
                    <li>• Brand Strategy</li>
                    <li>• Visual Identity Design</li>
                    <li>• Creative Consulting</li>
                    <li>• Campaign Design</li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
