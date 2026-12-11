"use client"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

const item = [
  { img: "/calculator.jpg", href: "/calculator", head: "CALCULATOR", label: "เว็บเครื่องคิดเลขที่ออกแบบอินเทอร์เฟซเรียบง่าย รองรับการคำนวณพื้นฐานและแสดงผลลัพธ์ทันทีจากการใช้งาน." },
  { img: "/three.jpg", href: "/three", head: "3D EXPERIENCE", label: "เว็บทดลองสร้างและแสดงผลโมเดล 3D แบบโต้ตอบด้วย Three.js เน้นการจัดการแสง วัตถุ และมุมมองในเบราว์เซอร์." },
  { img: "/tool1.png", href: "https://tt-dev.vercel.app/", head: "TTDEV", label: "ระบบจองห้องประชุมมหาวิทยาลัย พัฒนาด้วย Next.js และ Supabase รองรับการจอง การจัดการห้อง และระบบผู้ดูแล.", external: true },
  { img: "/hamster-project.png", href: "https://hamster-project.vercel.app/", head: "HAMSTER PROJECT", label: "เกมบนเว็บที่พัฒนาด้วย HTML, CSS และ JavaScript เน้นการโต้ตอบของผู้ใช้และการออกแบบภาพประกอบ.", external: true },
]

const Projects = () => {
  return (
    <div id="projects" className="container mx-auto h-screen pt-20 space-y-20 px-50">
      <motion.div initial={{ y: -100, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }} className="flex justify-center items-center text-6xl font-[700] text-shadow-md/30 space-x-5">
        <p>ผลงาน</p>
        <p className="text-purple-700">ล่าสุด</p>
      </motion.div>
      <motion.div initial={{ y: -100, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {item.map((item,index) => (
          <div key={index} className="w-full h-60 rounded-lg shadow-lg/20 overflow-hidden group hover:h-full duration-200 hover:-translate-y-10">
            <Image className="h-60" src={item.img} width={1000} height={1000} alt="todo" />
            <div className="p-7 flex flex-col justify-center items-center text-center space-y-3 scale-0 group-hover:scale-100">
              <p className="font-[800] text-xl text-purple-700">{item.head}</p>
              <p className="font-[600]">{item.label}</p>
              <Link href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noopener noreferrer" : undefined} className="text-lg text-center py-1 w-20 font-[700] rounded-sm shadow-md/20 hover:bg-purple-700 hover:text-white duration-200">Try</Link>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
export default Projects