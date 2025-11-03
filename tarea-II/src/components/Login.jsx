import { useForm } from "../hooks/useForm";

const Login = ({ handleLogin }) => {
  const { formValues, handleChange, handleReset } = useForm({
    email: "",
    password: "",
  });

  const { email, password } = formValues;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    handleLogin(email);
    handleReset();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>
      <input
        type="email"
        name="email"
        placeholder="Email"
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
      <button type="submit">Iniciar Sesión</button>
    </form>
  );
};

export default Login;
