import './Home_Admin.css'
import RutinaUser from "./RutinaUser/RutinaUser.jsx";

const Home_Admin = () => {
  return (
    <div className="Home-admin-body">
      <h1>¡Bienvenido Admin!</h1>
      <section className="Home-admin-btns">
        <input type="text" placeholder="Usuario"></input>
        <button>Buscar</button>
      </section>
      <section className="Home-admin-users">
        <RutinaUser/>
      </section>
    </div>
  )
}

export default Home_Admin