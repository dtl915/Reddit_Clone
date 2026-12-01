import { Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Me } from "./pages/Me";
import { Register } from "./pages/Register";
import { Layout } from "./components/Layout";
import { RequireAuth } from "./components/RequireAuth";
export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        <Route element={<RequireAuth />}>
          <Route path="/auth/me" element={<Me />} />
        </Route>
      </Route>
    </Routes>
  );
}