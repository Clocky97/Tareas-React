import { useForm } from "../hooks/useForm";

const Registro = () => {
  const { formValues, handleChange, handleReset } = useForm({
    username: "",
    email: "",
    password: "",
    firstname: "",
    lastname: "",
  });

  const { username, email, password, firstname, lastname } = formValues;

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Datos del registro:", formValues);
    handleReset();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Registro</h2>
      <input
        type="text"
        name="username"
        placeholder="Nombre de usuario"
        value={username}
        onChange={handleChange}
      />
      <input
        type="email"
        name="email"
        placeholder="Correo electrónico"
        value={email}
        onChange={handleChange}
      />
      <input
        type="password"
        name="password"
        placeholder="Contraseña"
        value={password}
        onChange={handleChange}
      />
      <input
        type="text"
        name="firstname"
        placeholder="Nombre"
        value={firstname}
        onChange={handleChange}
      />
      <input
        type="text"
        name="lastname"
        placeholder="Apellido"
        value={lastname}
        onChange={handleChange}
      />
      <button type="submit">Registrarse</button>
    </form>
  );
};

export default Registro;
