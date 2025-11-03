import { useState } from "react"

export const Form = () => {

    const [formulario, setFormulario] = useState({
        usuario: '', lastname: '', password: ''
    })

    const handleChange = (event) => {

        const { name, value } = event.target
        
        setFormulario({
            ...formulario,
            [name]: value
        })
    }

  return (
    <div>
        <input type="text" name="usuario" value={formulario.usuario} onChange={handleChange}/>
        <input type="text" name="lastname" value={formulario.lastname} onChange={handleChange}/>
        <input type="text" name="password" value={formulario.password} onChange={handleChange}/>

        <button onClick={()=>setFormulario({...formulario, usuario: 'boton'})}>Ver datos</button>
    </div>
  )
}
