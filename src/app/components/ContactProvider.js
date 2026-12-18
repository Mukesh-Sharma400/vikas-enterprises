"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { ContactPopup } from "./ContactPopup";

const ContactContext = createContext({ openContact: () => {} });

// One contact popup for the whole site. Any component can open it with
// `openContact()`, or `openContact("Modular Kitchen")` to preselect a service.
export function ContactProvider({ children }) {
  const [popup, setPopup] = useState({ open: false, service: "" });

  const openContact = useCallback((service = "") => {
    setPopup({
      open: true,
      service: typeof service === "string" ? service : "",
    });
  }, []);

  const closeContact = useCallback(() => {
    setPopup({ open: false, service: "" });
  }, []);

  return (
    <ContactContext.Provider value={{ openContact }}>
      {children}
      {popup.open && (
        <ContactPopup
          defaultService={popup.service}
          handleClose={closeContact}
        />
      )}
    </ContactContext.Provider>
  );
}

export const useContact = () => useContext(ContactContext);
