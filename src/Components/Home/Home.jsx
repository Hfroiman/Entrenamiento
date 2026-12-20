import './Home.css'
import { NavLink } from 'react-router-dom'

const Home = () => {
    return (
        <section className='Home-contenedor'>
            <h1>ENTRENANDO</h1>
            <section>
            <button><NavLink to={"/diaseleccionado"}> MES 1</NavLink></button>
            <button>MES 2</button>
            <button>MES 3</button>
            <button>MES 4</button>
            <button>MES 5</button>
            <button>MES 6</button>
            </section>
        </section>
    )
}

export default Home