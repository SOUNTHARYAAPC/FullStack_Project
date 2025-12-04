import { Routes, Route } from "react-router-dom";
import TodoApp from "./TodoApp";
import OrderApp from "./OrderApp";
import LoginApp from "./LoginApp";
import Home from "./Home";
import Navbar from "./Navbar";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<LoginApp />} />
        <Route path="/todo" element={<TodoApp />} />
        <Route path="/order" element={<OrderApp />} />
      </Routes>
    </>
  );
}

export default App;
