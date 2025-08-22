import { useState } from "react";
import "./App.css";

export default function App() {
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <div className="login-container" role="main" aria-labelledby="login-title">
      <h1 id="login-title" className="login-title">Acesse sua conta</h1>

      <form className="login-form" noValidate>
        {/* Usuário */}
        <div className="form-group">
          <label htmlFor="username" className="login-label">
            Usuário
          </label>
          <input
            id="username"
            name="username"
            type="text"
            className="login-input"
            placeholder="Digite seu usuário"
            required
            autoComplete="username"
            autoFocus
          />
        </div>

        {/* Senha com toggle de visibilidade */}
        <div className="form-group">
          <label htmlFor="password" className="login-label">
            Senha
          </label>
          <div className="password-wrapper">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              className="login-input"
              placeholder="••••••••"
              required
              autoComplete="current-password"
            />
            <button
              type="button"
              className="show-password-btn"
              onClick={toggleShowPassword}
              aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
            >
              {showPassword ? "Ocultar" : "Mostrar"}
            </button>
          </div>
        </div>

        {/* Botão de envio */}
        <button type="submit" className="login-button">
          Entrar
        </button>
      </form>

      <p className="login-footer">
        Não tem conta? <a href="#" className="login-link">Cadastre-se</a>
      </p>
    </div>
  );
}
