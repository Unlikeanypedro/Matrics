import { Route } from "react-router-dom";
import UnauthorizedPage from "../pages/shared/UnauthorizedPage";
import NotFoundPage from "../pages/shared/NotFoundPage";
import ErrorPage from "../pages/shared/ErrorPage";

export const privateRoutes = [
  <Route key="403" path="/403" element={<UnauthorizedPage />} />,
  <Route key="404" path="/404" element={<NotFoundPage />} />,
  <Route key="erro" path="/erro" element={<ErrorPage />} />,
];

export default privateRoutes;
