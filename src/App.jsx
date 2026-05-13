import { Link, Route, Routes } from "react-router-dom";
import Gallery from "./pages/Gallery";
import Favorites from "./pages/Favorites";
import AdminInventory from "./pages/AdminInventory";
import AdminInventoryCreate from "./pages/AdminInventoryCreate";
import AdminInventoryEdit from "./pages/AdminInventoryEdit";
import AdminInventoryDetails from "./pages/AdminInventoryDetails";

export default function App() {
  return (
    <>
      <nav className="navbar">
        <Link to="/">Галерея</Link>
        <Link to="/favorites">Улюблені</Link>
        <Link to="/admin">Адмін-панель</Link>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<Gallery />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/admin" element={<AdminInventory />} />
          <Route path="/admin/create" element={<AdminInventoryCreate />} />
          <Route path="/admin/edit/:id" element={<AdminInventoryEdit />} />
          <Route path="/admin/:id" element={<AdminInventoryDetails />} />
        </Routes>
      </main>
    </>
  );
}