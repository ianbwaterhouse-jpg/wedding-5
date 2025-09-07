// pages/index.tsx
import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="bg-[#fdfbf7] text-[#6a5a4f] font-serif min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <div className="text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#c58b6a] mb-4">
          We're getting married!
        </h1>
        <p className="text-lg sm:text-xl text-[#8c8179] mb-2">
          September 1 & 2, 2026 in Edinburgh, Scotland
        </p>
      </div>

      <div className="relative w-full max-w-4xl h-[300px] mt-8 mb-12">
        <Image
          src="/world_map_translucent_rectangular.png"
          alt="World Map"
          layout="fill"
          objectFit="contain"
          priority
        />
        <Image
          src="/plane_overlay.png"
          alt="Plane"
          width={100}
          height={100}
          className="absolute bottom-6 right-6"
        />
      </div>

      <div className="flex gap-6">
        <Link href="/rsvp">
          <button className="bg-[#c58b6a] text-white px-6 py-3 rounded shadow">
            RSVP
          </button>
        </Link>
        <Link href="/faqs">
          <button className="bg-[#c58b6a] text-white px-6 py-3 rounded shadow">
            FAQs
          </button>
        </Link>
        <Link href="/admin">
          <button className="bg-[#8c8179] text-white px-6 py-3 rounded shadow">
            Admin
          </button>
        </Link>
      </div>
    </main>
  );
}
