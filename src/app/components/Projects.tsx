"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

const projects = [
  {
    img: "/tool1.png",
    live: "https://tt-dev.vercel.app/",
    source: "https://github.com/ttradon0/TTDev",
    title: "TTDev",
    category: "Full-stack",
    label: "ระบบจองห้องประชุมมหาวิทยาลัยที่รองรับ Guest Booking และ Admin Room Management",
    highlights: ["ตรวจสอบช่วงเวลาซ้อนกัน", "ระบบรอบพารามิเตอร์", "Supabase Auth & PostgreSQL"],
    tags: ["Next.js", "Supabase", "TypeScript"],
  },
  {
    img: "/calculator.jpg",
    live: "/calculator",
    source: "https://github.com/ttradon0/polio",
    title: "Calculator",
    category: "Front-end",
    label: "เครื่องคิดเลขบนเว็บที่เน้นอินเทอร์เฟซชัดเจน การตอบสนองทันที และการใช้งานบนมือถือ",
    highlights: ["การคำนวณแบบเรียลไทม์", "Responsive UI", "Keyboard-ready structure"],
    tags: ["React", "JavaScript", "CSS"],
  },
  {
    img: "/three.jpg",
    live: "/three",
    source: "https://github.com/ttradon0/polio",
    title: "3D Experience",
    category: "Interactive",
    label: "ประสบการณ์ 3D แบบโต้ตอบที่ทดลองโครงสร้างวัตถุ แสง กล้อง และ animation",
    highlights: ["Three.js rendering", "Interactive camera", "3D asset integration"],
    tags: ["Three.js", "React Three Fiber", "WebGL"],
  },
  {
    img: "/hamster-project.png",
    live: "https://hamster-project.vercel.app/",
    source: "https://github.com/ttradon0/hamster-project",
    title: "Hamster Project",
    category: "Front-end",
    label: "เว็บโต้ตอบที่เน้นศิลปะ ภาพประกอบ และการตอบสนองต่อผู้ใช้",
    highlights: ["Vanilla JavaScript", "Interactive assets", "Browser experience"],
    tags: ["HTML", "CSS", "JavaScript"],
  },
] as const

const filters = ["ทั้งหมด", "Front-end", "Full-stack", "Interactive"] as const

const Projects = () => {
  const [filter, setFilter] = useState<(typeof filters)[number]>("ทั้งหมด")
  const visibleProjects = filter === "ทั้งหมด" ? projects : projects.filter((project) => project.category === filter)

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.22em] text-violet-700">Selected work</p>
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">ผลงานล่าสุด</h2>
        </div>
        <p className="max-w-md leading-7 text-slate-500">ประสบการณ์ที่สร้างขึ้นเพื่อฝึกการแก้ปัญหา การออกแบบ UX/UI และการพัฒนาเว็บให้ใช้งานได้จริง</p>
      </div>

      <div className="mb-8 flex flex-wrap gap-2" aria-label="ตัวกรองผลงาน">
        {filters.map((item) => (
          <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={`rounded-full border px-4 py-2 text-sm font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 ${filter === item ? "border-violet-700 bg-violet-700 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-violet-700"}`}>
            {item}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {visibleProjects.map((project, index) => (
          <motion.article key={project.title} initial={{ y:30, opacity:0 }} whileInView={{ y:0, opacity:1 }} viewport={{ once:true, amount:0.2 }} transition={{ duration:0.45, delay:index * 0.06 }} className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-lg shadow-slate-200/40 transition duration-300 hover:-translate-y-2 hover:border-violet-200 hover:shadow-2xl hover:shadow-violet-100">
            <div className="relative h-60 overflow-hidden bg-slate-100">
              <Image className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={project.img} width={1000} height={650} alt={`ภาพตัวอย่าง ${project.title}`} />
              <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-white/90 px-3 py-1 text-xs font-extrabold text-violet-700 backdrop-blur">{project.category}</span>
            </div>
            <div className="p-6">
              <div className="mb-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-violet-50 px-3 py-1 text-xs font-extrabold text-violet-700">{tag}</span>
                ))}
              </div>
              <h3 className="text-2xl font-extrabold text-slate-950">{project.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{project.label}</p>
              <ul className="mt-4 space-y-2 text-sm font-semibold text-slate-600">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2"><span className="text-violet-600" aria-hidden="true">✓</span>{highlight}</li>
                ))}
              </ul>
              <div className="mt-6 flex gap-3">
                <Link href={project.live} target={project.live.startsWith("http") ? "_blank" : undefined} rel={project.live.startsWith("http") ? "noopener noreferrer" : undefined} className="rounded-full bg-violet-700 px-5 py-2.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-violet-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-600 focus-visible:ring-offset-2">Live demo</Link>
                <Link href={project.source} target="_blank" rel="noopener noreferrer" className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-extrabold text-slate-700 transition hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-600">Source code</Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default Projects
