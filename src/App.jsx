import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import InicioSesion from './Components/InicioSesion/InicioSesion'
import Registrarse from "./Components/Registrarse/Registrarse.jsx";
import Home from './Components/Home/Home.jsx'
import DiaSeleccionado from './Components/Dia_Seleccionado/DiaSeleccionado'
import Cargar_Planificacion from './Components/Admin/Cargar_Planificacion/Cargar_Planificacion'
import { UserProvider } from "./Components/UserContext/UserContext.jsx";


function App() {
  return (
    <BrowserRouter>
    <UserProvider>
      <Routes>
        <Route path='/' element={ <InicioSesion/>}/>
        <Route path='/Registrarse' element={ <Registrarse/>}/>
        <Route path='/Home' element={<Home_User/>}/>
        <Route path='/DiaSeleccionado' element={<DiaSeleccionado/>}/>
        <Route path='/cargar' element={<Cargar_Planificacion/>}/>
      </Routes>
      </UserProvider>
    </BrowserRouter>
  )
}

export default App
