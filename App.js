import { useState, useEffect } from "react";

function App() {
  const [password, setPassword] = useState("");
  const [authorized, setAuthorized] = useState(false);

  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);

  const login = async () => {
    try {
      const response = await fetch("http://localhost:5001/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          password
        })
      });

      const data = await response.json();

      if (data.success) {
        setAuthorized(true);
      } else {
        alert("Contraseña incorrecta");
      }
    } catch (error) {
      console.error(error);
      alert("No se pudo conectar al backend");
    }
  };

  useEffect(() => {
    if (!authorized) return;

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setUsuarios(data);
        setCargando(false);
      })
      .catch((error) => {
        console.error(error);
        setCargando(false);
      });
  }, [authorized]);

  if (!authorized) {
    return (
      <div style={{ padding: "20px" }}>
        <h1>Ingrese la contraseña</h1>

        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={login}>
          Entrar
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Lista de Usuarios</h1>

      {cargando ? (
        <p>Cargando datos...</p>
      ) : (
        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Usuario</th>
              <th>Correo</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((usuario) => (
              <tr key={usuario.id}>
                <td>{usuario.id}</td>
                <td>{usuario.name}</td>
                <td>{usuario.username}</td>
                <td>{usuario.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;