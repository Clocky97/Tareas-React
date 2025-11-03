import { useState } from "react";
import Login from "./components/Login";
import Registro from "./components/Registro";

function App() {
  const [user, setUser] = useState("");

  const handleLogin = (username) => {
    setUser(username);
  };

  const handleLogout = () => {
    setUser("");
  };

  return (
    <div>
      {user ? (
        <div>
          <h1>¡Hola de nuevo {user}!</h1>
          <button onClick={handleLogout}>Logout</button>
        </div>
      ) : (
        <>
          <Login handleLogin={handleLogin} />
          <Registro />
        </>
      )}
    </div>
  );
}

export default App;
