import { Route, RouterProvider, Routes } from 'react-router';
import { HomePage } from "@/app/pages/HomePage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  );
}
