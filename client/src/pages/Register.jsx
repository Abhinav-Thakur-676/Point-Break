import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ email, password })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.msg || "Registration failed");
        setLoading(false);
        return;
      }

      // After successful register → go to login
      navigate("/login");
    } catch (err) {
      setError("Server error. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
  Register
</h2>


      {error && <p style={styles.error}>{error}</p>}

      <form onSubmit={handleRegister} style={styles.form}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? "Creating account..." : "Register"}
        </button>
      </form>
    </div>
  );
};

const styles = {
  container: {
  background: "#fff",
  padding: "30px",
  maxWidth: "400px",
  margin: "80px auto",
  borderRadius: "10px",
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
},
  form: {
  display: "flex",
  flexDirection: "column",
  gap: "15px"
},
  input: {
    padding: "10px",
    marginBottom: "15px",
    fontSize: "16px"
  },
  button: {
  padding: "12px",
  fontSize: "16px",
  borderRadius: "6px"
},
  error: {
    color: "red"
  }
};

export default Register;
