"use client"

import Link from "next/link"
import { AiFillGithub, AiFillHome, AiFillInstagram, AiFillPhone } from "react-icons/ai"

const ContactPage = () => {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-24 sm:px-8">
      <Link href="/" className="fixed left-5 top-5 z-20 grid h-12 w-12 place-items-center rounded-full bg-slate-950 text-white shadow-xl shadow-slate-300 transition hover:-translate-y-1 hover:bg-violet-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2 sm:left-10 sm:top-10" aria-label="กลับหน้าแรก">
        <AiFillHome className="size-5" />
      </Link>
      <section className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.22em] text-violet-700">Contact</p>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-6xl">มาคุยกันได้เลย</h1>
          <p className="mx-auto mt-5 max-w-xl leading-8 text-slate-600">สนใจฝึกงาน งานประจำด้านพัฒนาเว็บ หรือพูดคุยเกี่ยวกับโปรเจกต์ สามารถติดต่อผ่านช่องทางด้านล่างได้ครับ</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          <a href="https://www.instagram.com/p.phx_zx/" target="_blank" rel="noopener noreferrer" className="flex min-h-52 flex-col items-center justify-center rounded-[1.75rem] border border-slate-200 bg-white p-6 text-center shadow-lg shadow-slate-200/40 transition hover:-translate-y-2 hover:border-pink-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500">
            <AiFillInstagram className="size-12 text-pink-600" />
            <p className="mt-5 font-extrabold text-slate-950">Instagram</p>
            <p className="mt-2 font-bold text-slate-500">@p.phx_zx</p>
          </a>
          <a href="https://github.com/ttradon0" target="_blank" rel="noopener noreferrer" className="flex min-h-52 flex-col items-center justify-center rounded-[1.75rem] border border-slate-200 bg-white p-6 text-center shadow-lg shadow-slate-200/40 transition hover:-translate-y-2 hover:border-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-600">
            <AiFillGithub className="size-12 text-slate-950" />
            <p className="mt-5 font-extrabold text-slate-950">GitHub</p>
            <p className="mt-2 font-bold text-slate-500">@ttradon0</p>
          </a>
          <a href="tel:+66946123741" className="flex min-h-52 flex-col items-center justify-center rounded-[1.75rem] border border-slate-200 bg-white p-6 text-center shadow-lg shadow-slate-200/40 transition hover:-translate-y-2 hover:border-violet-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-600">
            <AiFillPhone className="size-12 text-violet-700" />
            <p className="mt-5 font-extrabold text-slate-950">โทรศัพท์</p>
            <p className="mt-2 font-bold text-slate-500">+66 94 612 3741</p>
          </a>
        </div>
      </section>
    </main>
  )
}

export default ContactPage
