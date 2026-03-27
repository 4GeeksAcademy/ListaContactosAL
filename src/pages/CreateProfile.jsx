import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const CreateProfile = () => {
  const { addContact, updateContact, store } = useGlobalReducer();
  const navigate = useNavigate();
  const { theId } = useParams();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: ""
  });

  useEffect(() => {
    if (theId) {
      const contact = store.contacts.find(c => c.id === parseInt(theId));
      if (contact) setForm(contact);
    }
  }, [theId, store.contacts]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (theId) await updateContact(theId, form);
    else await addContact(form);
    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} className="container mt-5">
      <h2>{theId ? "Editar" : "Crear"} Contacto</h2>

      <input className="form-control mb-2" name="name" placeholder="Nombre" value={form.name} onChange={handleChange} />
      <input className="form-control mb-2" name="phone" placeholder="Teléfono" value={form.phone} onChange={handleChange} />
      <input className="form-control mb-2" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input className="form-control mb-2" name="address" placeholder="Dirección" value={form.address} onChange={handleChange} />

      <button className="btn btn-primary">{theId ? "Actualizar" : "Guardar"}</button>
    </form>
  );
};