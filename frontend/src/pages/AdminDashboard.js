import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import CalendarSettings from "@/components/CalendarSettings";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Leaf,
  CalendarDays,
  Users,
  TrendingUp,
  Clock,
  LogOut,
  Trash2,
  CheckCircle,
  XCircle,
  RotateCcw,
  Loader2,
  Settings,
} from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

function getAuthHeaders() {
  const token = localStorage.getItem("admin_token");
  return { Authorization: `Bearer ${token}` };
}

const PROGRAM_LABELS = {
  "4weeks": "4 Semanas",
  "8weeks": "8 Semanas",
  "12weeks": "12 Semanas",
  undecided: "Sin decidir",
  "": "No indicado",
};

const STATUS_STYLES = {
  confirmed: "bg-[#4A5D23]/10 text-[#4A5D23]",
  completed: "bg-[#D4A373]/15 text-[#D4A373]",
  cancelled: "bg-red-50 text-red-600",
};

const STATUS_LABELS = {
  confirmed: "Confirmada",
  completed: "Completada",
  cancelled: "Cancelada",
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("appointments");
  const [stats, setStats] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");

  const fetchData = useCallback(async () => {
    try {
      const headers = getAuthHeaders();
      const [statsRes, apptsRes, leadsRes] = await Promise.all([
        axios.get(`${API}/admin/stats`, { headers }),
        axios.get(`${API}/admin/appointments`, { headers }),
        axios.get(`${API}/admin/leads`, { headers }),
      ]);
      setStats(statsRes.data);
      setAppointments(apptsRes.data);
      setLeads(leadsRes.data);
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        localStorage.removeItem("admin_token");
        localStorage.removeItem("admin_user");
        navigate("/admin/login");
        return;
      }
      toast.error("Error al cargar datos");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      navigate("/admin/login");
      return;
    }
    fetchData();
  }, [navigate, fetchData]);

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(
        `${API}/admin/appointments/${id}`,
        { status },
        { headers: getAuthHeaders() }
      );
      toast.success(`Cita marcada como ${STATUS_LABELS[status]?.toLowerCase()}`);
      fetchData();
    } catch {
      toast.error("Error al actualizar");
    }
  };

  const deleteAppointment = async (id) => {
    if (!window.confirm("¿Eliminar esta cita permanentemente?")) return;
    try {
      await axios.delete(`${API}/admin/appointments/${id}`, {
        headers: getAuthHeaders(),
      });
      toast.success("Cita eliminada");
      fetchData();
    } catch {
      toast.error("Error al eliminar");
    }
  };

  const deleteLead = async (id) => {
    if (!window.confirm("¿Eliminar este lead permanentemente?")) return;
    try {
      await axios.delete(`${API}/admin/leads/${id}`, {
        headers: getAuthHeaders(),
      });
      toast.success("Lead eliminado");
      fetchData();
    } catch {
      toast.error("Error al eliminar");
    }
  };

  const logout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
    navigate("/admin/login");
  };

  const filteredAppointments =
    statusFilter === "all"
      ? appointments
      : appointments.filter((a) => a.status === statusFilter);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#4A5D23]" />
      </div>
    );
  }

  return (
    <div data-testid="admin-dashboard" className="min-h-screen bg-[#FAF9F6]">
      {/* Header */}
      <header className="bg-white border-b border-[#4A5D23]/10 px-6 md:px-12 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Leaf className="w-5 h-5 text-[#4A5D23]" />
            <span className="font-['Outfit'] text-lg font-semibold text-[#2B2F2A]">
              Healthy Diet
            </span>
            <span className="text-xs bg-[#4A5D23]/10 text-[#4A5D23] px-2.5 py-1 rounded-full font-medium">
              Admin
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="/"
              className="text-sm text-[#5C615A] hover:text-[#4A5D23] transition-colors"
            >
              Ver web
            </a>
            <button
              onClick={logout}
              data-testid="admin-logout-btn"
              className="flex items-center gap-2 text-sm text-[#5C615A] hover:text-red-600 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Salir
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-8">
        {/* Stats */}
        {stats && (
          <div
            data-testid="admin-stats"
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
          >
            {[
              {
                label: "Citas totales",
                value: stats.total_appointments,
                icon: CalendarDays,
                color: "text-[#4A5D23]",
                bg: "bg-[#4A5D23]/8",
              },
              {
                label: "Confirmadas",
                value: stats.confirmed,
                icon: CheckCircle,
                color: "text-[#4A5D23]",
                bg: "bg-[#4A5D23]/8",
              },
              {
                label: "Leads totales",
                value: stats.total_leads,
                icon: Users,
                color: "text-[#D4A373]",
                bg: "bg-[#D4A373]/10",
              },
              {
                label: "Citas hoy",
                value: stats.today_appointments,
                icon: Clock,
                color: "text-[#4A5D23]",
                bg: "bg-[#4A5D23]/8",
              },
            ].map((s, i) => (
              <div
                key={i}
                data-testid={`stat-card-${i}`}
                className="bg-white rounded-2xl p-5 border border-[#4A5D23]/10"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`w-9 h-9 rounded-xl ${s.bg} flex items-center justify-center`}
                  >
                    <s.icon className={`w-4 h-4 ${s.color}`} />
                  </div>
                </div>
                <p className="font-['Outfit'] text-2xl font-semibold text-[#2B2F2A]">
                  {s.value}
                </p>
                <p className="text-xs text-[#5C615A] mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-white rounded-xl p-1 border border-[#4A5D23]/10 w-fit">
          {[
            { id: "appointments", label: "Citas", icon: CalendarDays },
            { id: "leads", label: "Leads", icon: Users },
            { id: "calendar", label: "Calendario", icon: Settings },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              data-testid={`tab-${t.id}`}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                tab === t.id
                  ? "bg-[#4A5D23] text-white"
                  : "text-[#5C615A] hover:text-[#2B2F2A]"
              }`}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Appointments Tab */}
        {tab === "appointments" && (
          <div data-testid="appointments-panel">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-['Outfit'] text-xl font-medium text-[#2B2F2A]">
                Gestión de citas
              </h2>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger
                  data-testid="status-filter"
                  className="w-44 h-10 rounded-xl border-[#4A5D23]/15 bg-white"
                >
                  <SelectValue placeholder="Filtrar por estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  <SelectItem value="confirmed">Confirmadas</SelectItem>
                  <SelectItem value="completed">Completadas</SelectItem>
                  <SelectItem value="cancelled">Canceladas</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {filteredAppointments.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#4A5D23]/10 p-12 text-center">
                <CalendarDays className="w-10 h-10 text-[#4A5D23]/20 mx-auto mb-3" />
                <p className="text-[#5C615A]">No hay citas{statusFilter !== "all" ? ` ${STATUS_LABELS[statusFilter]?.toLowerCase()}s` : ""}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredAppointments.map((appt) => (
                  <div
                    key={appt.id}
                    data-testid={`appointment-row-${appt.id}`}
                    className="bg-white rounded-2xl border border-[#4A5D23]/10 p-5 flex flex-col md:flex-row md:items-center gap-4"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1">
                        <p className="font-medium text-[#2B2F2A] truncate">
                          {appt.name}
                        </p>
                        <span
                          className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                            STATUS_STYLES[appt.status] || "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {STATUS_LABELS[appt.status] || appt.status}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#5C615A]">
                        <span>{appt.date} - {appt.time_slot}h</span>
                        <span>{appt.email}</span>
                        <span>{appt.phone}</span>
                        {appt.program && (
                          <span className="text-[#4A5D23] font-medium">
                            {PROGRAM_LABELS[appt.program] || appt.program}
                          </span>
                        )}
                      </div>
                      {appt.notes && (
                        <p className="text-xs text-[#5C615A]/70 mt-1 truncate">
                          {appt.notes}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {appt.status !== "completed" && (
                        <button
                          onClick={() => updateStatus(appt.id, "completed")}
                          data-testid={`complete-btn-${appt.id}`}
                          className="p-2 rounded-lg hover:bg-[#4A5D23]/10 text-[#4A5D23] transition-colors"
                          title="Marcar completada"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </button>
                      )}
                      {appt.status !== "cancelled" && (
                        <button
                          onClick={() => updateStatus(appt.id, "cancelled")}
                          data-testid={`cancel-btn-${appt.id}`}
                          className="p-2 rounded-lg hover:bg-red-50 text-red-500 transition-colors"
                          title="Cancelar"
                        >
                          <XCircle className="w-4 h-4" />
                        </button>
                      )}
                      {(appt.status === "cancelled" || appt.status === "completed") && (
                        <button
                          onClick={() => updateStatus(appt.id, "confirmed")}
                          data-testid={`reactivate-btn-${appt.id}`}
                          className="p-2 rounded-lg hover:bg-[#D4A373]/10 text-[#D4A373] transition-colors"
                          title="Reactivar"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => deleteAppointment(appt.id)}
                        data-testid={`delete-appt-btn-${appt.id}`}
                        className="p-2 rounded-lg hover:bg-red-50 text-red-400 transition-colors"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Leads Tab */}
        {tab === "leads" && (
          <div data-testid="leads-panel">
            <h2 className="font-['Outfit'] text-xl font-medium text-[#2B2F2A] mb-4">
              Gestión de leads
            </h2>

            {leads.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#4A5D23]/10 p-12 text-center">
                <Users className="w-10 h-10 text-[#4A5D23]/20 mx-auto mb-3" />
                <p className="text-[#5C615A]">No hay leads registrados</p>
              </div>
            ) : (
              <div className="space-y-3">
                {leads.map((lead) => (
                  <div
                    key={lead.id}
                    data-testid={`lead-row-${lead.id}`}
                    className="bg-white rounded-2xl border border-[#4A5D23]/10 p-5 flex flex-col md:flex-row md:items-center gap-4"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[#2B2F2A] mb-1">
                        {lead.name}
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-[#5C615A]">
                        <span>{lead.email}</span>
                        {lead.phone && <span>{lead.phone}</span>}
                        <span className="text-xs text-[#5C615A]/60">
                          {new Date(lead.created_at).toLocaleDateString("es-ES", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                      {lead.message && (
                        <p className="text-sm text-[#5C615A]/70 mt-1">
                          {lead.message}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => deleteLead(lead.id)}
                      data-testid={`delete-lead-btn-${lead.id}`}
                      className="p-2 rounded-lg hover:bg-red-50 text-red-400 transition-colors flex-shrink-0"
                      title="Eliminar"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Calendar Settings Tab */}
        {tab === "calendar" && <CalendarSettings />}
      </main>
    </div>
  );
}
