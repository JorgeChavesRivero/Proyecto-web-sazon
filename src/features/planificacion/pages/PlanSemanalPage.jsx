import { useParams } from 'react-router-dom';
import CalendarioSemanal from '../components/CalendarioSemanal';
import EstadoCarga from '../components/EstadoCarga';
import { usePlanSemanal } from '../hooks/usePlanSemanal';

const SEMANA_POR_DEFECTO = '34';

export default function PlanSemanalPage() {
  const { semana = SEMANA_POR_DEFECTO } = useParams();
  const { dias, cargando, error } = usePlanSemanal(semana);

  return (
    <>
      <EstadoCarga cargando={cargando} error={error} />
      {!cargando && !error && <CalendarioSemanal semana={semana} dias={dias} />}
    </>
  );
}