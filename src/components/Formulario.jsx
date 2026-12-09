import { useState } from "react"

function Formulario() {
    const enviar = (event) => {
        event.preventDefault()
        console.log("Formu enviado")
        console.log(form)
        setForm({ title: "", price: "", category: "" })
    }

    const [form, setForm] = useState({ title: "", price: "", category: "" })

    const manejarCambio = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value })
    }

    return (
      <>
        <form onSubmit={enviar}>
          <h3>Formulario</h3>
          <input name="title" value={form.title} onChange={manejarCambio} />
          <input name="price" value={form.price} onChange={manejarCambio} />
          <select
            name="category"
            value={form.category}
            onChange={manejarCambio}
          >
            <option value=""> Elige una categoría </option>
            <option value="electronica"> Electrónica </option>
            <option value="accesorios"> Accesorios </option>
            <option value="hogar"> Hogar </option>
          </select>
          <button type="submit"> Enviar </button>
        </form>
      </>
    );
}

export default Formulario;


