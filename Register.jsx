import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = new FormData(e.target);

    try {
      await register({
        username: form.get("username"),
        password: form.get("password"),
      });

      navigate("/activities");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <>
      <h1>Register</h1>

      <form onSubmit={handleSubmit}>
        <input name="username" required />
        <input name="password" type="password" required />
        <button>Register</button>
      </form>

      {error && <p>{error}</p>}

      <Link to="/login">Login</Link>
    </>
  );
}
