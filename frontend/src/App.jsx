import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Home from "./Home";
import Detail from "./Detail";
import AddMedicine from "./AddMedicine";

function App() {
  return (
    <>
      <ToastContainer position="top-center" autoClose={3000} hideProgressBar={false} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detail/:id" element={<Detail />} />
        <Route path="/add" element={<AddMedicine />} />
      </Routes>
    </>
  );
}

export default App;