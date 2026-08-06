import "./App.css";
import { Route, Routes } from "react-router";
import { HomePage } from './pages/HomePage';
import { Transaction } from './pages/transactions';
import { HomePage } from "./pages/HomePage";
import { Login } from "./pages/login";
import { Signup } from "./pages/signup";

function App() {
  return (
  <Routes>
   <Route path="/" element={<HomePage />} />
   <Route path="/transactions" element={<Transaction />} />
   </Routes>
  )
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Signup />} />
      <Route path="/" element={<HomePage />} />
    </Routes>
  );
}

export default App;
