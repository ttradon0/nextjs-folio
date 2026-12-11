"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { FaCss3Alt, FaHtml5, FaNodeJs } from "react-icons/fa"
import { DiJavascript } from "react-icons/di"
import { SiTypescript, SiNextdotjs } from "react-icons/si"
import { TbBrandReact } from "react-icons/tb"

const About = () => {
  const tools = [
    [FaHtml5, "HTML"],
    [FaCss3Alt, "CSS"],
    [DiJavascript, "JavaScript"],
    [SiTypescript, "TypeScript"],
    [TbBrandReact, "React"],
    [SiNextdotjs, "Next.js"],
    [FaNodeJs, "Node.js"],
  ] as const

  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <div className="rounded-[2rem] border border-slate-200/70 bg-white/80 p-6 shadow-xl shadow-slate-200/40 sm:p-10 lg:p-14">
        <div className="text-center">
          <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.22em] text-violet-700">About me</p>
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">พัฒนาอย่างมีเป้าหมาย</h2>
        </div>
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <motion.div initial={{ y:30, opacity:0 }} whileInView={{ y:0, opacity:1 }} viewport={{ once:true }} className="overflow-hidden rounded-3xl bg-slate-100">
            <Image className="h-[420px] w-full object-cover" src="/phrad.jpg" width={1000} height={1000} alt="TTRADON" />
          </motion.div>
          <div className="space-y-7">
            <motion.p initial={{ y:30, opacity:0 }} whileInView={{ y:0, opacity:1 }} viewport={{ once:true }} className="text-lg leading-8 text-slate-600">
              ผมเริ่มต้นการพัฒนาจากการสร้างหน้าเว็บและทดลองกับเทคโนโลยีหลากหลายรูปแบบ ปัจจุบันกำลังศึกษาที่หลักสูตรวิศวกรรมคอมพิวเตอร์และเทคโนโลยีดิจิทัล จุฬาลงกรณ์มหาวิทยาลัย และพัฒนาทักษะผ่านโปรเจกต์จริงในด้าน Front-end, UX/UI และระบบจัดการข้อมูล โดยเน้นคุณภาพโค้ด ประสบการณ์ผู้ใช้ และการแก้ปัญหาอย่างเป็นระบบ
            </motion.p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 p-5 transition hover:-translate-y-1 hover:border-violet-200">
                <p className="text-sm font-bold text-slate-400">Education</p>
                <p className="mt-2 font-extrabold text-slate-950">CEDT · Year 1</p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-5 transition hover:-translate-y-1 hover:border-violet-200">
                <p className="text-sm font-bold text-slate-400">Focus</p>
                <p className="mt-2 font-extrabold text-slate-950">Web Development</p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-5 transition hover:-translate-y-1 hover:border-violet-200">
                <p className="text-sm font-bold text-slate-400">Goal</p>
                <p className="mt-2 font-extrabold text-slate-950">Build & Improve</p>
              </div>
            </div>
            <div>
              <p className="mb-4 text-sm font-extrabold uppercase tracking-[0.18em] text-violet-700">Tech stack</p>
              <div className="flex flex-wrap gap-3">
                {tools.map(([Icon, label]) => (
                  <div key={label} className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-700">
                    <Icon className="size-4" />
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
