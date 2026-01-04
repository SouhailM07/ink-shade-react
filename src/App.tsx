import { Route, Routes } from "react-router-dom";
import HomePage from "./components/pages/HomePage/HomePage";

export default function App() {
  return (
    <Routes>
      <Route path="/" Component={HomePage} />
    </Routes>
  );
}
