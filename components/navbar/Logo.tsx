import React from "react";
import Image from "next/image";
import Link from "next/link";

function Logo() {
  return (
    <Link
      href={"/"}
      className="flex items-center gap-1.5 px-1.5  rounded-4xl  "
    >
      <Image
        src="/Logo-web.png"
        alt="Logo"
        width={1980}
        height={1080}
        className="w-13 h-13"
      />
      <h3 className="font-bold text-xl md:text-lg lg:text-xl text-blue-900/70 dark:text-blue-500">
        Code Craft
      </h3>
    </Link>
  );
}

export default Logo;
