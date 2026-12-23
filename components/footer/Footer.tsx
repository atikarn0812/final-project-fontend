import React from "react";
import Image from "next/image";
import { links } from "@/utils/links";
import Link from "next/link";
import { getCategories } from "@/services/courseService";
import { IoIosCall } from "react-icons/io";
import { IoIosMail } from "react-icons/io";

async function Footer() {
  const categoriess = await getCategories();
  return (
    <div className=" border-t-2 bg-sky-100 dark:bg-slate-800 border-blue-600 pt-3 ">
      <div className="max-w-5xl mx-auto w-full px-6 flex flex-col gap-y-2.5 md:grid grid-cols-12 py-3 ">
        <div className="hidden md:block col-span-3">
          <Link href={"/"} className="flex items-center">
            <Image
              src="/Logo-web.png"
              alt="Logo"
              width={1980}
              height={1080}
              className="w-17 h-17 "
            />
            <h1 className="font-bold text-2xl text-blue-900/70 dark:text-blue-600/90">
              Code Craft
            </h1>
          </Link>
        </div>

        <div className="col-span-3">
          <h4 className="text-lg font-semibold text-blue-900/70 dark:text-blue-600/90">
            เมนู
          </h4>

          {links.map((item, index) => (
            <Link key={index} href={item.href}>
              <p className="text-slate-700 dark:text-slate-300 text-base transition duration-300 ease-out hover:text-blue-600">
                {item.label}
              </p>
            </Link>
          ))}
        </div>
        <div className="col-span-3">
          <h4 className="text-lg font-semibold text-blue-900/70 dark:text-blue-600/90">
            หมวดหมู่
          </h4>
          {categoriess.map((url, index) => (
            <Link
              key={index}
              href={`/my-courses?category=${encodeURIComponent(url)}`}
              className="flex flex-col text-slate-700 dark:text-slate-300 text-base transition duration-300 ease-out hover:text-blue-600"
            >
              {url}
            </Link>
          ))}
        </div>
        <div className="col-span-3">
          <h4 className="text-lg font-semibold text-blue-900/70 dark:text-blue-600/90">
            ติดต่อ
          </h4>
          <p className="text-slate-700 dark:text-slate-300 flex gap-1.5 items-center text-base">
            <IoIosCall className="text-slate-500 dark:text-slate-300" />
            12-123-12-121
          </p>
          <p className="text-slate-700 dark:text-slate-300 flex gap-1.5 items-center text-base">
            <IoIosMail className="text-slate-500 dark:text-slate-300" />
            codecraft.th@gmail.com
          </p>
        </div>
      </div>
      <div className="bg-blue-600 py-2">
        <p className="text-white text-xs md:text-sm text-center">
          ©2026 Code Craft | Built with Next.js & Tailwind CSS
        </p>
      </div>
    </div>
  );
}

export default Footer;
