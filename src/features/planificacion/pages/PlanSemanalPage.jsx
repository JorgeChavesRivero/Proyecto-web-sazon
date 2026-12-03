import { useState } from 'react';
import { useParams } from 'react-router-dom';
import BalanceNutricional from '../components/BalanceNutricional';
import CalendarioSemanal from '../components/CalendarioSemanal';
import CronogramaDiario from '../components/CronogramaDiario';
import EstadoCarga from '../components/EstadoCarga';
import HistorialPlanes from '../components/HistorialPlanes';
import NuevoPlanModal from '../components/NuevoPlanModal';
import PestanasPlanificador from '../components/PestanasPlanificador';
import { usePlanSemanal } from '../hooks/usePlanSemanal';
import '../styles/Planificador.css';

export default function PlanSemanalPage() {
  const { semana: semanaUrl = 34 } = useParams();
  const [elegida, setElegida] = useState(null);
  const [vista, setVista] = useState('calendario');
  const [modalAbierto, setModalAbierto] = useState(false);
  const semana = elegida ?? Number(semanaUrl);
  const { plan, dias, recetas, cargando, error, errorAccion, agregar, quitar, vaciar } = usePlanSemanal(semana);

  const abrirSemana = (numero) => {
    setElegida(numero);
    setVista('calendario');
  };

  return (
    <div className="planificador-bloque">
      <PestanasPlanificador activa={vista} onCambiar={setVista} />
      <button type="button" className="planificador-btn" onClick={() => setModalAbierto(true)}>
        Crear plan semanal
      </button>
      <EstadoCarga cargando={cargando} error={error} />
      {errorAccion && <p role="alert" className="planificador-estado--error">{errorAccion}</p>}

      {plan && vista === 'calendario' && (
        <CalendarioSemanal key={plan.id} plan={plan} dias={dias} recetas={recetas} onAgregar={agregar} onQuitar={quitar} onVaciar={vaciar} />
      )}
      {plan && vista === 'cronograma' && <CronogramaDiario dias={dias} />}
      {plan && vista === 'balance' && <BalanceNutricional dias={dias} />}
      {vista === 'historial' && <HistorialPlanes semanaActiva={semana} onCargar={abrirSemana} />}

      {modalAbierto && (
        <NuevoPlanModal
          onCerrar={() => setModalAbierto(false)}
          onCreado={(nuevo) => {
            setModalAbierto(false);
            abrirSemana(nuevo.semana);
          }}
        />
      )}
    </div>
  );
}