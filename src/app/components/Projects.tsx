"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

const projects = [
  {
    img: "/calculator.jpg",
    href: "/calculator",
    title: "Calculator",
    label: "เครื่องคิดเลขแบบเว็บที่ออกแบบอินเทอร์เฟซเรียบง่าย รองรับการคำนวณพื้นฐานและแสดงผลทันที",
    tags: ["JavaScript", "Web App"],
  },
  {
    img: "/three.jpg",
    href: "/three",
    title: "3D Experience",
    label: "ทดลองสร้างและแสดงผลโมเดล 3D แบบโต้ตอบผ่าน Three.js ในเบราว์เซอร์",
    tags: ["Three.js", "3D"],
  },
  {
    img: "/tool1.png",
    href: "https://tt-dev.vercel.app/",
    title: "TTDev",
    label: "ระบบจองห้องประชุมออนไลน์ รองรับการเลือกวันเวลา การตรวจสอบข้อมูล และระบบจัดการผู้ดูแล",
    tags: ["Next.js", "Supabase"],
    external: true,
  },
  {
    img: "/hamster-project.png",
    href: "https://hamster-project.vercel.app/",
    title: "Hamster Project",
    label: "เกมหรือประสบการณ์บนเว็บที่พัฒนาด้วย HTML, CSS และ JavaScript เน้นการโต้ตอบและภาพประกอบ",
    tags: ["HTML", "CSS", "JavaScript"],
    external: true,
  },
] as const

const Projects = () => {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.22em] text-violet-700">Selected work</p>
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">ผลงานล่าสุด</h2>
        </div>
        <p className="max-w-md text-slate-500">รวมโปรเจกต์ที่ทดสอบการพัฒนาเว็บ การออกแบบประสบการณ์ผู้ใช้ และการแก้ปัญหาในเวอร์ชันใช้งานจริง</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article key={project.title} initial={{ y:30, opacity:0 }} whileInView={{ y:0, opacity:1 }} viewport={{ once:true }} transition={{ duration:0.45, delay:index * 0.06 }} className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-lg shadow-slate-200/40 transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-violet-100">
            <div className="relative h-60 overflow-hidden bg-slate-100">
              <Image className="h-full w-full object-cover transition duration-500 group-hover:scale-105" src={project.img} width={1000} height={650} alt={project.title} />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent" />
            </div>
            <div className="p-6">
              <div className="mb-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-violet-50 px-3 py-1 text-xs font-extrabold text-violet-700">{tag}</span>
                ))}
              </div>
              <h3 className="text-2xl font-extrabold text-slate-950">{project.title}</h3>
              <p className="mt-3 min-h-12 leading-7 text-slate-600">{project.label}</p>
              <Link href={project.href} target={"external" in project ? "_blank" : undefined} rel={"external" in project ? "noopener noreferrer" : undefined} className="mt-5 inline-flex items-center gap-2 font-extrabold text-violet-700 transition hover:gap-3">
                เปิดโปรเจกต์
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default Projects
