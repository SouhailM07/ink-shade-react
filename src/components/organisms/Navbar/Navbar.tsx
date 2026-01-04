import { CiSearch } from "react-icons/ci";
import { Input } from "../../ui/input";

export default function Navbar() {
  return (
    <header className="p-[1rem]">
      <nav className="flexBetween">
        <div className="relative flex items-center w-[24rem]">
          <CiSearch className="absolute translate-x-[1rem]" />
          <Input placeholder="search " className=" indent-[1.4rem]" />
        </div>
        <ul></ul>
      </nav>
    </header>
  );
}
