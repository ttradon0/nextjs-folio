import Link from "next/link"

const Footer = () => {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} POLIO · TTRADON</p>
        <div className="flex gap-5">
          <Link href="/contact" className="font-bold text-white transition hover:text-violet-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400">ติดต่อ</Link>
          <Link href="#home" className="font-bold text-white transition hover:text-violet-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400">กลับขึ้นด้านบน ↑</Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
