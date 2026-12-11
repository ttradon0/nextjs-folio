"use client"
import Link from "next/link"
import { motion } from "framer-motion"

const NavBar = () => {
  return (
    <motion.nav initial={{ y:-20,opacity:0 }} animate={{ y:0,opacity:1 }} transition={{ duration:0.5 }} className="fixed inset-x-0 top-0 z-50 border-b border-white/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
      <Link href="#home" className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-violet-600 text-sm font-extrabold text-white shadow-lg shadow-violet-200">T</div>
        <p className="text-lg font-extrabold tracking-tight text-slate-950">POLIO</p>
      </Link>
      <div className="flex items-center gap-5 text-sm font-semibold text-slate-600 sm:gap-7">
        <Link href="#about" className="hidden transition-colors hover:text-violet-700 sm:inline">เกี่ยวกับ</Link>
        <Link href="#projects" className="transition-colors hover:text-violet-700">ผลงาน</Link>
        <Link href="#projects" className="rounded-full bg-slate-950 px-4 py-2.5 text-white shadow-lg shadow-slate-200 transition hover:-translate-y-0.5 hover:bg-violet-700 sm:px-5">ดูผลงาน</Link>
      </div>
      </div>
    </motion.nav>
  )
}
export default NavBar