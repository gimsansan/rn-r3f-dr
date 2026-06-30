import React, { createContext, useState, ReactNode } from 'react';

export interface ClearContextType {
  isCleared: boolean;
  setIsCleared: (cleared: boolean) => void;
}

export const ClearContext = createContext<ClearContextType>({
  isCleared: false,
  setIsCleared: () => {},
});

export const ClearProvider = ({ children }: { children: ReactNode }) => {
  const [isCleared, setIsCleared] = useState(false);

  return (
    <ClearContext.Provider value={{ isCleared, setIsCleared }}>
      {children}
    </ClearContext.Provider>
  );
};
