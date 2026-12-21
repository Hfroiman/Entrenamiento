import './Registrarse.css'

const Registrarse = () => {
  return (
    <div className="registrarse-body">
        <h1>¡Bienvenido a nuestra App!</h1>
        <h3>Carga tus datos y comenza a entrenar </h3>
        <section className="registrarse-Datos">
            <input type="text" placeholder="Ingresar DNI"></input>
            <input type="text" placeholder="Ingresar Apellido"></input>
            <input type="text" placeholder="Ingresar Nombre"></input>
        </section>
        <section className="registrarse-Datos">
            <input type="text" placeholder="Ingresar Email"></input>
            <input type="text" placeholder="Ingresar Constreseña para la app"></input>
        </section>
        <section className="registrarse-">
            <button>Confirmar registro</button>
            <button>Cancelar registro</button>
        </section>
    </div>
  )
}

export default Registrarse