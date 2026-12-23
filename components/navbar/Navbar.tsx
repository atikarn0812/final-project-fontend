import Navlinks from "./Navlinks";
import { ThemeToggle } from "../theme/ThemeToggle";
import Logo from "./Logo";

function Navbar() {
  return (
    <div className="flex justify-between items-center gap-3.5 max-w-5xl mx-auto w-full px-6 pt-2.5 text-slate-500 dark:text-slate-300   ">
      <div className=" bg-white dark:bg-slate-900 shadow-md backdrop:backdrop-blur-md opacity-95 dark:opacity-90 py-2.5 px-2.5 rounded-4xl  w-full h-13 border-2 border-blue-700   flex justify-between  items-center">
        <div className="flex gap-6">
          <Logo />
        </div>
        <div className="hidden md:flex items-center px-8">
          <Navlinks />
        </div>
      </div>
      <div className="hidden md:flex bg-white dark:bg-slate-900  shadow-md backdrop:backdrop-blur-md opacity-95 dark:opacity-90 h-13 w-30 border-2 border-blue-700  justify-center items-center   gap-6 py-1.5 px-2.5 rounded-4xl">
        <p>เข้าสู่ระบบ</p>
      </div>
      <div className="md:hidden flex bg-white dark:bg-slate-900  shadow-md backdrop:backdrop-blur-md  h-13 w-20 border-2 border-blue-700  justify-center items-center   gap-6 py-1.5 px-2.5 rounded-4xl">
        <Navlinks />
      </div>
      <div className="hidden md:block border-2 bg-white dark:bg-slate-900  border-blue-700  justify-center items-center   rounded-full">
        <ThemeToggle />
      </div>
    </div>
  );
}

export default Navbar;
