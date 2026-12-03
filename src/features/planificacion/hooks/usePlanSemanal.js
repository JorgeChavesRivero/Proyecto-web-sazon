import { useEffect, useState } from 'react';
import { planServicio } from '../services/planServicio';
import { organizarSemana } from '../utils/planUtils';

const ESTADO_INICIAL = { semana: null, dias: [], error: null };

export function usePlanSemanal(semana) {
  const [resultado, setResultado] = useState(ESTADO_INICIAL);

  useEffect(() => {
    let activo = true;

    const cargarPlan = async () => {
      try {
        const [plan, recetas] = await Promise.all([
          planServicio.obtenerPlanSemanal(semana),
          planServicio.obtenerRecetas(),
        ]);

        if (activo) {
          setResultado({
            semana,
            dias: organizarSemana(plan.asignaciones, recetas),
            error: null,
          });
        }
      } catch (error) {
        if (activo) {
          setResultado({ semana, dias: [], error: error.message });
        }
      }
    };

    cargarPlan();

    return () => {
      activo = false;
    };
  }, [semana]);

  const cargando = resultado.semana !== semana;

  return {
    dias: cargando ? [] : resultado.dias,
    error: cargando ? null : resultado.error,
    cargando,
  };
}