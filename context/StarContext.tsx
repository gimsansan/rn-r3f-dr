import React, { createContext, useState, ReactNode } from 'react';

export interface StarContextType {
  stars: number;
  setStars: (stars: number) => void;
}

export const StarContext = createContext<StarContextType>({
  stars: 0,
  setStars: () => {},
});

export const StarProvider = ({ children }: { children: ReactNode }) => {
  const [stars, setStars] = useState(0);

  return (
    <StarContext.Provider value={{ stars, setStars }}>
      {children}
    </StarContext.Provider>
  );
};
