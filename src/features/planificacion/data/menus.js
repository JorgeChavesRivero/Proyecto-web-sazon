const asignar = (dia, tiempoComida, idReceta) => ({ dia, tiempoComida, idReceta });

export const menus = [
  {
    id: 1,
    semana: 34,
    asignaciones: [
      asignar('lunes', 'almuerzo', 1),
      asignar('martes', 'almuerzo', 2),
      asignar('miercoles', 'cena', 3),
      asignar('jueves', 'desayuno', 4),
      asignar('viernes', 'almuerzo', 5),
    ],
  },
  {
    id: 2,
    semana: 35,
    asignaciones: [asignar('lunes', 'desayuno', 6), asignar('jueves', 'cena', 3)],
  },
  {
    id: 3,
    semana: 36,
    asignaciones: [asignar('martes', 'almuerzo', 5), asignar('sabado', 'cena', 1)],
  },
  {
    id: 4,
    semana: 37,
    asignaciones: [asignar('miercoles', 'desayuno', 4), asignar('domingo', 'almuerzo', 2)],
  },
  {
    id: 5,
    semana: 38,
    asignaciones: [asignar('viernes', 'cena', 6)],
  },
];