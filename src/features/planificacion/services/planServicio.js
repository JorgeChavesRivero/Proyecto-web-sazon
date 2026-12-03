import { menus } from '../data/menus';
import { recetas } from '../data/recetas';

const LATENCIA_MS = 300;

const responder = (datos) =>
  new Promise((resolve) => {
    setTimeout(() => resolve(structuredClone(datos)), LATENCIA_MS);
  });

export const planServicio = {
  async listarTodos() {
    return responder(menus);
  },

  async obtenerPlanSemanal(semana) {
    const plan = menus.find((menu) => menu.semana === Number(semana));

    if (!plan) {
      throw new Error(`No existe un plan para la semana ${semana}.`);
    }

    return responder(plan);
  },

  async obtenerRecetas() {
    return responder(recetas);
  },
};
