import Image from "next/image";
import Link from "next/link";

export const Navbar = () => {
  const links = [
    { href: "#", label: "Home" },
    { href: "#", label: "About" },
    { href: "#", label: "Services" },
    { href: "#", label: "Contact" },
  ];
  return (
    <div className="relative">
      <div className="md:shadow-aceternity mx-auto flex max-w-4xl items-center justify-between border border-neutral-200 bg-white px-2 py-2 md:mt-4 md:rounded-full">
        <Image
          src="https://ui.aceternity.com/logo.png"
          alt="logo"
          width={30}
          height={30}
          className="rounded-full"
        />
        <div className="mr-10 hidden items-center gap-4 text-sm text-neutral-500 md:flex">
          {links.map((link, index) => (
            <Link
              href={link.href}
              key={index}
              className="hover:text-neutral-900"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <button className="md:hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="icon icon-tabler icons-tabler-outline icon-tabler-menu-2"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M4 6l16 0" />
            <path d="M4 12l16 0" />
            <path d="M4 18l16 0" />
          </svg>
        </button>
      </div>
    </div>
  );
};
