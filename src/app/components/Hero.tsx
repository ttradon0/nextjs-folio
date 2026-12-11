"use client"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

const Hero = () => {
  return (
    <section id="home" className="relative isolate overflow-hidden px-5 pt-32 pb-20 sm:px-8 sm:pt-40">
      <div className="absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-violet-200/60 blur-3xl" />
      <div className="absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-fuchsia-100 blur-3xl" />
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="space-y-7">
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration:0.5 }} className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-sm font-bold text-violet-700">
            <span className="h-2 w-2 rounded-full bg-violet-500" />
            CEDT · Chulalongkorn University · Year 1
          </motion.div>
          <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration:0.6, delay:0.08 }} className="text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            สร้างเว็บที่ใช้งานได้จริง<br />
            <span className="bg-gradient-to-r from-violet-700 to-fuchsia-500 bg-clip-text text-transparent">พร้อมเรียนรู้ไปด้วยกัน</span>
          </motion.h1>
          <motion.p initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration:0.6, delay:0.16 }} className="max-w-2xl text-lg leading-8 text-slate-600">
            ผมเป็นนิสิตวิศวกรรมคอมพิวเตอร์และเทคโนโลยีดิจิทัล (CEDT) จุฬาลงกรณ์มหาวิทยาลัย ปี 1 ที่สนใจพัฒนาเว็บแอปพลิเคชันที่ใช้งานง่าย สวยงาม และแก้ปัญหาได้จริง ผ่านงานโปรเจกต์และการเรียนรู้ต่อเนื่อง
          </motion.p>
          <motion.div initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration:0.6, delay:0.24 }} className="flex flex-wrap gap-3">
            <Link href="#projects" className="rounded-full bg-violet-700 px-6 py-3.5 font-bold text-white shadow-xl shadow-violet-200 transition hover:-translate-y-1 hover:bg-violet-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2">ดูผลงาน</Link>
            <Link href="/contact" className="rounded-full border border-slate-200 bg-white px-6 py-3.5 font-bold text-slate-800 shadow-sm transition hover:-translate-y-1 hover:border-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-600">ติดต่อผม</Link>
          </motion.div>
        </div>
        <motion.div initial={{ scale:0.94, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ duration:0.7, delay:0.15 }} className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-5 rounded-[3rem] bg-gradient-to-br from-violet-200 to-fuchsia-100 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white bg-white p-4 shadow-2xl shadow-violet-200/60">
            <Image src="/tool1.png" height={520} width={520} alt="ผลงานการพัฒนาเว็บไซต์" className="h-auto w-full rounded-[2rem] object-cover" priority />
            <div className="absolute bottom-8 left-8 right-8 rounded-2xl border border-white/70 bg-white/90 p-4 backdrop-blur-md">
              <p className="text-sm font-bold text-violet-700">FOCUS</p>
              <p className="mt-1 font-extrabold text-slate-950">Front-end · UX/UI · Full-stack</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
export default Hero