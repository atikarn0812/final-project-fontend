"use client";
import Link from "next/link";
import { links } from "@/utils/links";
import { useState } from "react";
import { CiMenuBurger } from "react-icons/ci";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { ThemeToggle } from "../theme/ThemeToggle";

function Navlinks() {
  const [statuslinks, setStatuslinks] = useState(false);

  const toggleLinks = () => {
    setStatuslinks(!statuslinks);
  };
  // const [selectIndex, setSelectIndex] = useState(0);
  return (
    <>
      {/* มือถือ */}
      <div className="md:hidden">
        <button onClick={() => toggleLinks()}>
          <CiMenuBurger />
        </button>
        {statuslinks && (
          <div className="fixed inset-30 top-0 z-50 right-0 h-full bg-white dark:bg-slate-800 shadow-2xl p-3">
            <div className="flex justify-between border-b py-3.5">
              <h3 className="text-2xl font-bold">เมนู</h3>
              <button onClick={() => setStatuslinks(false)}>
                <IoMdCloseCircleOutline size={23} />
              </button>
            </div>

            <div className="flex flex-col gap-y-2.5 py-3.5 text-xl">
              {links.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={index}
                    href={item.href}
                    onClick={() => setStatuslinks(false)}
                    className="flex items-center gap-2  transition duration-75 ease-out hover:scale-105 hover:text-slate-600  "
                  >
                    {Icon && <Icon size={17} />}
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <div className="flex items-center gap-3.5">
              <p>โหมด</p>
              <ThemeToggle />
            </div>
          </div>
        )}
      </div>

      {/* md */}
      <div className="hidden md:flex gap-6">
        {links.map((item, index) => {
          const Icon = item.icon;
          // const isOpen = selectIndex === index;
          return (
            <Link
              key={index}
              href={item.href}
              // onClick={() => setSelectIndex(index)}
              className="flex items-center text-sm lg:text-base md:gap-1 lg:gap-1.5 transition duration-400 ease-out hover:scale-105 hover:border-b-2   hover:text-blue-600  px-1 "
            >
              {Icon && <Icon />}
              {item.label}
            </Link>
          );
        })}
      </div>
    </>
  );
}

export default Navlinks;
