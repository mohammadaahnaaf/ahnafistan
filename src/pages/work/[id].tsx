import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import NavBar from "../../components/NavBar";
import Footer from "../../components/Footer";

const workProjects: Record<
  string,
  {
    title: string;
    category: string;
    description: string;
    image: string;
  }
> = {
  blue: {
    title: "Blue",
    category: "Branding",
    description:
      "A comprehensive brand identity project that reimagines the visual language of a modern tech company. The design system emphasizes clarity, boldness, and innovation through a carefully crafted color palette and typography system.",
    image: "https://framerusercontent.com/images/5LXo4J4VPxYDMuW22G5LgiDPOk.jpg",
  },
  hypnotic: {
    title: "Hypnotic",
    category: "Art Direction",
    description:
      "An experimental art direction project exploring the boundaries of visual storytelling. This work challenges conventional design norms while maintaining visual coherence and creating a memorable brand experience.",
    image: "https://framerusercontent.com/images/x0GiR2Kl5somdAI8MXPiulAj6ek.jpg",
  },
  canon: {
    title: "Canon",
    category: "Campaign",
    description:
      "A comprehensive campaign design for Canon, focusing on visual storytelling and brand consistency. The campaign showcases the brand's commitment to innovation and quality through bold, structured layouts.",
    image: "https://framerusercontent.com/images/i92exAAcmCDvtgh1A6PRhCyo.jpg",
  },
  noir: {
    title: "Noir",
    category: "Campaign",
    description:
      "A sophisticated campaign design exploring the elegance of minimalism. Noir represents a bold approach to visual communication, using contrast and negative space to create powerful visual narratives.",
    image: "https://framerusercontent.com/images/5LXo4J4VPxYDMuW22G5LgiDPOk.jpg",
  },
};

export default function WorkDetail() {
  const router = useRouter();
  const { id } = router.query;
  const project = id && typeof id === "string" ? workProjects[id] : null;

  if (!project) {
    return (
      <div className="min-h-screen w-full bg-white text-black flex items-center justify-center overflow-x-hidden">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link href="/" className="text-blue-600 hover:underline">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>{project.title} — Ahnafja</title>
        <meta name="description" content={project.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen w-full bg-white text-black overflow-x-hidden">
        <NavBar />

        <main className="w-full pt-20 px-6 md:px-12 lg:px-16 xl:px-24 pb-20">
          <div className="w-full max-w-[1600px] mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link
                href="/work"
                className="inline-block mb-12 text-sm font-bold hover:opacity-80 transition-opacity"
              >
                ← Back to Work
              </Link>
            </motion.div>

            <div className="space-y-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-4 leading-tight tracking-tight">
                  {project.title}
                </h1>
                <p className="text-xl sm:text-2xl md:text-3xl font-bold uppercase text-gray-600 tracking-tight">
                  {project.category}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative w-full aspect-video overflow-hidden"
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                  priority
                  sizes="100vw"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="max-w-4xl"
              >
                <p className="text-lg sm:text-xl md:text-2xl leading-relaxed text-gray-700">
                  {project.description}
                </p>
              </motion.div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
