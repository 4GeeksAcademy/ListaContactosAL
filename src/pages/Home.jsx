import { useEffect } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Home = () => {
  const { store, getContacts } = useGlobalReducer();

  useEffect(() => { getContacts(); }, []);

  return (
    <div className="text-center mt-5">
      <h1>Contactos</h1>

      <Link to="/create">
        <button className="btn btn-success mb-3">Crear Contacto</button>
      </Link>

      <ol>
        {store.contacts.map((contact) => (
          <li key={contact.id}>
            <Link to={`/profile/${contact.id}`}>{contact.name}</Link>
          </li>
        ))}
      </ol>
    </div>
  );
};