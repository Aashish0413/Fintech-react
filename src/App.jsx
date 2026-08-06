import './App.css'
import { Route, Routes } from "react-router";
import { HomePage } from './pages/HomePage';
import { Transaction } from './pages/transactions';

function App() {

  return (
  <Routes>
   <Route path="/" element={<HomePage />} />
   <Route path="/transactions" element={<Transaction />} />
   </Routes>
  )
}

export default App
