import { Routes, Route, Navigate } from "react-router-dom";
import { getToken } from "./auth";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Interview from "./pages/Interview";

function Protected({ children }) {
  return getToken() ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route
        path="/"
        element={
          <Protected>
            <Interview />
          </Protected>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;