import { useEffect, useState } from "react";
import api from "./services/api";

function App() {
  const [status, setStatus] = useState("");

  useEffect(() => {
    api.get("/")
      .then(res => setStatus(res.data.status))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Movie ML App 🎬</h1>
      <p>{status}</p>
    </div>
  );
}

export default App;
