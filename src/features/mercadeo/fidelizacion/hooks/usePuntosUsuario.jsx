import { createContext, useContext, useState } from 'react';

const FidelizacionContext = createContext();

export function FidelizacionProvider({ children }) {
  const [puntos, setPuntos] = useState(1240);
  const [nivel, setNivel] = useState(2);
  const puntosSiguienteNivel = 2000;

  const agregarPuntos = (cantidad) => {
    setPuntos((prev) => prev + cantidad);
  };

  return (
    <FidelizacionContext.Provider value={{ puntos, nivel, puntosSiguienteNivel, agregarPuntos }}>
      {children}
    </FidelizacionContext.Provider>
  );
}

export function usePuntosUsuario() {
  const context = useContext(FidelizacionContext);
  if (!context) {
    throw new Error('usePuntosUsuario debe usarse dentro de un FidelizacionProvider');
  }
  return context;
}