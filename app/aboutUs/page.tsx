import Image from "next/image";
import { FaLaptopCode } from "react-icons/fa";
import { FaLayerGroup } from "react-icons/fa";
import { FaChartLine } from "react-icons/fa";
import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { SiTypescript } from "react-icons/si";
import { IoLogoJavascript } from "react-icons/io5";
import { FaReact } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { RiNextjsFill } from "react-icons/ri";
import { GrFormNextLink } from "react-icons/gr";
import Link from "next/link";

function page() {
  return (
    <div className="max-w-5xl w-full mx-auto px-6 pt-21 pb-10 flex flex-col gap-y-10">
      <div className="flex flex-col gap-y-2">
        <h2 className="text-blue-600 font-bold text-2xl">เกี่ยวกับเรา</h2>
        <p className="text-sm md:text-base">
          Code Craft เป็นแพลตฟอร์มเรียนรู้การเขียนโค้ดและพัฒนาทักษะสาย Tech
          แบบครบวงจร ครอบคลุมตั้งแต่ Programming, Design, Data Science ไปจนถึง
          Marketing ผ่านบทเรียนที่ออกแบบมาให้เข้าใจง่ายและลงมือทำได้จริง
          ทั้งพื้นฐานอย่าง HTML, CSS, JavaScript ไปจนถึงเทคโนโลยีสมัยใหม่อย่าง
          TypeScript, React และ Next.js
          พร้อมระบบติดตามความคืบหน้าการเรียนเพื่อให้คุณกลับมาเรียนต่อได้ทุกเมื่อ
        </p>
      </div>
      <div className="flex flex-col md:grid grid-cols-12 gap-5 md:gap-13">
        <div className="col-span-4">
          <Image
            src="/GetToKnow.jpeg"
            alt=""
            width={1980}
            height={1080}
            className="w-full h-35 md:h-40 object-cover rounded-2xl shadow-md"
          />
        </div>
        <div className="col-span-8 flex flex-col gap-y-2">
          <h3 className="font-semibold text-2xl  text-blue-600">
            ทำความรู้จัก Code Craft
          </h3>
          <p className="font-semibold md:text-sm lg:text-base ">
            ปูพื้นฐานการเขียนโค้ดให้แข็งแกร่ง ผ่านการลงมือทำจริง
          </p>
          <p className="text-sm md:text-base text-slate-700 dark:text-slate-300">
            ที่ Code Craft
            เราเชื่อว่าการเขียนโค้ดที่ดีเริ่มต้นจากความเข้าใจและการลงมือทำจริง
            ไม่ใช่แค่การท่องจำทฤษฎี คอร์สเรียนของเราจึงถูกออกแบบมาให้เข้าใจง่าย
            เป็นขั้นตอน ผ่านโปรเจกต์ที่นำไปใช้ได้จริง
            เพื่อให้คุณพร้อมต่อยอดสู่สายอาชีพ Tech ได้อย่างมั่นใจ
          </p>
        </div>
      </div>
      <div className="grid grid-cols-12 bg-sky-50 dark:bg-slate-700 border border-sky-200 rounded-lg py-3.5">
        <div className="col-span-4 text-center">
          <h3 className="text-blue-600 text-md md:text-2xl font-bold">4</h3>
          <p className="text-xs lg:text-sm">หมวดหมู่หลัก</p>
        </div>
        <div className="col-span-4 text-center">
          <h3 className="text-blue-600 text-md md:text-2xl font-bold">3-4</h3>
          <p className="text-xs lg:text-sm">บทเรียนพร้อมโปรเจกต์จริง</p>
        </div>
        <div className="col-span-4 text-center">
          <h3 className="text-blue-600 text-md md:text-2xl font-bold">100%</h3>
          <p className="text-xs lg:text-sm">เรียนได้ตามจังหวะตัวเอง</p>
        </div>
      </div>
      <div className="flex flex-col items-center">
        <div className="flex gap-1.5">
          <h3 className="text-2xl font-bold">เเนวทางการเรียนที่</h3>
          <h3 className="text-2xl font-bold text-blue-600">Code Craft</h3>
        </div>
        <p>ออกเเบบมาเพื่อให้ผู้เรียนเข้าใจเเก่นเเละนำไปต่อยอดได้จริง</p>
        <div className="flex flex-col md:grid grid-cols-12 gap-2.5 pt-3.5">
          <div className="col-span-4 border flex flex-col gap-y-2 border-slate-400 rounded-xl p-4.5">
            <FaLaptopCode
              size={40}
              className="bg-sky-100 text-blue-600 p-2.5 rounded-full"
            />
            <h4 className="font-semibold">เน้นลงมือทำจริง</h4>
            <p className="dark:text-slate-300">
              ทุกบทเรียนออกแบบให้คุณฝึกเขียนโค้ดและสร้างชิ้นงานจริง
              ไม่ใช่แค่นั่งดูคลิป
            </p>
          </div>
          <div className="col-span-4 border flex flex-col gap-y-2 border-slate-400 rounded-xl p-4.5">
            <FaLayerGroup
              size={40}
              className="bg-sky-100 text-blue-600 p-2.5 rounded-full"
            />
            <h4 className="font-semibold">เนื้อหาเป็นขั้นตอน</h4>
            <p className="dark:text-slate-300">
              ปูพื้นฐานจากง่ายไปยาก เรียนตามได้ต่อเนื่องแม้เพิ่งเริ่มต้น
            </p>
          </div>
          <div className="col-span-4 border flex flex-col gap-y-2 border-slate-400 rounded-xl p-4.5">
            <FaChartLine
              size={40}
              className="bg-sky-100 text-blue-600 p-2.5 rounded-full"
            />
            <h4 className="font-semibold">ติดตามความคืบหน้าได้ตลอด</h4>
            <p className="dark:text-slate-300">
              ระบบบันทึกประวัติการเรียนให้คุณกลับมาเรียนต่อจากบทล่าสุดได้ทุกเมื่อ
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-y-2.5">
        <p className="text-center text-slate-600 dark:text-slate-300">
          เทคโนโลยีเเละเครื่องมือที่คุณจะได้เรียนรู้
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
          <div className="col-span-1 flex gap-1.5 items-center justify-center shadow-sm dark:shadow-white  p-2 rounded-4xl">
            <FaHtml5 size={20} className="text-orange-400" />
            <p className="text-xs md:text-base ">HTML</p>
          </div>
          <div className="col-span-1 flex gap-1.5 items-center justify-center shadow-sm dark:shadow-white  p-2 rounded-4xl">
            <FaCss3Alt size={20} className="text-blue-500" />
            <p className="text-xs md:text-base">CSS</p>
          </div>
          <div className="col-span-1 flex gap-1.5 items-center justify-center shadow-sm dark:shadow-white p-2 rounded-4xl">
            <IoLogoJavascript className="text-yellow-400" />
            <p className="text-xs md:text-base">JavaScript</p>
          </div>
          <div className="col-span-1 flex gap-1.5 items-center justify-center shadow-sm dark:shadow-white  p-2 rounded-4xl">
            <SiTypescript className="text-blue-500" />
            <p className="text-xs md:text-base">TypeScript</p>
          </div>
          <div className="col-span-1 flex gap-1.5 items-center justify-center shadow-sm  dark:shadow-white  p-2 rounded-4xl">
            <FaReact size={20} className="text-sky-400" />
            <p className="text-xs md:text-base">React</p>
          </div>
          <div className="col-span-1 flex gap-1.5 items-center justify-center shadow-sm dark:shadow-white  p-2 rounded-4xl">
            <RiTailwindCssFill className="text-sky-400" />
            <p className="text-xs md:text-base">tailwind css</p>
          </div>
          <div className="col-span-1 flex gap-1.5 items-center justify-center shadow-sm dark:shadow-white  p-2 rounded-4xl">
            <RiNextjsFill size={20} />
            <p className="text-xs md:text-base">Next.js</p>
          </div>
        </div>
      </div>
      <div className=" flex flex-col gap-y-1.5 md:grid grid-cols-12 bg-blue-600 p-8 rounded-xl">
        <div className="col-span-9">
          <h3 className="text-md md:text-2xl text-white font-bold">
            พร้อมเริ่มต้นสาย Tech เเล้วหรือยัง?
          </h3>
          <p className="text-slate-300 text-sm md:text-base">
            เลือกคอร์สเรียนที่เหมาะกับคุณเเล้วเริ่มลงมือทำได้ทันที
          </p>
        </div>
        <div className="col-span-3 flex items-center justify-end md:justify-normal">
          <Link href="/my-courses">
            <button
              type="button"
              className="flex items-center text-xs md:text-sm font-semibold text-blue-600  bg-white rounded-2xl py-1 px-2 md:py-2 md:px-3 transition duration-300 ease-out hover:scale-105 border  hover:bg-linear-to-r from-indigo-500 via-fuchsia-500 to-indigo-500 hover:text-white cursor-pointer"
            >
              ดูคอร์สเรียนทั้งหมด <GrFormNextLink size={20} />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default page;
