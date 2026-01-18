import Link from "next/link";
import { useRouter } from "next/router";

export default function NavBar() {
  const router = useRouter();
  const isHomePage = router.pathname === "/";
  const textColor = isHomePage ? "text-black" : "text-black";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full">
      <div className="w-full flex justify-end px-6 md:px-12 lg:px-16 xl:px-24 py-4 md:py-6">
        <Link
          href="/"
          className={`${textColor} hover:opacity-80 transition-opacity`}
        >
          <span className="text-sm md:text-base lg:text-lg font-bold">Menu</span>
        </Link>
      </div>
    </nav>
  );
}
