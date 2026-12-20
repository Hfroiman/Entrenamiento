import './Cargar_Planificacion.css'
import Tipo_entrenamiento from './Tipo_entrenamiento/Tipo_entrenamiento'

const Cargar_Planificacion = () => {
  return (
    <div className='cargarplanificacion-body'>
        <section className='cargarplanificacion-fechas'>
          <input type="text" placeholder='MES'></input>
          <input type="text" placeholder='DIA'></input>
          <button>Confirmar</button>
          <button>Agregar nueva planificacion</button>
        </section>

        <section className='cargarplanificacion-'>
          <Tipo_entrenamiento/>
        </section>

        <section className='cargarplanificacion-'>
          <button>confirmar</button>
          <button>cancelar</button>
        </section>
    </div>
  )
}

export default Cargar_Planificacion