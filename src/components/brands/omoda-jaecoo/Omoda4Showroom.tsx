"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const ACCENT = "#B36BDD";
const ease = [0.16, 1, 0.3, 1] as const;

export default function Omoda4Showroom() {
  return (
    <div className="bg-[#0a0a0b] text-white">
      {/* Hero — teaser video full-bleed */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src="/brand/omoda-4/launch-teaser.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/80" />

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
            เร็วๆ นี้
          </span>
          <h1 className="text-5xl sm:text-7xl font-black tracking-tight mb-4">OMODA 4 EV</h1>
          <p className="text-base sm:text-xl text-white/70 max-w-lg mx-auto leading-relaxed">
            ยนตรกรรมไฟฟ้ารุ่นใหม่ล่าสุดจาก OMODA — ดีไซน์สปอร์ต เทคโนโลยีอัจฉริยะ
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/service/appointment"
              className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-bold text-white transition-all"
              style={{ background: ACCENT }}
            >
              สอบถามข้อมูลล่วงหน้า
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

      {/* Placeholder info */}
      <section className="py-20 px-4 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.25em] mb-3" style={{ color: ACCENT }}>
            ข้อมูลจะอัปเดตเร็วๆ นี้
          </p>
          <h2 className="text-2xl sm:text-3xl font-black mb-4">สเปคและราคาอย่างเป็นทางการ</h2>
          <p className="text-white/60 leading-relaxed">
            สเปค ราคา และรายละเอียดเพิ่มเติมของ OMODA 4 EV อยู่ระหว่างรอการประกาศอย่างเป็นทางการ
            สอบถามข้อมูลเพิ่มเติมและลงทะเบียนความสนใจได้ที่โชว์รูม Maporn
          </p>
          <div
            className="mt-8 inline-block rounded-2xl border px-8 py-6 text-left"
            style={{ borderColor: `${ACCENT}33`, background: `${ACCENT}09` }}
          >
            <p className="text-xs uppercase tracking-[0.2em] mb-1" style={{ color: ACCENT }}>ราคาเริ่มต้น</p>
            <p className="text-2xl font-black">สอบถามที่โชว์รูม</p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
