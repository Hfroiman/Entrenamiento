import './InicioSesion.css'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { CargarDatosDelUsuario } from "../UserContext/UserContext";

const InicioSesion = () => {
    const navigate = useNavigate();
    const [mail, setMail] = useEstate("")
    const [pass, setPass] =useEstate("")

    const miFormulario =(e)=>{
        e.PreventDefault();
        ObtenerUsuarios();
        navigate("/Home");
    }
    async function ObtenerUsuarios() {
        try{
            const respuesta = await fetch('http://localhost:3000/Usuarios/Login',{
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({"Email": mail, "Password": pass});
        });
            const data = await respuesta.json();
            console.log(data);
            CargarDatosDelUsuario(data);
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <div className="Contenedor-iniciosesion">
            <section className="iniciosesion-img">
                <img src="/pesaslogo.jpg" alt="Logo del gimnasio" />
            </section>

            <section className="iniciosesion-body">
                <section className="iniciosesion-title">
                    <h3>¡Bienvenido de nuevo!</h3>
                    <p>
                        Accede a tus rutinas, registra tu entrenamiento
                        y seguí tu progreso.
                    </p>
                </section>

                <form className="iniciosesion-logueo" onSubmit="miFormulario">
                    <label htmlFor="email">Correo electrónico</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="tu@email.com"
                        className="iniciosesion-logueo-email"
                        autoComplete="email"
                        required
                        onChange={(e)=> setMail(e.target.value)}
                    />

                    <label htmlFor="password">Contraseña</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Ingresá tu contraseña"
                        className="iniciosesion-logueo-contraseña"
                        autoComplete="current-password"
                        required
                        onChange={(e)=> setPass(e.target.value)}
                    />

                    <div className="iniciosesion-olvidastecontraseña">
                        <a href="/recuperar-password">
                            ¿Olvidaste tu contraseña?
                        </a>
                    </div>
                    <button type="submit" className="iniciosesion-iniciar"><NavLink className="iniciosesion-iniciar" to={"/Home"}>Iniciar sesión</NavLink></button>
                </form>

                <section className="iniciosesion-btnes">
                    <div className="iniciosesion-separador">
                        <span>o</span>
                    </div>

                    <button type="button" className="iniciosesion-continuar">
                        <span className="google-icon">G</span>
                        Continuar con Google
                    </button>

                    <div className="iniciosesion-btn-registrate">
                        <p>¿No tenés una cuenta?</p>
                        <a href="/registro">Registrate</a>
                    </div>
                </section>
            </section>
        </div>
    )
}

export default InicioSesion