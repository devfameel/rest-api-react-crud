import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import AddUser from "./pages/AddUser";
import ManageUsers from "./pages/ManageUsers";
import EditStudent from "./pages/EditStudent";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddUser />} />
          <Route path="/manage" element={<ManageUsers />} />
          <Route path="/edit/:id" element={<EditStudent />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
