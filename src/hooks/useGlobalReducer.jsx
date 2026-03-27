import { useContext } from "react";
import { Context } from "../store";

const useGlobalReducer = () => {
  const { store, dispatch } = useContext(Context);

  const API_URL = "https://playground.4geeks.com/contact";
  const AGENDA = "mi_agenda_personal_2024"; 
  
  const getContacts = async () => {
    try {
      const resp = await fetch(`${API_URL}/agendas/${AGENDA}/contacts`);
      const data = await resp.json();

      
      if (Array.isArray(data)) {
        dispatch({ type: "set_contacts", payload: data });
      } else if (Array.isArray(data.contacts)) {
        dispatch({ type: "set_contacts", payload: data.contacts });
      } else {
        dispatch({ type: "set_contacts", payload: [] });
      }
    } catch (error) {
      console.log("Error al obtener contactos:", error);
      dispatch({ type: "set_contacts", payload: [] });
    }
  };

  
  const addContact = async (contact) => {
    try {
      await fetch(`${API_URL}/agendas/${AGENDA}/contacts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact)
      });
      await getContacts();
    } catch (error) {
      console.log("Error al crear contacto:", error);
    }
  };

 
  const deleteContact = async (id) => {
    try {
      await fetch(`${API_URL}/agendas/${AGENDA}/contacts/${id}`, {
        method: "DELETE"
      });
      await getContacts();
    } catch (error) {
      console.log("Error al eliminar contacto:", error);
    }
  };


  const updateContact = async (id, updatedData) => {
    try {
      await fetch(`${API_URL}/agendas/${AGENDA}/contacts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData)
      });
      await getContacts();
    } catch (error) {
      console.log("Error al actualizar contacto:", error);
    }
  };

  return { store, getContacts, addContact, deleteContact, updateContact };
};

export default useGlobalReducer;