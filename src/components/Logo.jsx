import simbolo from '../assets/btech-simbolo.png'
import nome from '../assets/btech-nome.png'

export default function Logo() {
  return (
    <span className="flex items-center gap-3">
      <img src={simbolo} alt="" className="h-9 w-auto" />
      <img src={nome} alt="Btech" className="h-6 w-auto" />
    </span>
  )
}
