import './Home.css';
import { useState } from 'react';
import Home_User from "../Home_User/Home_User.jsx";
import Home_Admin from "../Admin/Home_Admin/Home_Admin.jsx";

const Home = () => {
  const [usuario, setUsuario] = useState(true);

  return (
    <div className="home-body">
      <section className="home-user">
        {usuario ? (
          <Home_User />
        ) : (
          <Home_Admin />
        )}
      </section>
    </div>
  );
};

export default Home;