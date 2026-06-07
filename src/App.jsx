import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login_page";
import Employee from "./pages/employe";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/employee/:id" element={<Employee />} />
      </Routes>
    </BrowserRouter>
  );
}