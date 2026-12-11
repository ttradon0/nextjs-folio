"use client"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

const Hero = () => {
  return (
    <div className="container mx-auto py-24 sm:py-50 px-5 sm:px-10 lg:px-20 space-y-7 relative">
      <div className="text-4xl sm:text-5xl lg:text-7xl font-[600] text-shadow-lg tracking-wider flex flex-wrap gap-x-3">
        <motion.p initial={{ x: -100, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }}>สวัสดีครับ ผม</motion.p>
        <motion.p initial={{ x: 100, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} className="text-purple-800">TTRADON</motion.p>
        <motion.p initial={{ x: 100, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} className="animate-waving">👋</motion.p>
      </div>
      <motion.p initial={{ y: -100, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} className="w-full lg:w-1/2 text-base sm:text-lg text-black/50 font-[600] text-shadow-sm leading-8">ผมเป็นนิสิตวิศวกรรมคอมพิวเตอร์และเทคโนโลยีดิจิทัล (CEDT) จุฬาลงกรณ์มหาวิทยาลัย ปี 1 และเป็น Full Stack Developer ที่สนใจพัฒนาเว็บแอปพลิเคชันแบบครบวงจร ตั้งแต่การออกแบบ Front-end และ UX/UI ไปจนถึงการพัฒนา Back-end การเชื่อมต่อฐานข้อมูล และการสร้างระบบที่ใช้งานได้จริง ผ่านโปรเจกต์ด้วย Next.js, Node.js และ Supabase</motion.p>
      <motion.div initial={{ y: 100, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} className="space-x-5">
        <Link href={"#about"} className="text-white bg-black border-2 border-black py-2 px-7 rounded-sm font-[700] relative before:absolute before:h-full before:w-0 before:top-1/2 before:left-1/2 before:-translate-y-1/2 before:-translate-x-1/2 before:bg-white hover:before:w-full before:duration-200 hover:text-black duration-100 before:-z-20 z-10">ดูข้อมูลเพิ่มเติม</Link>
        <Link href={"/contact"} className="text-black border-2 border-black py-2 px-7 rounded-sm font-[700] relative before:absolute before:h-full before:w-0 before:top-1/2 before:left-1/2 before:-translate-y-1/2 before:-translate-x-1/2 before:bg-black hover:before:w-full before:duration-200 hover:text-white duration-100 before:-z-20 z-10">ติดต่อผม</Link>
      </motion.div>
      <motion.div initial={{ x: 100, opacity: 0 }} whileInView={{ x: 0, opacity: 1 }} className="hidden lg:block absolute right-10 top-2/5" drag>
        <Image src={"/tool1.png"} height={190} width={190} alt="." draggable="false" />
      </motion.div>
      <motion.div initial={{ y: -100, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} className="hidden lg:block absolute right-80 top-1/5" drag>
        <Image src={"/tool2.png"} height={190} width={190} alt="." draggable="false" />
      </motion.div>
    </div>
  )
}
export default Hero