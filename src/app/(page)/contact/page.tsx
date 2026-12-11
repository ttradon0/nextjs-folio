"use client"

import Link from "next/link"
import { AiFillGithub, AiFillHome, AiFillInstagram, AiFillPhone } from "react-icons/ai"

const ContactPage = () => {
  return (
    <main className="container mx-auto min-h-screen px-5 py-20 sm:px-10">
      <Link href="/" className="fixed left-10 top-10 z-20 rounded-full bg-purple-700 p-4 text-white shadow-md/50 transition duration-200 hover:-translate-y-1" aria-label="กลับหน้าแรก">
        <AiFillHome className="size-8" />
      </Link>

      <section className="mx-auto mt-16 max-w-3xl">
        <div className="mb-12 text-center">
          <p className="text-xl font-[600] text-shadow-lg">ช่องทางติดต่อ</p>
          <h1 className="mt-3 text-5xl font-[700] text-shadow-md/30 sm:text-6xl">
            ติดต่อ<span className="text-purple-700">ผม</span>
          </h1>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          <a href="https://www.instagram.com/p.phx_zx/" target="_blank" rel="noopener noreferrer" className="group flex min-h-52 flex-col items-center justify-center rounded-2xl border border-black/10 p-6 text-center shadow-md/20 transition duration-200 hover:-translate-y-2 hover:bg-gradient-to-br hover:from-purple-50 hover:to-pink-50">
            <AiFillInstagram className="size-12 text-pink-600" />
            <p className="mt-5 font-[800] text-lg">Instagram</p>
            <p className="mt-2 font-[600] text-black/60">@p.phx_zx</p>
          </a>

          <a href="https://github.com/ttradon0" target="_blank" rel="noopener noreferrer" className="group flex min-h-52 flex-col items-center justify-center rounded-2xl border border-black/10 p-6 text-center shadow-md/20 transition duration-200 hover:-translate-y-2 hover:bg-gray-50">
            <AiFillGithub className="size-12" />
            <p className="mt-5 font-[800] text-lg">GitHub</p>
            <p className="mt-2 font-[600] text-black/60">ttradon0</p>
          </a>

          <a href="tel:+66946123741" className="group flex min-h-52 flex-col items-center justify-center rounded-2xl border border-black/10 p-6 text-center shadow-md/20 transition duration-200 hover:-translate-y-2 hover:bg-purple-50">
            <AiFillPhone className="size-12 text-purple-700" />
            <p className="mt-5 font-[800] text-lg">โทรศัพท์</p>
            <p className="mt-2 font-[600] text-black/60">+66 94 612 3741</p>
          </a>
        </div>
      </section>
    </main>
  )
}

export default ContactPage
