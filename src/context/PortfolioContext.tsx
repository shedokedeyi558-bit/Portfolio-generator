import React, { createContext, useContext, type ReactNode } from 'react';
import { type PortfolioData, defaultPortfolioData } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface PortfolioContextType {
  data: PortfolioData;
  setData: (value: PortfolioData | ((val: PortfolioData) => PortfolioData)) => void;
  updateData: (key: keyof PortfolioData, value: any) => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [data, setData] = useLocalStorage<PortfolioData>('portfolio_data', defaultPortfolioData);

  const updateData = (key: keyof PortfolioData, value: any) => {
    setData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <PortfolioContext.Provider value={{ data, setData, updateData }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (context === undefined) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};
