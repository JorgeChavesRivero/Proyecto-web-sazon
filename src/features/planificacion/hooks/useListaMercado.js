import { useCallback, useEffect, useState } from 'react';
import { mercadoServicio } from '../services/mercadoServicio';
import { planServicio } from '../services/planServicio';

const conEstadoItem = (items, idItem, comprado) =>
  items.map((item) => (item.id === idItem ? { ...item, comprado } : item));

function calcularResumen(plan, items, resumenBase = {}) {
  if (mercadoServicio && typeof mercadoServicio.resumir === 'function' && plan) {
    return mercadoServicio.resumir(plan, items);
  }

  const comprados = items.filter((item) => Boolean(item.comprado)).length;
  const porComprar = items.filter((item) => !item.comprado).length;

  return {
    recetas: resumenBase.recetas ?? 0,
    enDespensa: resumenBase.enDespensa ?? 0,
    porComprar,
    comprados,
  };
}

async function consultarListaDesdeServicio(idPlan) {
  if (typeof planServicio.obtenerListaMercado === 'function') {
    const datos = await planServicio.obtenerListaMercado(idPlan);
    if (Array.isArray(datos)) {
      return {
        idPlan: Number(idPlan) || 0,
        items: datos,
        resumen: calcularResumen(null, datos),
      };
    }
    return {
      idPlan: datos?.idPlan ?? (Number(idPlan) || 0),
      items: datos?.items ?? [],
      resumen: datos?.resumen ?? calcularResumen(null, datos?.items ?? []),
    };
  }

  const planes = await planServicio.listarTodos();
  const plan = planes.find((item) => item.id === Number(idPlan));
  if (!plan) throw new Error(`No existe el plan ${idPlan}.`);

  const items = mercadoServicio.consolidar(plan);
  return {
    idPlan: plan.id,
    items,
    resumen: mercadoServicio.resumir(plan, items),
  };
}

export function useListaMercado(idPlan) {
  const [resultado, setResultado] = useState({
    idPlan: null,
    plan: null,
    lista: {
      idPlan: Number(idPlan) || 0,
      items: [],
      resumen: { recetas: 0, enDespensa: 0, porComprar: 0, comprados: 0 },
    },
    error: null,
  });
  const [procesando, setProcesando] = useState(false);
  const [errorAccion, setErrorAccion] = useState(null);
  const [exito, setExito] = useState(null);

  useEffect(() => {
    if (!idPlan) return;
    let activo = true;

    const cargar = async () => {
      try {
        const datos = await consultarListaDesdeServicio(idPlan);
        if (activo) {
          setResultado((previo) => ({
            ...previo,
            idPlan,
            lista: datos,
            error: null,
          }));
        }
      } catch (err) {
        if (activo) {
          setResultado((previo) => ({
            ...previo,
            idPlan,
            error: err.message || 'No se pudo cargar la lista de mercado.',
          }));
        }
      }
    };

    cargar();
    return () => {
      activo = false;
    };
  }, [idPlan]);

  const recargar = useCallback(async () => {
    if (!idPlan) return;
    setProcesando(true);
    setErrorAccion(null);
    try {
      const datos = await consultarListaDesdeServicio(idPlan);
      setResultado((previo) => ({
        ...previo,
        idPlan,
        lista: datos,
        error: null,
      }));
    } catch (err) {
      setErrorAccion(err.message || 'No se pudo actualizar la lista de mercado.');
    } finally {
      setProcesando(false);
    }
  }, [idPlan]);

  const generar = async () => {
    if (!idPlan) return;
    setProcesando(true);
    setErrorAccion(null);
    setExito(null);
    try {
      const datos = await consultarListaDesdeServicio(idPlan);
      setResultado((previo) => ({
        ...previo,
        idPlan,
        lista: datos,
        error: null,
      }));
      const formateador = new Intl.NumberFormat('es-CO');
      setExito(
        `Lista generada: ${formateador.format(datos.resumen.porComprar)} ítems por comprar de ${formateador.format(datos.resumen.recetas)} recetas del plan.`,
      );
    } catch (err) {
      setErrorAccion(err.message || 'Ocurrió un error al generar la lista de mercado.');
    } finally {
      setProcesando(false);
    }
  };

  const cambiarEstadoItem = useCallback(
    async (idItem, comprado) => {
      setErrorAccion(null);

      setResultado((previo) => {
        const itemsActualizados = conEstadoItem(previo.lista.items, idItem, comprado);
        return {
          ...previo,
          lista: {
            ...previo.lista,
            items: itemsActualizados,
            resumen: calcularResumen(previo.plan, itemsActualizados, previo.lista.resumen),
          },
        };
      });

      if (typeof planServicio.marcarItemComprado !== 'function') {
        return;
      }

      try {
        await planServicio.marcarItemComprado(idItem, comprado);
      } catch (err) {
        setResultado((previo) => {
          const itemsRevertidos = conEstadoItem(previo.lista.items, idItem, !comprado);
          return {
            ...previo,
            lista: {
              ...previo.lista,
              items: itemsRevertidos,
              resumen: calcularResumen(previo.plan, itemsRevertidos, previo.lista.resumen),
            },
          };
        });
        setErrorAccion(err.message || 'No se pudo actualizar el ítem. Inténtalo de nuevo.');
      }
    },
    [],
  );

  const cargandoInicial = Boolean(idPlan) && resultado.idPlan !== idPlan;

  return {
    lista: resultado.lista,
    items: resultado.lista.items,
    cargando: cargandoInicial || procesando,
    error: errorAccion || (cargandoInicial ? null : resultado.error),
    exito,
    generar,
    recargar,
    cambiarEstadoItem,
  };
}