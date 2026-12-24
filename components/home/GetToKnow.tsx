import Image from "next/image";
import { BiChevronRightCircle } from "react-icons/bi";
import Link from "next/link";

function GetToKnow() {
  return (
    <div className="flex flex-col sm:grid grid-cols-12 py-4 md:py-9 gap-5 md:gap-13">
      <div className="sm:col-span-4 md:col-span-6">
        <Image
          src="/GetToKnow.jpeg"
          alt=""
          width={1980}
          height={1080}
          className="w-full h-35 md:h-50 object-cover rounded-2xl shadow-md"
        />
      </div>
      <div className="sm:col-span-8 md:col-span-6 flex flex-col gap-y-2">
        <h3 className="font-semibold text-2xl  lg:text-3xl text-blue-600">
          Get To Know Code Craft
        </h3>
        <p className="font-semibold md:text-sm lg:text-base ">
          ปูพื้นฐานการเขียนโค้ดให้แข็งแกร่ง ผ่านการลงมือทำจริง
        </p>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          ที่ Code Craft
          เราเชื่อว่าการเขียนโค้ดที่ดีเริ่มต้นจากความเข้าใจและการลงมือทำจริง
          ไม่ใช่แค่การท่องจำทฤษฎี คอร์สเรียนของเราจึงถูกออกแบบมาให้เข้าใจง่าย
          เป็นขั้นตอน ผ่านโปรเจกต์ที่นำไปใช้ได้จริง
          เพื่อให้คุณพร้อมต่อยอดสู่สายอาชีพ Tech ได้อย่างมั่นใจ
        </p>
        <Link href="/aboutUs">
          <button className="bg-linear-to-r from-blue-600 via-blue-500 to-blue-400 text-white text-sm rounded-2xl p-1.5 w-30 flex gap-1 justify-center transition duration-300 ease-out hover:scale-105 cursor-pointer">
            อ่านเพิ่มเติม
            <BiChevronRightCircle size={15} className="h-5 " />
          </button>
        </Link>
      </div>
    </div>
  );
}

export default GetToKnow;
