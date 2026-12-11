export const obtenerPuntosUsuario = async () => {
  try {
    // Simulo un pequeño delay para que la tarjeta muestre el estado de carga
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    return { 
      puntos: 1240, 
      nivel: 2,
      puntosParaSiguienteNivel: 760, 
      metaNivel: 2000 
    };
  } catch (error) {
    console.error("Error al traer los puntos:", error);
    throw new Error("No se pudieron cargar los puntos.");
  }
};