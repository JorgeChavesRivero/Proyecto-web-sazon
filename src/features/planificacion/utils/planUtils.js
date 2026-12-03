export const DIAS_SEMANA = [
  { clave: 'lunes', nombre: 'Lunes', corto: 'Lun' },
  { clave: 'martes', nombre: 'Martes', corto: 'Mar' },
  { clave: 'miercoles', nombre: 'Miércoles', corto: 'Mié' },
  { clave: 'jueves', nombre: 'Jueves', corto: 'Jue' },
  { clave: 'viernes', nombre: 'Viernes', corto: 'Vie' },
  { clave: 'sabado', nombre: 'Sábado', corto: 'Sáb' },
  { clave: 'domingo', nombre: 'Domingo', corto: 'Dom' },
];

export const TIEMPOS_COMIDA = [
  { clave: 'desayuno', nombre: 'Desayuno' },
  { clave: 'almuerzo', nombre: 'Almuerzo' },
  { clave: 'cena', nombre: 'Cena' },
];

const buscarReceta = (asignaciones, recetas, dia, tiempo) => {
  const asignacion = asignaciones.find(
    (item) => item.dia === dia && item.tiempoComida === tiempo,
  );

  return recetas.find((receta) => receta.id === asignacion?.idReceta) ?? null;
};

export const organizarSemana = (asignaciones = [], recetas = []) =>
  DIAS_SEMANA.map((dia) => ({
    ...dia,
    comidas: TIEMPOS_COMIDA.map((tiempo) => ({
      ...tiempo,
      receta: buscarReceta(asignaciones, recetas, dia.clave, tiempo.clave),
    })),
  }));