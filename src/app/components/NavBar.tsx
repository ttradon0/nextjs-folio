"use client"
import Link from "next/link"
import { motion } from "framer-motion"
import { useState } from "react"

const NavBar = () => {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  return (
    <motion.nav initial={{ y:-20,opacity:0 }} animate={{ y:0,opacity:1 }} transition={{ duration:0.5 }} className="fixed inset-x-0 top-0 z-50 border-b border-white/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="#home" onClick={closeMenu} className="flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-600">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-violet-600 text-sm font-extrabold text-white shadow-lg shadow-violet-200">P</div>
          <p className="text-lg font-extrabold tracking-tight text-slate-950">POLIO</p>
        </Link>
        <button type="button" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen((current) => !current)} className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-slate-800 sm:hidden" aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}>
          <span className="text-xl" aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>
        <div id="primary-navigation" className={`${open ? "flex" : "hidden"} absolute left-5 right-5 top-[72px] flex-col gap-1 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl sm:static sm:flex sm:flex-row sm:items-center sm:gap-7 sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none`}>
          <Link href="#about" onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-600 transition-colors hover:text-violet-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 sm:p-0">เกี่ยวกับ</Link>
          <Link href="#projects" onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-600 transition-colors hover:text-violet-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 sm:p-0">ผลงาน</Link>
          <Link href="/contact" onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-600 transition-colors hover:text-violet-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 sm:p-0">ติดต่อ</Link>
          <Link href="#projects" onClick={closeMenu} className="mt-1 rounded-full bg-slate-950 px-5 py-3 text-center text-sm font-bold text-white shadow-lg shadow-slate-200 transition hover:-translate-y-0.5 hover:bg-violet-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 sm:mt-0 sm:py-2.5">ดูผลงาน</Link>
        </div>
      </div>
    </motion.nav>
  )
}
export default NavBar