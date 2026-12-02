import { AuthProvider } from "./context/AuthContext";
import { NotificationProvider } from "./context/NotificationContext";
import { PeriodoProvider } from "./context/PeriodoContext";
import AppRoutes from "./routes/AppRoutes";
import "./App.css";

/** Raiz da aplicação: providers globais + rotas. */
export default function App() {
  return (
    <AuthProvider>
      <NotificationProvider>
        <PeriodoProvider>
          <AppRoutes />
        </PeriodoProvider>
      </NotificationProvider>
    </AuthProvider>
  );
}
