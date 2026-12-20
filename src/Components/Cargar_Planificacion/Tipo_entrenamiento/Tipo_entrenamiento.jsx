import './Tipo_entrenamiento.css'

const Tipo_entrenamiento = () => {
    return (
        <div className=''>
            <section className='tipoentrenamiento'>
                <input type="text" placeholder='Tipo de entrenamiento'></input>
            </section>
            <section className='tipo_nombre'>
                <input type="text" placeholder='Nombre del entrenamiento'></input>
            </section>
            <section className='tipo_semana'>
                <h3>semana 1</h3>
                <input type="text" placeholder='Series'></input>
                <input type="text" placeholder='Repes'></input>
                <input type="text" placeholder='Descanso'></input>
            </section>
            <section className='tipo_semana'>
                <h3>semana 2</h3>
                <input type="text" placeholder='Series'></input>
                <input type="text" placeholder='Repes'></input>
                <input type="text" placeholder='Descanso'></input>
            </section>
            <section className='tipo_semana'>
                <h3>semana 3</h3>
                <input type="text" placeholder='Series'></input>
                <input type="text" placeholder='Repes'></input>
                <input type="text" placeholder='Descanso'></input>
            </section>
            <section className='tipo_semana'>
                <h3>semana 4</h3>
                <input type="text" placeholder='Series'></input>
                <input type="text" placeholder='Repes'></input>
                <input type="text" placeholder='Descanso'></input>
            </section>
        </div>
    )
}

export default Tipo_entrenamiento