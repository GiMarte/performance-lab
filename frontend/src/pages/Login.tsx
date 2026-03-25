import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { Link, useNavigate } from "react-router-dom";
import { Activity } from "lucide-react";

interface AuthResult {
  success: boolean;
  message?: string;
}

const Login: React.FC = () => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const result: AuthResult = await login(username, password);
    if (result.success) {
      navigate("/dashboard");
    } else {
      setError(result.message || "Login failed");
      setPassword("")
    }
  };

  return (
    <div className="auth-page auth-page--login">
      <div className="auth-page__bg" aria-hidden="true">
        <div className="auth-page__glow auth-page__glow--blue"></div>
        <div className="auth-page__glow auth-page__glow--emerald"></div>
      </div>

      <div className="container auth-page__container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5">
            <div className="glass-card auth-card animate-fade-in">
              <div className="auth-card__icon-wrap">
                <div className="auth-card__icon-surface auth-card__icon-surface--blue">
                  <Activity className="auth-card__icon auth-card__icon--blue" />
                </div>
              </div>

              <h2 className="auth-card__title">{t("login.title")}</h2>
              <p className="auth-card__subtitle">{t("login.subtitle")}</p>

              {error && (
                <div className="alert auth-alert auth-alert--error" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="auth-form">
                <div className="mb-3">
                  <label htmlFor="login-username" className="form-label auth-form__label">
                    {t("login.username")}
                  </label>
                  <input
                    id="login-username"
                    type="text"
                    value={username}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
                    className="form-control input-field auth-input"
                    placeholder={t("login.placeholder.username")}
                    required
                  />
                </div>
                <div className="mb-0">
                  <label htmlFor="login-password" className="form-label auth-form__label">
                    {t("login.password")}
                  </label>
                  <input
                    id="login-password"
                    type="password"
                    value={password}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                    className="form-control input-field auth-input"
                    placeholder={t("login.placeholder.password")}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary auth-submit">
                  {t("login.signIn")}
                </button>
              </form>

              <p className="auth-card__footer">
                {t("login.noAccount")}{" "}
                <Link to="/auth/register" className="auth-card__link">
                  {t("login.createOne")}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
