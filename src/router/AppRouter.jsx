import { BrowserRouter, Routes, Route } from "react-router-dom"

import Login from "../pages/Login"
import Evaluacion from "../pages/Evaluacion"
import Dashboard from "../pages/Dashboard"
import DocenteResultados from "../pages/DocenteResultados"
import Gracias from "../pages/Gracias"
import PanelAlumno from "../pages/PanelAlumno"

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/panel-alumno" element={<PanelAlumno />} />
        <Route path="/evaluacion/:id" element={<Evaluacion />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/docente" element={<DocenteResultados />} />
        <Route path="/gracias" element={<Gracias />} />

      </Routes>
    </BrowserRouter>
  )
}