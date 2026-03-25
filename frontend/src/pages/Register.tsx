import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { Link, useNavigate } from "react-router-dom";
import { Activity } from "lucide-react";

interface RegisterFormData {
  username: string;
  email: string;
  password: string;
}

interface AuthResult {
  success: boolean;
  message?: string;
}

const Register: React.FC = () => {
  const [formData, setFormData] = useState<RegisterFormData>({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState<string>("");
  const { register } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    if (formData.password.length < 6) {
      setError(t("register.errorPassword"));
      return;
    }
    const result: AuthResult = await register(formData.username, formData.email, formData.password);
    if (result.success) {
      navigate("/dashboard");
    } else {
      setError(result.message || "Registration failed");
    }
  };

  return (
    <div className="auth-page auth-page--register">
      <div className="auth-page__bg" aria-hidden="true">
        <div className="auth-page__glow auth-page__glow--register"></div>
      </div>

      <div className="container auth-page__container">
        <div className="row justify-content-center">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5">
            <div className="glass-card auth-card animate-fade-in">
              <div className="auth-card__icon-wrap">
                <div className="auth-card__icon-surface auth-card__icon-surface--emerald">
                  <Activity className="auth-card__icon auth-card__icon--emerald" />
                </div>
              </div>

              <h2 className="auth-card__title">{t("register.title")}</h2>
              <p className="auth-card__subtitle">{t("register.subtitle")}</p>

              {error && (
                <div className="alert auth-alert auth-alert--error" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="auth-form">
                <div className="mb-3">
                  <label htmlFor="register-username" className="form-label auth-form__label">
                    {t("register.username")}
                  </label>
                  <input
                    id="register-username"
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    className="form-control input-field auth-input"
                    placeholder={t("register.placeholder.username")}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="register-email" className="form-label auth-form__label">
                    {t("register.email")}
                  </label>
                  <input
                    id="register-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control input-field auth-input"
                    placeholder={t("register.placeholder.email")}
                    required
                  />
                </div>
                <div className="mb-0">
                  <label htmlFor="register-password" className="form-label auth-form__label">
                    {t("register.password")}
                  </label>
                  <input
                    id="register-password"
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="form-control input-field auth-input"
                    placeholder={t("register.placeholder.password")}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary auth-submit">
                  {t("register.createAccount")}
                </button>
              </form>

              <p className="auth-card__footer">
                {t("register.hasAccount")}{" "}
                <Link to="/auth/login" className="auth-card__link">
                  {t("register.signIn")}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
