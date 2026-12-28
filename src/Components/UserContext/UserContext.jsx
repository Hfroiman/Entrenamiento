import { useEstate, createContext } from "react";

const UserContext = createContext({
    datos: 
        Apellido:"",
        Nombre:"",
        DNI:"",
        Email:"",
        Password:"",
        Meses:""
})

export const UserProvider =(Children)=>{
    const [datos, setDatos] = useEstate({Apellido:"", Nombre:"",DNI:"", Email:"", Password:"", Meses:""});
    console.log("datos ingresados son: " + datos );

    const VaciarDatos =()=>{
        setDatos({
            Apellido: "",
            Nombre: "",
            DNI: "",
            Email: "",
            Password: ""
        });
        setMeses([]);
    }

    const CargarDatosDelUsuario = (datosusuario) => {
        setDatos(datosusuario);  
    }

    return (<UserContext.Provider value={{datos, meses, VaciarDatos, CargarDatosDelUsuario }}>{Children}</UserContext.Provider>)
}