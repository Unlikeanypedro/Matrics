import { Route } from "react-router-dom";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import RecoverPasswordPage from "../pages/auth/RecoverPasswordPage";

export const authRoutes = [
  <Route key="login" path="/login" element={<LoginPage />} />,
  <Route key="register" path="/register" element={<RegisterPage />} />,
  <Route key="recuperar" path="/recuperar-senha" element={<RecoverPasswordPage />} />,
];

export default authRoutes;
