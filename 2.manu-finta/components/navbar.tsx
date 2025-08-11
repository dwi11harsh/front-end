import Image from "next/image";
import Link from "next/link";

export const Navbar = () => {
  const links = [
    { href: "#", title: "Founders" },
    { href: "#", title: "Guide" },
    { href: "#", title: "Pricing" },
    { href: "#", title: "Log In" },
  ];
  return (
    <div className="flex items-center justify-between pb-4">
      <Link href="#">
        <Image src="logo.svg" height={70} width={70} alt="logo" />
      </Link>
      <div className="flex items-center gap-6">
        {links.map((link, index) => (
          <Link
            href={link.href}
            className="text-black font-medium text-sm hover:text-neutral-500 transition duration-200"
          >
            {link.title}
          </Link>
        ))}
        <button className="bg-[#4b76ed] px-3 py-[6px] rounded-lg text-white">
          Start free trial
        </button>
      </div>
    </div>
  );
};
