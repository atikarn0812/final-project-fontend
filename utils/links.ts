import { FaHome } from "react-icons/fa";
import { linksType } from "@/types/linksType";
import { FaBook } from "react-icons/fa";
import { FaBuilding } from "react-icons/fa";

export const links: linksType[] = [
  { href: "/", label: "หน้าเเรก", icon: FaHome },
  { href: "/my-courses", label: "คอร์สเรียน", icon: FaBook },
  { href: "/aboutUs", label: "เกี่ยวกับเรา", icon: FaBuilding },
];
