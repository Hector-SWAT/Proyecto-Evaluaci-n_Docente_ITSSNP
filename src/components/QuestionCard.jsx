export default function QuestionCard({ pregunta, onSelect }) {

  if (!pregunta) {
    return (
      <div className="p-6 text-center">
        Cargando pregunta...
      </div>
    )
  }

  const opciones = [
    { valor: 5, texto: "Excelente", color: "bg-success" },
    { valor: 4, texto: "Muy Bueno", color: "bg-good" },
    { valor: 3, texto: "Regular", color: "bg-medium" },
    { valor: 2, texto: "Deficiente", color: "bg-low" },
    { valor: 1, texto: "Muy Deficiente", color: "bg-bad" }
  ]

  return (
    <div className="bg-white shadow p-6 rounded-lg">

      <h3 className="text-lg font-semibold mb-2">
        {pregunta.criterio}
      </h3>

      <p className="mb-4">
        {pregunta.texto}
      </p>

      <div className="grid grid-cols-5 gap-2">

        {opciones.map((op) => (
          <button
            key={op.valor}
            onClick={() => onSelect(op.valor)}
            className={`${op.color} text-white p-2 rounded`}
          >
            {op.texto}
          </button>
        ))}

      </div>

    </div>
  )
}