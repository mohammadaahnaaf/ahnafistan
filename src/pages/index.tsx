import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef } from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

const workProjects = [
  {
    id: "blue",
    title: "Blue",
    category: "Branding",
    image: "https://framerusercontent.com/images/5LXo4J4VPxYDMuW22G5LgiDPOk.jpg",
  },
  {
    id: "hypnotic",
    title: "Hypnotic",
    category: "Art Direction",
    image: "https://framerusercontent.com/images/x0GiR2Kl5somdAI8MXPiulAj6ek.jpg",
  },
  {
    id: "canon",
    title: "Canon",
    category: "Campaign",
    image: "https://framerusercontent.com/images/i92exAAcmCDvtgh1A6PRhCyo.jpg",
  },
  {
    id: "noir",
    title: "Noir",
    category: "Campaign",
    image: "https://framerusercontent.com/images/5LXo4J4VPxYDMuW22G5LgiDPOk.jpg",
  },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroImageRef = useRef<HTMLDivElement>(null);
  const heroImageInView = useInView(heroImageRef, { once: true, margin: "-200px" });

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Parallax effect on scroll
  const heroImageScrollY = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <>
      <Head>
        <title>Ahnafja</title>
        <meta
          name="description"
          content="Ahnafja is a modern portfolio template blending neo-brutalist and editorial design styles. Perfect for creatives looking to showcase their work with bold, structured layouts."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen w-full bg-white text-black overflow-x-hidden">
        <NavBar />

        <main className="w-full">
          {/* Hero Section - Full Screen Split Layout */}
          <section
            ref={heroRef}
            className="relative w-full h-screen flex items-start overflow-hidden"
          >
            <div className="w-full h-full items-start grid grid-cols-12 relative">
              {/* Left Side - Text Content (White Background) - 5 columns */}
              <div className="col-span-12 lg:col-span-5 bg-white flex flex-col items-start px-6 sm:px-8 md:px-12 lg:px-16 xl:px-24 relative z-10 h-full">
                {/* Top Section - Heading */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="pt-20 lg:pt-24 w-full"
                >
                  <div className="space-y-0">
                    <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10rem] 2xl:text-[12rem] font-bold leading-[0.85] tracking-[-0.02em] uppercase text-black">
                      Ahnafja
                    </h1>
                    <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl xl:text-[10rem] 2xl:text-[12rem] font-bold leading-[0.85] tracking-[-0.02em] uppercase text-black -mt-1 md:-mt-2 lg:-mt-3 relative z-20">
                      Designer
                    </h1>
                  </div>
                </motion.div>

                {/* Middle Section - Tagline (Centered Vertically) */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="absolute top-1/2 max-w-[300px] translate-y-1/2 translate-x-1/3 text-base w-full pl-12 sm:text-lg md:text-xl lg:text-xl font-bold uppercase tracking-tight text-black leading-tight"
                >
                  Crafting bold, creative solutions with passion and precision.
                </motion.p>

                {/* Bottom Section - Scroll Indicator */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="absolute bottom-0 pb-20 lg:pb-24 text-xs sm:text-sm md:text-base font-bold text-black/60"
                >
                  (Scroll)
                </motion.p>
              </div>

              {/* Right Side - Image (Full Height) - 7 columns */}
              <div className="col-span-12 lg:col-span-7 relative h-full bg-gray-100">
                <motion.div
                  ref={heroImageRef}
                  initial={{ y: 720, opacity: 1 }}
                  animate={heroImageInView ? { y: 0 } : { y: 720 }}
                  transition={{
                    type: "spring",
                    bounce: 0,
                    duration: 1.2,
                  }}
                  style={{ y: heroImageScrollY }}
                  className="absolute inset-0 w-full h-full"
                >
                  <Image
                    src="https://framerusercontent.com/images/3BEvUVNx3scwrlfnpm4Veqjt4.jpg"
                    alt="Ahnafja Designer"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 1024px) 100vw, 58.33vw"
                  />
                </motion.div>
                {/* Text overlay on image - positioned at bottom */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 md:p-12 lg:p-16 xl:p-24"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, transparent 100%)",
                  }}
                >
                  <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white max-w-2xl leading-relaxed">
                    From art direction to brand strategy, my clear vision drives
                    successful projects. I connect creative teams and executives,
                    building brands that resonate and thrive.
                  </p>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Work Section - Full Width */}
          <section className="w-full py-20 md:py-32 px-6 sm:px-8 md:px-12 lg:px-16 xl:px-24 bg-white text-black">
            <div className="w-full max-w-[1600px] mx-auto">
              <div className="mb-16 md:mb-24">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold mb-6 leading-[0.9] tracking-tight"
                >
                  Featured
                  <br />
                  Work
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-lg sm:text-xl md:text-2xl text-gray-700 max-w-2xl leading-relaxed"
                >
                  Explore a curated selection of my standout projects
                </motion.p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-12 mb-16">
                {workProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0.001, y: 120, scale: 1.2 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      type: "spring",
                      damping: 60,
                      stiffness: 400,
                      delay: 0.6 + index * 0.1,
                    }}
                  >
                    <Link href={`/work/${project.id}`} className="group block">
                      <div className="relative aspect-4/3 w-full overflow-hidden mb-4">
                        <div className="absolute inset-0 scale-110 group-hover:scale-100 transition-transform duration-500">
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                          />
                        </div>
                      </div>
                      <div className="flex justify-between items-start">
                        <h3 className="text-base sm:text-lg md:text-xl font-bold uppercase tracking-tight">
                          {project.title}
                        </h3>
                        <p className="text-base sm:text-lg md:text-xl font-bold uppercase text-right tracking-tight">
                          {project.category}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* All Work Link */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 1 }}
                className="text-center"
              >
                <Link
                  href="/work"
                  className="inline-block text-xl md:text-2xl font-bold hover:opacity-80 transition-opacity"
                >
                  All Work
                </Link>
              </motion.div>
            </div>
          </section>

          {/* About Section - Full Width */}
          <section className="w-full py-20 md:py-32 px-6 sm:px-8 md:px-12 lg:px-16 xl:px-24 bg-black text-white">
            <div className="w-full max-w-[1600px] mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight">
                    Creative Designer Based in Montevideo
                  </h2>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="space-y-6 text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed"
                >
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
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-16 text-center"
              >
                <Link
                  href="/about"
                  className="inline-block px-8 py-4 border-2 border-white rounded-full font-bold hover:bg-white hover:text-black transition-all duration-300"
                >
                  About
                </Link>
              </motion.div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
