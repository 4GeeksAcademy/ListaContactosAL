import { Outlet, Link } from "react-router-dom";

export const Layout = () => {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link> | <Link to="/create">Crear Contacto</Link>
      </nav>

     
      <Outlet />
    </div>
  );
};