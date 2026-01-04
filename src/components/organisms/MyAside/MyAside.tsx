import { FiHome } from "react-icons/fi";
import { BsBook, BsBookHalf } from "react-icons/bs";
import { Link } from "react-router-dom";
import type { IconType } from "react-icons/lib";

const navLinks: { icon: IconType; label: string; link: string }[] = [
  {
    icon: FiHome,
    label: "Discover",
    link: "/discover",
  },
  {
    icon: BsBook,
    label: "Category",
    link: "/category",
  },
  {
    icon: BsBookHalf,
    label: "My Library",
    link: "/library",
  },
];

export default function MyAside() {
  return (
    <aside className="flex justify-between flex-col w-[14.8rem] h-screen top-0 sticky p-[1rem] bg-gray-50 border-r border-gray-200">
      <div>
        <div className="mb-8 pb-4 border-b border-gray-300 font-bold text-xl">
          Inkshade Library
        </div>
        <ul className="space-y-2">
          {navLinks.map((item) => (
            <li key={item.link}>
              <Link
                to={item.link}
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-200 transition-colors w-full"
              >
                <item.icon className="w-5 h-5 text-gray-600" />
                <span className="font-medium text-gray-700">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <img
        src="/logo.jpg"
        alt="logo"
        className="rounded-md inset-0 w-full"
        height={120}
        width={120}
      />
    </aside>
  );
}
