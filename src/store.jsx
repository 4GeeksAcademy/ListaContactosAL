import React, { useReducer, createContext } from "react";


export const Context = createContext();


const initialState = {
  contacts: []
};

// Reducer
const reducer = (store, action) => {
  switch (action.type) {
    case "set_contacts":
      return { ...store, contacts: action.payload };
    default:
      return store;
  }
};


export const AppContextProvider = ({ children }) => {
  const [store, dispatch] = useReducer(reducer, initialState);

  return (
    <Context.Provider value={{ store, dispatch }}>
      {children}
    </Context.Provider>
  );
};