import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Leaf, Lock, Mail, ArrowRight, Loader2 } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Introduce email y contraseña");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post(`${API}/auth/login`, { email, password });
      localStorage.setItem("admin_token", res.data.token);
      localStorage.setItem("admin_user", JSON.stringify(res.data.user));
      toast.success("Sesión iniciada correctamente");
      navigate("/admin");
    } catch (err) {
      const detail = err.response?.data?.detail;
      const msg = typeof detail === "string" ? detail : "Error al iniciar sesión";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      data-testid="admin-login-page"
      className="min-h-screen bg-[#FAF9F6] flex items-center justify-center px-6"
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <a href="/" className="inline-flex items-center gap-2 mb-6">
            <Leaf className="w-6 h-6 text-[#4A5D23]" />
            <span className="font-['Outfit'] text-xl font-semibold text-[#2B2F2A]">
              Healthy Diet
            </span>
          </a>
          <h1 className="font-['Outfit'] text-3xl font-medium text-[#2B2F2A] mb-2">
            Panel de administración
          </h1>
          <p className="text-[#5C615A]">Accede para gestionar citas y leads</p>
        </div>

        <form
          onSubmit={handleLogin}
          data-testid="admin-login-form"
          className="bg-white rounded-3xl p-8 border border-[#4A5D23]/10 shadow-[0_8px_32px_rgba(43,47,42,0.04)]"
        >
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-[#2B2F2A] mb-1.5 block">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5C615A]" />
                <Input
                  data-testid="admin-email-input"
                  type="email"
                  placeholder="admin@healthydiet.es"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 pl-10 rounded-xl border-[#4A5D23]/15 bg-[#FAF9F6]"
                />
              </div>
            </div>

            <div>
              <label className="text-sm font-medium text-[#2B2F2A] mb-1.5 block">
                Contraseña
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#5C615A]" />
                <Input
                  data-testid="admin-password-input"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 pl-10 rounded-xl border-[#4A5D23]/15 bg-[#FAF9F6]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              data-testid="admin-login-submit"
              className="w-full flex items-center justify-center gap-2 rounded-full bg-[#4A5D23] text-white py-3.5 text-sm font-medium hover:bg-[#3D4D1D] transition-all duration-300 disabled:opacity-50 mt-2 group"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Iniciando sesión...
                </>
              ) : (
                <>
                  Acceder
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
