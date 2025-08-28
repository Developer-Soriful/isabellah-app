import React, { createContext, useContext, useState } from "react";

const BusinessModeContext = createContext<{
  isBusinessMode: boolean;
  toggleMode: () => void;
  setIsBusinessMode: (value: boolean) => void;
}>({
  isBusinessMode: false,
  toggleMode: () => {},
  setIsBusinessMode: () => {},
});

export const BusinessModeProvider = ({ children }: { children: React.ReactNode }) => {
  const [isBusinessMode, setIsBusinessMode] = useState(false);

  const toggleMode = () => {
    setIsBusinessMode((prev) => !prev);
  };

  return (
    <BusinessModeContext.Provider value={{ isBusinessMode, toggleMode, setIsBusinessMode }}>
      {children}
    </BusinessModeContext.Provider>
  );
};

export const useBusinessMode = () => useContext(BusinessModeContext);
