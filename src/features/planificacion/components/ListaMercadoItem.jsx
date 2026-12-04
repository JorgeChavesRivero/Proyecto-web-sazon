const formatearCantidad = (valor) => new Intl.NumberFormat('es-CO').format(Number(valor) || 0);

export default function ListaMercadoItem({ item, onCambiar }) {
  const clasesItem = [
    'planificador-lista-item',
    item.enDespensa ? 'planificador-lista-item--despensa' : '',
    item.comprado ? 'planificador-item-comprado' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <li className={clasesItem} data-on-cambiar={Boolean(onCambiar)}>
      <div className="planificador-lista-item__info">
        <strong className={item.comprado ? 'planificador-item-tachado' : ''}>
          {item.nombre}
        </strong>
        <span className="planificador-lista-item__cantidad">
          {formatearCantidad(item.cantidad)} {item.unidad}
        </span>
      </div>

      <span
        className={`planificador-lista-item__estado ${
          item.enDespensa
            ? 'planificador-lista-item__estado--despensa'
            : 'planificador-lista-item__estado--comprar'
        }`}
      >
        {item.enDespensa ? 'Ya en despensa' : item.comprado ? 'Comprado' : 'Por comprar'}
      </span>
    </li>
  );
}
