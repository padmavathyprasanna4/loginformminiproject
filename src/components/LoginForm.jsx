import { useState } from "react";
import "./LoginForm.css";

export default function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({ email: "", password: "" });

  const validate = () => {
    const newErrors = { email: "", password: "" };

    if (!email.trim()) newErrors.email = "Email is required.";
    if (!password.trim()) newErrors.password = "Password is required.";

    setErrors(newErrors);

    // valid if no error messages
    return !newErrors.email && !newErrors.password;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const isValid = validate();

    if (isValid) {
      alert(`Logged in!\nEmail: ${email}`);
      // reset (optional)
      setEmail("");
      setPassword("");
      setErrors({ email: "", password: "" });
    }
  };

  return (
    <div className="loginPage">
      <div className="loginCard">
        <h2 className="title">Login</h2>

        <form onSubmit={handleSubmit} className="form">
          <div className="field">
            <label className="label" htmlFor="email">Email</label>
            <input
              id="email"
              className={`input ${errors.email ? "inputError" : ""}`}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
            {errors.email && <p className="errorText">{errors.email}</p>}
          </div>

          <div className="field">
            <label className="label" htmlFor="password">Password</label>
            <input
              id="password"
              className={`input ${errors.password ? "inputError" : ""}`}
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
            {errors.password && <p className="errorText">{errors.password}</p>}
          </div>

          <button className="btn" type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
