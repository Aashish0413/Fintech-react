import "./App.css";
import { Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { Transaction } from "./pages/transactions";
import { Login } from "./pages/login";
import { Signup } from "./pages/signup";
import { Reports } from "./pages/reports";
import { PublicRoute } from "./components/PublicRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/transactions" element={<Transaction />} />
      <Route path="/reports" element={<Reports />} />

      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Signup />} />
      </Route>
    </Routes>
  );
}

export default App;
