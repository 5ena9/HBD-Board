"use client";

import React, { createContext, useContext, useState } from "react";

const GuestbookContext = createContext(undefined);

export const GuestbookProvider = ({ children }) => {
  // Always true now: letters are stored in Supabase, so there is no
  // one-letter-per-browser limit anymore.
  const [available, setAvailable] = useState(true);
  
  // State for data
  const [data, setData] = useState({
    date: "",
    name: "",
    title: "",
    role: "Guest",
    about: "",
    handsome: 40,
    memories: "",
    message: "",
  });

  return (
    <GuestbookContext.Provider value={{
      data,
      setData,
      available,
      setAvailable
    }}>
      {children}
    </GuestbookContext.Provider>
  );
};

export const useGuestbook = () => {
  const context = useContext(GuestbookContext);
  if (!context) {
    throw new Error("useGuestbook must be used within a GuestbookProvider");
  }
  return context;
};