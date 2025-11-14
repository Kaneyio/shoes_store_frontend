import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "../pages/Login";
import Shoes from "../pages/Shoe";
import { PrivateRoute } from "../services/Route/routeService";
import ManageShoes from "../pages/ManageShoes";
import ManageTypes from "../pages/ShoeTypes";

export default function AppRoutes() {
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/shoes" element={
          <PrivateRoute>
            <Shoes />
          </PrivateRoute>
        } />
        <Route path="/shoes/manage" element={
          <PrivateRoute>
            <ManageShoes/>
          </PrivateRoute>
        } />
        <Route path="/shoes/types" element={
          <PrivateRoute>
            <ManageTypes/>
          </PrivateRoute>
        } />
      </Routes>
    </BrowserRouter>
  )
}