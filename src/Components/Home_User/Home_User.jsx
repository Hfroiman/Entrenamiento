import './Home_User.css'
import { NavLink } from 'react-router-dom'

const Home_User = () => {
    return (
        <section className='Home-contenedor'>
            <h1>ENTRENANDO</h1>
            <h2>¡Bienvenido, ah entrenar!</h2>
            <section>
                <div className="Home-Pefil">
                    <button>Perfil o logo del perfil</button>
                </div>
                <div className="Home-Meses">
                    <button><NavLink to={"/diaseleccionado"}> MES 1</NavLink></button>
                    <button>MES 2</button>
                    <button>MES 3</button>
                    <button>MES 4</button>
                    <button>MES 5</button>
                    <button>MES 6</button>
                </div>
            </section>
        </section>
    )
}

export default Home_User