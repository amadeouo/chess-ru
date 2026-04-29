import { Route, Routes } from "react-router";
import Chess from "@/pages/chess";

export default function App() {
  return (
    <Routes>
      <Route index path="/" element={<Chess />} />
    </Routes>
  )
}