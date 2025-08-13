import { Container } from "@/components/ container";
import { Hero } from "@/components/hero";
import { Navbar } from "@/components/navbar";

export default function Home() {
  return (
    <div
      className="h-screen relative
      [--background-width:308.4%] lg:[--background-width:198.96%] [background:radial-gradient(var(--background-width)_100%_at_50%_0%,_#FFF_6.32%,_#E0F0FF_29.28%,_#E7EFFD_68.68%,_#FFF_100%)]
      "
    >
      <div className="max-w-5xl mx-auto absolute inset-0 h-full w-full pointer-events-none z-0">
        <div className="absolute inset-y-0 left-0 h-full w-px bg-gradient-to-b from-neutral-300/50 via-neutral-200 to-transparent " />
        <div className="absolute inset-y-0 right-0 h-full w-px bg-gradient-to-b from-neutral-300/50 via-neutral-200 to-transparent " />
      </div>
      <Container>
        <Navbar />
        <Hero />
      </Container>
    </div>
  );
}
