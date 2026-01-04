import MyAside from "../../organisms/MyAside/MyAside";
import Navbar from "../../organisms/Navbar/Navbar";

export default function HomePage() {
  return (
    <div className="flex gap-[1rem] h-full min-h-screen">
      <MyAside />
      <div className="w-full">
        <Navbar />
      </div>
    </div>
  );
}
