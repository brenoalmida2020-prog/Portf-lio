export default function Tags({ itens }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {itens.map((item) => (
        <li key={item} className="border border-linha px-2.5 py-0.5 text-base text-azul-claro">
          {item}
        </li>
      ))}
    </ul>
  )
}
