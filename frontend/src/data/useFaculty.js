import { createContext, useContext } from 'react';

export const FacultyContext = createContext(null);

export const useFaculty = () => {
  const ctx = useContext(FacultyContext);
  if (!ctx) throw new Error('useFaculty must be used within FacultyProvider');
  return ctx;
};
