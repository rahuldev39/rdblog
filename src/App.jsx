import { Route, Routes } from "react-router"
import Home from "./pages/home/Home"
import MainLayout from "./layouts/MainLayout"
import Login from "./features/auth/pages/Login"
import AuthScreenLayout from "./layouts/AuthScreenLayout"
import Register from "./features/auth/pages/Register"
import ProtectedRoute from "./components/auth/ProtectedRoute"

function App() {
  return (
    <Routes>
      <Route element={<AuthScreenLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
      <Route element={<ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>}>
        <Route path="/" element={<Home />} />
      </Route>
    </Routes>
  )
}

export default App
