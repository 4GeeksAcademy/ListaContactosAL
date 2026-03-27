import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Profile = () => {
  const { store, deleteContact } = useGlobalReducer();
  const { theId } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const found = store.contacts.find(c => c.id === parseInt(theId));
    setUser(found);
  }, [store.contacts, theId]);

  return (
    <div className="container mt-5">
      {user ? (
        <div className="card">
          <div className="card-body">
            <h3>{user.name}</h3>
            <p>{user.phone}</p>
            <p>{user.email}</p>
            <p>{user.address}</p>

            <button
              className="btn btn-danger mt-3"
              onClick={() => {
                if (window.confirm("¿Seguro que quieres eliminar este contacto?")) {
                  deleteContact(user.id);
                }
              }}
            >
              Eliminar
            </button>

            <Link to={`/edit/${user.id}`}>
              <button className="btn btn-warning mt-2">Editar</button>
            </Link>
          </div>
        </div>
      ) : (
        <p>Cargando...</p>
      )}
    </div>
  );
};