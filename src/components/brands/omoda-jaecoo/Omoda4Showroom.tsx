"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const ACCENT = "#7C3AED";
const ease = [0.16, 1, 0.3, 1] as const;

const EXTERIOR = [
  { src: "/brand/omoda-4/omoda4-hero.webp",        alt: "OMODA 4 EV — ด้านหน้า งาน Global Launch" },
  { src: "/brand/omoda-4/omoda4-front.webp",       alt: "OMODA 4 EV — Global Preview Salon" },
  { src: "/brand/omoda-4/omoda4-rear-night.webp",  alt: "OMODA 4 EV — ด้านหลัง กลางคืน" },
  { src: "/brand/omoda-4/omoda4-road.webp",        alt: "OMODA 4 EV — บนถนน" },
  { src: "/brand/omoda-4/omoda4-night-city.webp",  alt: "OMODA 4 EV — ในเมืองยามค่ำ" },
  { src: "/brand/omoda-4/omoda4-launch.webp",      alt: "OMODA 4 EV — งาน Premiere" },
  { src: "/brand/omoda-4/omoda4-rear-launch.webp", alt: "OMODA 4 EV — ไฟท้าย" },
];

const INTERIOR = [
  { src: "/brand/omoda-4/omoda4-interior.webp", alt: "ห้องโดยสาร OMODA 4 EV — จอขนาดใหญ่" },
  { src: "/brand/omoda-4/omoda4-cockpit.webp",  alt: "ห้องโดยสาร OMODA 4 EV — พวงมาลัย" },
];

export default function Omoda4Showroom() {
  return (
    <div className="bg-[#0a0a0b] text-white">

      {/* Hero — teaser video + hero image */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <video
          autoPlay muted loop playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src="/brand/omoda-4/launch-teaser.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-[#0a0a0b]" />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease }}
          className="relative z-10 text-center px-4"
        >
          <span
            className="inline-block mb-4 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em]"
            style={{ background: `${ACCENT}22`, color: ACCENT, border: `1px solid ${ACCENT}55` }}
          >
            เปิดตัวในไทยแล้ว — 2 ธ.ค. 2567
          </span>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tight mb-4">OMODA 4 EV</h1>
          <p className="text-base sm:text-xl text-white/70 max-w-lg mx-auto leading-relaxed">
            ยนตรกรรมไฟฟ้ารุ่นใหม่ล่าสุด — ดีไซน์ Diamond-Cut สปอร์ต เทคโนโลยี AI อัจฉริยะ
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/service/appointment"
              className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-white transition-all"
              style={{ background: ACCENT }}
            >
              สอบถามข้อมูล
            </Link>
            <Link
              href="/branches/rayong-omoda-jaecoo"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3 text-sm font-bold text-white hover:bg-white/10 transition-all"
            >
              ติดต่อโชว์รูม
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Exterior gallery */}
      <section className="py-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="max-w-6xl mx-auto"
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] mb-2 text-center" style={{ color: ACCENT }}>
            ดีไซน์ภายนอก
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-center mb-10">รูปลักษณ์ที่โดดเด่น</h2>

          {/* Hero image large */}
          <div className="relative w-full aspect-[16/7] rounded-2xl overflow-hidden mb-4">
            <Image
              src={EXTERIOR[0].src}
              alt={EXTERIOR[0].alt}
              fill
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 1280px"
              priority
            />
          </div>

          {/* 3-column row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            {EXTERIOR.slice(1, 4).map((img) => (
              <div key={img.src} className="relative aspect-[4/3] rounded-xl overflow-hidden">
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, 400px" />
              </div>
            ))}
          </div>

          {/* 2-column row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {EXTERIOR.slice(4).map((img) => (
              <div key={img.src} className="relative aspect-[16/9] rounded-xl overflow-hidden">
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, 640px" />
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Interior */}
      <section className="py-16 px-4 bg-gradient-to-b from-transparent to-white/[0.02]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="max-w-5xl mx-auto"
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] mb-2 text-center" style={{ color: ACCENT }}>
            ห้องโดยสาร
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-center mb-10">First AI Car for Everyone</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {INTERIOR.map((img) => (
              <div key={img.src} className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, 600px" />
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Price / CTA */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
          className="max-w-2xl mx-auto text-center"
        >
          <div
            className="rounded-2xl border px-8 py-8 mb-8"
            style={{ borderColor: `${ACCENT}33`, background: `${ACCENT}09` }}
          >
            <p className="text-xs uppercase tracking-[0.2em] mb-1" style={{ color: ACCENT }}>ราคาและสเปคอย่างเป็นทางการ</p>
            <p className="text-2xl font-black mb-2">สอบถามที่โชว์รูม</p>
            <p className="text-sm text-white/50">รายละเอียดเพิ่มเติม สอบถามได้ที่ OJ Maporn ระยอง</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/service/appointment"
              className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold text-white transition-all"
              style={{ background: ACCENT }}
            >
              ลงทะเบียนสนใจ
            </Link>
            <Link
              href="/branches/rayong-omoda-jaecoo"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-3.5 text-sm font-bold text-white hover:bg-white/10 transition-all"
            >
              ดูโชว์รูม
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
}
