import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();
  const { login } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("User not found, please register first!");
      return;
    }

    if (storedUser.email === email && storedUser.password === password) {
      setLoading(true);
      login(storedUser);

      setTimeout(() => {
        nav("/dashboard");
      }, 1500);
    } else if (storedUser.email === email && storedUser.password !== password) {
      alert("Incorrect password");
    } else {
      alert("User not found");
    }
  };

  return (
    <div className="container py-8">
      <div className="card p-6 max-w-xl mx-auto">
        <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

        {loading ? (
          <p className="text-center text-lg font-medium text-pink-500">
            Please wait...
          </p>
        ) : (
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              required
              placeholder="Email"
              className="w-full rounded-xl px-3 py-2 border"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              required
              placeholder="Password"
              className="w-full rounded-xl px-3 py-2 border"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              type="submit"
              className="w-full px-4 py-2 rounded-xl bg-pink-500 hover:bg-pink-600 text-white transition"
            >
              Login
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
