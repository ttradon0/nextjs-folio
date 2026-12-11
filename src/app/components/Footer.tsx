import Link from "next/link"

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} TTRADON. All rights reserved.</p>
        <Link href="#home" className="font-bold text-white transition hover:text-violet-300">กลับขึ้นด้านบน ↑</Link>
      </div>
    </footer>
  )
}

export default Footer
