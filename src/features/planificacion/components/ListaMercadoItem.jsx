export default function ListaMercadoItem({ item, onCambiar }) {
  const comprado = Boolean(item?.comprado);
  const enDespensa = Boolean(item?.enDespensa);
  const nombre = item?.nombre ?? item?.producto ?? 'Ingrediente';
  const cantidadTexto =
    item?.cantidadTexto ??
    [item?.cantidad, item?.unidad, item?.presentacion].filter(Boolean).join(' ');
  const inputId = `planificador-item-check-${item?.id ?? nombre}`;

  const manejarCambio = (evento) => {
    if (typeof onCambiar === 'function') {
      onCambiar(item.id, evento.target.checked);
    }
  };

  const clasesItem = [
    'planificador-lista-item',
    comprado ? 'planificador-item-comprado' : '',
    enDespensa ? 'planificador-lista-item--despensa' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const clasesTexto = [
    'planificador-item-etiqueta',
    comprado ? 'planificador-item-tachado' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <li className={clasesItem} data-on-cambiar="true">
      <div className="planificador-lista-item__info">
        <input
          id={inputId}
          type="checkbox"
          className="planificador-item-checkbox"
          checked={comprado}
          onChange={manejarCambio}
          aria-label={`Marcar ${nombre} como comprado`}
        />
        <label htmlFor={inputId} className={clasesTexto}>
          <strong>{nombre}</strong>
        </label>
        {cantidadTexto && (
          <span className="planificador-lista-item__cantidad">{cantidadTexto}</span>
        )}
      </div>

      <span
        className={`planificador-lista-item__estado ${
          comprado || enDespensa
            ? 'planificador-lista-item__estado--despensa'
            : 'planificador-lista-item__estado--comprar'
        }`}
      >
        {comprado ? 'Comprado' : enDespensa ? 'En despensa' : 'Por comprar'}
      </span>
    </li>
  );
}