import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

const allWorkProjects = [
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

export default function AllWork() {
  return (
    <>
      <Head>
        <title>All Work — Ahnafja</title>
        <meta
          name="description"
          content="View all portfolio projects by Ahnafja, a creative designer specializing in branding, art direction, and campaigns."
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

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold mb-16 leading-tight tracking-tight"
            >
              All Work
            </motion.h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-12">
              {allWorkProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 120 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    type: "spring",
                    damping: 60,
                    stiffness: 400,
                    delay: 0.2 + index * 0.1,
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
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
