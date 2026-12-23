import { FaLaptopCode } from "react-icons/fa";
import { FaLayerGroup } from "react-icons/fa6";
import { FaClockRotateLeft } from "react-icons/fa6";
import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { SiTypescript } from "react-icons/si";
import { IoLogoJavascript } from "react-icons/io5";
import { FaReact } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { RiNextjsFill } from "react-icons/ri";

function WhyChoose() {
  return (
    <div className=" py-9">
      <div className="grid grid-cols-7 pb-6 text-2xl md:text-3xl lg:text-5xl animate-bounce ">
        <div className="col-span-1 flex justify-center ">
          <FaHtml5 className="text-orange-500" />
        </div>
        <div className="col-span-1 flex justify-center">
          <FaCss3Alt className="text-blue-600" />
        </div>
        <div className="col-span-1 flex justify-center">
          <IoLogoJavascript className="text-yellow-300" />
        </div>
        <div className="col-span-1 flex justify-center">
          <SiTypescript className="text-blue-700" />
        </div>

        <div className="col-span-1 flex justify-center">
          <FaReact className="text-sky-400" />
        </div>
        <div className="col-span-1 flex justify-center">
          <RiTailwindCssFill className="text-sky-400" />
        </div>
        <div className="col-span-1 flex justify-center">
          <RiNextjsFill />
        </div>
      </div>
      <div className="flex justify-center text-xl md:text-3xl font-semibold gap-2.5">
        <h3 className="">Why Choose</h3>
        <h3 className=" text-blue-600">Code Craft</h3>
      </div>
      <div className="w-full flex justify-center py-1.5">
        <p className="text-center text-sm md:text-base w-150">
          ที่ Code Craft
          เรานำประสบการณ์การทำงานจริงมาออกแบบเป็นบทเรียนที่เข้าใจง่าย
          ไม่เน้นท่องจำ แต่เน้นลงมือทำผ่านโปรเจกต์จริง
          เพื่อให้คุณต่อยอดสู่สายงาน Tech ได้อย่างมั่นใจ
        </p>
      </div>
      <div className="flex flex-col gap-y-3 md:grid grid-cols-12 py-4">
        <div className="col-span-4 flex flex-col items-center">
          <FaLaptopCode
            size={70}
            className="border border-blue-600 rounded-full p-4"
          />
          <p className="text-blue-600 font-semibold pt-2">
            เรียนรู้ผ่านโปรเจกต์จริง
          </p>
          <p className="text-xs lg:text-sm">
            ลงมือเขียนโค้ดสร้างชิ้นงานที่ใช้ได้จริง
          </p>
        </div>
        <div className="col-span-4 flex flex-col items-center ">
          <FaLayerGroup
            size={70}
            className="border border-blue-600 rounded-full p-4"
          />
          <p className="text-blue-600 font-semibold pt-2">
            เข้าใจง่าย เป็นขั้นตอน
          </p>
          <p className="text-xs lg:text-sm">
            ปูพื้นฐานจากง่ายไปยาก เรียนตามได้แม้ไม่มีพื้นฐาน
          </p>
        </div>
        <div className="col-span-4 flex flex-col items-center">
          <FaClockRotateLeft
            size={70}
            className="border border-blue-600 rounded-full p-4"
          />
          <p className="text-blue-600 font-semibold pt-2">
            เรียนได้ทุกที่ ตามจังหวะคุณ
          </p>
          <p className="text-xs lg:text-sm">
            ดูซ้ำได้ไม่จำกัด พร้อมระบบบันทึกความคืบหน้า
          </p>
        </div>
      </div>
    </div>
  );
}

export default WhyChoose;
