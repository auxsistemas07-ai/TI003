import { useEffect, useState } from 'react'
import { ticketsIniciales } from './datos.js'
import './App.css'

function App() {
  const [tickets, setTickets] = useState(ticketsIniciales)
  const [busqueda, setBusqueda] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('Todos')
  const [filtroPrioridad, setFiltroPrioridad] = useState('Todas')
  const [seleccionadoId, setSeleccionadoId] = useState(ticketsIniciales[0].id)
  const [aviso, setAviso] = useState('')

  useEffect(() => {
    if (!aviso) return
    const temporizador = setTimeout(() => setAviso(''), 3000)
    return () => clearTimeout(temporizador)
  }, [aviso])

  const ticketsFiltrados = tickets.filter((t) => {
    const coincideTexto =
      t.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
      t.id.toLowerCase().includes(busqueda.toLowerCase())
    const coincideEstado = filtroEstado === 'Todos' || t.estado === filtroEstado
    const coincidePrioridad = filtroPrioridad === 'Todas' || t.prioridad === filtroPrioridad
    return coincideTexto && coincideEstado && coincidePrioridad
  })

  const seleccionado = tickets.find((t) => t.id === seleccionadoId)

  function marcarResuelto() {
    setTickets(
      tickets.map((t) =>
        t.id === seleccionadoId
          ? {
              ...t,
              estado: 'Resuelto',
              historial: [
                ...t.historial,
                { fecha: '2026-11-25 10:00', autor: 'Soporte 1', texto: 'Ticket marcado como resuelto.' },
              ],
            }
          : t,
      ),
    )
    setAviso(`El ticket ${seleccionadoId} se marcó como resuelto.`)
  }

  return (
    <div className="app">
      <a className="saltar" href="#lista">Saltar a la lista de tickets</a>
      <header className="encabezado">
        <h1>Panel de tickets</h1>
        <p>Seguimiento de solicitudes de soporte</p>
      </header>

      <div role="status" aria-live="polite">
        {aviso && <div className="aviso">{aviso}</div>}
      </div>

      <div className="contenido">
        <section className="lista" id="lista" aria-label="Lista de tickets">
          <div className="filtros">
            <label className="campo campo-busqueda">
              Buscar
              <input
                type="text"
                placeholder="Título o ID"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </label>
            <label className="campo">
              Estado
              <select value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}>
                <option>Todos</option>
                <option>Abierto</option>
                <option>En progreso</option>
                <option>Resuelto</option>
              </select>
            </label>
            <label className="campo">
              Prioridad
              <select value={filtroPrioridad} onChange={(e) => setFiltroPrioridad(e.target.value)}>
                <option>Todas</option>
                <option>Alta</option>
                <option>Media</option>
                <option>Baja</option>
              </select>
            </label>
          </div>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Título</th>
                <th>Prioridad</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {ticketsFiltrados.map((t) => (
                <tr
                  key={t.id}
                  className={t.id === seleccionadoId ? 'seleccionado' : ''}
                  onClick={() => setSeleccionadoId(t.id)}
                >
                  <td>{t.id}</td>
                  <td>
                    <button
                      type="button"
                      className="abrir-ticket"
                      aria-pressed={t.id === seleccionadoId}
                      onClick={(e) => {
                        e.stopPropagation()
                        setSeleccionadoId(t.id)
                      }}
                    >
                      {t.titulo}
                    </button>
                  </td>
                  <td>{t.prioridad}</td>
                  <td>{t.estado}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {ticketsFiltrados.length === 0 && <p>No hay tickets con esos filtros.</p>}
        </section>

        {seleccionado && (
          <section className="detalle">
            <h2>
              {seleccionado.id} · {seleccionado.titulo}
            </h2>
            <p>
              <strong>Solicitante:</strong> {seleccionado.solicitante}
            </p>
            <p>
              <strong>Área:</strong> {seleccionado.area}
            </p>
            <p>
              <strong>Prioridad:</strong> {seleccionado.prioridad}
            </p>
            <p>
              <strong>Estado:</strong> {seleccionado.estado}
            </p>
            <p>
              <strong>Creado:</strong> {seleccionado.creado}
            </p>
            <p>{seleccionado.descripcion}</p>

            <button onClick={marcarResuelto} disabled={seleccionado.estado === 'Resuelto'}>
              Marcar como resuelto
            </button>

            <h3>Historial</h3>
            <ul className="historial">
              {seleccionado.historial.map((h, i) => (
                <li key={i}>
                  <span>{h.fecha}</span> — <strong>{h.autor}</strong>: {h.texto}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  )
}

export default App
