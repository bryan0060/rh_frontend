import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { urlBase } from '../config'

export default function AgregarEmpleado() {

    let navigate = useNavigate();

    const [empleado, setEmpleado] = useState({
        nombre: "",
        departamento: "",
        sueldo: ""
    })

    const { nombre, departamento, sueldo } = empleado

    const onInputChange = (e) => {
        // Actualizamos el estado dinámicamente usando el 'name' del input
        setEmpleado({ ...empleado, [e.target.name]: e.target.value })
    }

    const onSubmit = async (e) => {
        e.preventDefault(); // Evita que los parámetros se vayan en la URL
        await axios.post(urlBase, empleado);
        // Redirigimos a la página de inicio
        navigate('/'); 
    }

    return (
        <div className="container">
            <div className="container text-center" style={{ margin: "30px" }}>
                <h3>Agregar Empleado</h3>
            </div>

            <form onSubmit={(e) => onSubmit(e)}>
                <div className="mb-3">
                    <label htmlFor="nombre" className="form-label">Nombre</label>
                    <input type="text" className="form-control" id="nombre" name="nombre" required={true} 
                        value={nombre} onChange={(e) => onInputChange(e)}/>
                </div>
                <div className="mb-3">
                    <label htmlFor="departamento" className="form-label">Departamento</label>
                    <input type="text" className="form-control" id="departamento" name="departamento" required={true} 
                        value={departamento} onChange={(e) => onInputChange(e)}/>
                </div>
                <div className="mb-3">
                    <label htmlFor="sueldo" className="form-label">Sueldo</label>
                    <input type="number" step="any" className="form-control" id="sueldo" name="sueldo" required={true} 
                        value={sueldo} onChange={(e) => onInputChange(e)}/>
                </div>
                
                <div className="text-center">
                    <button type="submit" className="btn btn-warning btn-sm me-3">Agregar</button>
                    <a href="/" className="btn btn-danger btn-sm">Regresar</a>
                </div>
            </form>
        </div>
    )
}