// AppRouter.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import NotFound from "../pages/NotFound";
import MainLayout from "../layouts/MainLayout";

import AgendarCita from "../pages/agendar-cita/AgendarCita";
import MisCitas from "../pages/mis-citas/MisCitas";
import Especialistas from "../pages/especialistas/Especialistas";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        
        {/* Rutas públicas */}
        <Route path="/" element={<Login />} />
        <Route path="/registro" element={<Register />} />

        {/* Rutas privadas con layout */}
        <Route
          path="/dashboard"
          element={
            <MainLayout>
              <Dashboard />
            </MainLayout>
          }
        />

        <Route
          path="/agendar"
          element={
            <MainLayout>
              <AgendarCita />
            </MainLayout>
          }
        />

        <Route
          path="/mis-citas"
          element={
            <MainLayout>
              <MisCitas />
            </MainLayout>
          }
        />

        <Route
          path="/especialistas"
          element={
            <MainLayout>
              <Especialistas />
            </MainLayout>
          }
        />

        {/* Página no encontrada */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

