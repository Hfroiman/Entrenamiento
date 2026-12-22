import "./RutinaUser.css";

const RutinaUser = () => {
  return (
    <div className="RutinaUser-body">
        <section className="RutinaUser-user">
            <h2>Ernesto friman</h2>
        </section>
        <section className="RutinaUser-meses">
            <div className="RutinaUser-btnagregar">
                <button>Agregar nuevo mes</button>
            </div>
            <div className="RutinaUser-btnmeses">
                <button>Mes 1</button>
                <button>Mes 2</button>
                <button>Mes 3</button>
                <button>Mes 4</button>
            </div>
        </section>
    </div>
  );
};

export default RutinaUser;