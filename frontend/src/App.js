import { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CashflowLanding from './components/CashflowLanding';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<CashflowLanding />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;