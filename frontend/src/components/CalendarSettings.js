import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Clock,
  Trash2,
  Plus,
  Save,
  Loader2,
  CalendarX,
  Ban,
  Repeat,
  Timer,
  Coffee,
  Hash,
} from "lucide-react";
import { es } from "date-fns/locale";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const DAYS = [
  { key: "monday", label: "Lunes" },
  { key: "tuesday", label: "Martes" },
  { key: "wednesday", label: "Miércoles" },
  { key: "thursday", label: "Jueves" },
  { key: "friday", label: "Viernes" },
  { key: "saturday", label: "Sábado" },
  { key: "sunday", label: "Domingo" },
];

const DURATION_OPTIONS = [
  { value: "15", label: "15 min" },
  { value: "30", label: "30 min" },
  { value: "45", label: "45 min" },
  { value: "60", label: "1 hora" },
  { value: "90", label: "1h 30min" },
  { value: "120", label: "2 horas" },
];

const BREAK_OPTIONS = [
  { value: "0", label: "Sin pausa" },
  { value: "5", label: "5 min" },
  { value: "10", label: "10 min" },
  { value: "15", label: "15 min" },
  { value: "20", label: "20 min" },
  { value: "30", label: "30 min" },
];

const TIME_OPTIONS = [];
for (let h = 7; h <= 21; h++) {
  for (let m = 0; m < 60; m += 15) {
    TIME_OPTIONS.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
  }
}

function getAuthHeaders() {
  return { Authorization: `Bearer ${localStorage.getItem("admin_token")}` };
}

export default function CalendarSettings() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Block slot form
  const [blockSlotDate, setBlockSlotDate] = useState(undefined);
  const [blockSlotTime, setBlockSlotTime] = useState("");
  const [blockSlotReason, setBlockSlotReason] = useState("");

  // Block date form
  const [blockDate, setBlockDate] = useState(undefined);
  const [blockDateReason, setBlockDateReason] = useState("");

  // Recurring block form
  const [recurDay, setRecurDay] = useState("");
  const [recurTime, setRecurTime] = useState("");
  const [recurReason, setRecurReason] = useState("");

  const fetchSettings = useCallback(async () => {
    try {
      const res = await axios.get(`${API}/admin/calendar-settings`, { headers: getAuthHeaders() });
      setSettings(res.data);
    } catch {
      toast.error("Error al cargar configuración");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchSettings(); }, [fetchSettings]);

  const saveGeneralSettings = async () => {
    setSaving(true);
    try {
      const payload = {
        weekly_schedule: settings.weekly_schedule,
        service_duration: settings.service_duration,
        break_duration: settings.break_duration,
        daily_limit: settings.daily_limit,
      };
      const res = await axios.put(`${API}/admin/calendar-settings`, payload, { headers: getAuthHeaders() });
      setSettings(res.data);
      toast.success("Configuración guardada");
    } catch {
      toast.error("Error al guardar");
    } finally {
      setSaving(false);
    }
  };

  const updateDay = (dayKey, field, value) => {
    setSettings((prev) => ({
      ...prev,
      weekly_schedule: {
        ...prev.weekly_schedule,
        [dayKey]: { ...prev.weekly_schedule[dayKey], [field]: value },
      },
    }));
  };

  const formatDate = (d) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  // --- Block Slot ---
  const addBlockedSlot = async () => {
    if (!blockSlotDate || !blockSlotTime) { toast.error("Selecciona fecha y hora"); return; }
    try {
      const entry = await axios.post(`${API}/admin/calendar-settings/blocked-slots`, {
        date: formatDate(blockSlotDate), time: blockSlotTime, reason: blockSlotReason,
      }, { headers: getAuthHeaders() });
      setSettings((p) => ({ ...p, blocked_slots: [...(p.blocked_slots || []), entry.data] }));
      setBlockSlotDate(undefined); setBlockSlotTime(""); setBlockSlotReason("");
      toast.success("Horario bloqueado");
    } catch { toast.error("Error al bloquear"); }
  };

  const removeBlockedSlot = async (id) => {
    try {
      await axios.delete(`${API}/admin/calendar-settings/blocked-slots/${id}`, { headers: getAuthHeaders() });
      setSettings((p) => ({ ...p, blocked_slots: p.blocked_slots.filter((s) => s.id !== id) }));
      toast.success("Bloqueo eliminado");
    } catch { toast.error("Error al eliminar"); }
  };

  // --- Block Date ---
  const addBlockedDate = async () => {
    if (!blockDate) { toast.error("Selecciona una fecha"); return; }
    try {
      const entry = await axios.post(`${API}/admin/calendar-settings/blocked-dates`, {
        date: formatDate(blockDate), reason: blockDateReason,
      }, { headers: getAuthHeaders() });
      setSettings((p) => ({ ...p, blocked_dates: [...(p.blocked_dates || []), entry.data] }));
      setBlockDate(undefined); setBlockDateReason("");
      toast.success("Fecha bloqueada");
    } catch { toast.error("Error al bloquear"); }
  };

  const removeBlockedDate = async (id) => {
    try {
      await axios.delete(`${API}/admin/calendar-settings/blocked-dates/${id}`, { headers: getAuthHeaders() });
      setSettings((p) => ({ ...p, blocked_dates: p.blocked_dates.filter((d) => d.id !== id) }));
      toast.success("Fecha desbloqueada");
    } catch { toast.error("Error al eliminar"); }
  };

  // --- Recurring Block ---
  const addRecurringBlock = async () => {
    if (!recurDay || !recurTime) { toast.error("Selecciona día y hora"); return; }
    try {
      const entry = await axios.post(`${API}/admin/calendar-settings/recurring-blocks`, {
        day_of_week: recurDay, time: recurTime, reason: recurReason,
      }, { headers: getAuthHeaders() });
      setSettings((p) => ({ ...p, recurring_blocks: [...(p.recurring_blocks || []), entry.data] }));
      setRecurDay(""); setRecurTime(""); setRecurReason("");
      toast.success("Bloqueo recurrente añadido");
    } catch { toast.error("Error al añadir"); }
  };

  const removeRecurringBlock = async (id) => {
    try {
      await axios.delete(`${API}/admin/calendar-settings/recurring-blocks/${id}`, { headers: getAuthHeaders() });
      setSettings((p) => ({ ...p, recurring_blocks: p.recurring_blocks.filter((r) => r.id !== id) }));
      toast.success("Bloqueo recurrente eliminado");
    } catch { toast.error("Error al eliminar"); }
  };

  if (loading || !settings) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-6 h-6 animate-spin text-[#4A5D23]" />
      </div>
    );
  }

  return (
    <div data-testid="calendar-settings-panel" className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-['Outfit'] text-xl font-medium text-[#2B2F2A]">
          Configuración del calendario
        </h2>
        <button
          onClick={saveGeneralSettings}
          disabled={saving}
          data-testid="save-calendar-settings-btn"
          className="flex items-center gap-2 rounded-full bg-[#4A5D23] text-white px-6 py-2.5 text-sm font-medium hover:bg-[#3D4D1D] transition-all disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Guardar cambios
        </button>
      </div>

      {/* Row 1: Schedule + Duration/Break/Limit */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Weekly Schedule */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-[#4A5D23]/10 p-6">
          <div className="flex items-center gap-2 mb-5">
            <Clock className="w-4 h-4 text-[#4A5D23]" />
            <h3 className="font-['Outfit'] text-base font-medium text-[#2B2F2A]">Horario semanal</h3>
          </div>
          <div className="space-y-3">
            {DAYS.map((day) => {
              const schedule = settings.weekly_schedule[day.key] || { enabled: false, start: "09:00", end: "19:00" };
              return (
                <div key={day.key} data-testid={`day-schedule-${day.key}`} className="flex items-center gap-3">
                  <label className="flex items-center gap-2 w-28 shrink-0 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={schedule.enabled}
                      onChange={(e) => updateDay(day.key, "enabled", e.target.checked)}
                      data-testid={`day-toggle-${day.key}`}
                      className="w-4 h-4 rounded border-[#4A5D23]/30 text-[#4A5D23] focus:ring-[#4A5D23] accent-[#4A5D23]"
                    />
                    <span className={`text-sm font-medium ${schedule.enabled ? "text-[#2B2F2A]" : "text-[#5C615A]/50"}`}>
                      {day.label}
                    </span>
                  </label>
                  {schedule.enabled ? (
                    <div className="flex items-center gap-2 flex-1">
                      <Select value={schedule.start} onValueChange={(v) => updateDay(day.key, "start", v)}>
                        <SelectTrigger data-testid={`day-start-${day.key}`} className="h-9 w-28 rounded-lg border-[#4A5D23]/15 bg-[#FAF9F6] text-sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="max-h-48">
                          {TIME_OPTIONS.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <span className="text-sm text-[#5C615A]">a</span>
                      <Select value={schedule.end} onValueChange={(v) => updateDay(day.key, "end", v)}>
                        <SelectTrigger data-testid={`day-end-${day.key}`} className="h-9 w-28 rounded-lg border-[#4A5D23]/15 bg-[#FAF9F6] text-sm">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="max-h-48">
                          {TIME_OPTIONS.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  ) : (
                    <span className="text-sm text-[#5C615A]/40 italic">Cerrado</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Duration, Break, Limit */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-[#4A5D23]/10 p-6">
            <div className="flex items-center gap-2 mb-3">
              <Timer className="w-4 h-4 text-[#4A5D23]" />
              <h3 className="font-['Outfit'] text-sm font-medium text-[#2B2F2A]">Duración del servicio</h3>
            </div>
            <Select
              value={String(settings.service_duration)}
              onValueChange={(v) => setSettings((p) => ({ ...p, service_duration: parseInt(v) }))}
            >
              <SelectTrigger data-testid="service-duration-select" className="h-10 rounded-xl border-[#4A5D23]/15 bg-[#FAF9F6]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DURATION_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div className="bg-white rounded-2xl border border-[#4A5D23]/10 p-6">
            <div className="flex items-center gap-2 mb-3">
              <Coffee className="w-4 h-4 text-[#D4A373]" />
              <h3 className="font-['Outfit'] text-sm font-medium text-[#2B2F2A]">Pausa entre citas</h3>
            </div>
            <Select
              value={String(settings.break_duration)}
              onValueChange={(v) => setSettings((p) => ({ ...p, break_duration: parseInt(v) }))}
            >
              <SelectTrigger data-testid="break-duration-select" className="h-10 rounded-xl border-[#4A5D23]/15 bg-[#FAF9F6]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {BREAK_OPTIONS.map((o) => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          <div className="bg-white rounded-2xl border border-[#4A5D23]/10 p-6">
            <div className="flex items-center gap-2 mb-3">
              <Hash className="w-4 h-4 text-[#4A5D23]" />
              <h3 className="font-['Outfit'] text-sm font-medium text-[#2B2F2A]">Límite diario de reservas</h3>
            </div>
            <Input
              type="number"
              min={1}
              max={50}
              value={settings.daily_limit}
              onChange={(e) => setSettings((p) => ({ ...p, daily_limit: parseInt(e.target.value) || 1 }))}
              data-testid="daily-limit-input"
              className="h-10 rounded-xl border-[#4A5D23]/15 bg-[#FAF9F6]"
            />
          </div>
        </div>
      </div>

      {/* Row 2: Block Slots + Block Dates */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Block Specific Slots */}
        <div className="bg-white rounded-2xl border border-[#4A5D23]/10 p-6">
          <div className="flex items-center gap-2 mb-5">
            <Ban className="w-4 h-4 text-red-500" />
            <h3 className="font-['Outfit'] text-base font-medium text-[#2B2F2A]">Bloquear horarios específicos</h3>
          </div>
          <div className="space-y-3 mb-4">
            <div className="flex justify-center">
              <Calendar
                mode="single"
                selected={blockSlotDate}
                onSelect={setBlockSlotDate}
                disabled={[{ before: new Date() }]}
                locale={es}
                data-testid="block-slot-calendar"
                className="rounded-xl"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Select value={blockSlotTime} onValueChange={setBlockSlotTime}>
                <SelectTrigger data-testid="block-slot-time" className="h-9 rounded-lg border-[#4A5D23]/15 bg-[#FAF9F6] text-sm">
                  <SelectValue placeholder="Hora" />
                </SelectTrigger>
                <SelectContent className="max-h-48">
                  {TIME_OPTIONS.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                </SelectContent>
              </Select>
              <Input
                placeholder="Motivo (opcional)"
                value={blockSlotReason}
                onChange={(e) => setBlockSlotReason(e.target.value)}
                data-testid="block-slot-reason"
                className="h-9 rounded-lg border-[#4A5D23]/15 bg-[#FAF9F6] text-sm"
              />
            </div>
            <button
              onClick={addBlockedSlot}
              data-testid="add-blocked-slot-btn"
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#4A5D23]/10 text-[#4A5D23] py-2 text-sm font-medium hover:bg-[#4A5D23]/20 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" /> Bloquear horario
            </button>
          </div>
          {/* List */}
          {(settings.blocked_slots || []).length > 0 && (
            <div className="border-t border-[#4A5D23]/10 pt-4 space-y-2 max-h-48 overflow-y-auto">
              {settings.blocked_slots.map((bs) => (
                <div key={bs.id} data-testid={`blocked-slot-${bs.id}`} className="flex items-center justify-between bg-red-50/50 rounded-lg px-3 py-2">
                  <div className="text-sm">
                    <span className="font-medium text-[#2B2F2A]">{bs.date}</span>
                    <span className="text-[#5C615A] ml-2">{bs.time}</span>
                    {bs.reason && <span className="text-[#5C615A]/60 ml-2">— {bs.reason}</span>}
                  </div>
                  <button onClick={() => removeBlockedSlot(bs.id)} className="p-1 hover:bg-red-100 rounded text-red-400">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Block Full Dates */}
        <div className="bg-white rounded-2xl border border-[#4A5D23]/10 p-6">
          <div className="flex items-center gap-2 mb-5">
            <CalendarX className="w-4 h-4 text-red-500" />
            <h3 className="font-['Outfit'] text-base font-medium text-[#2B2F2A]">Bloquear días completos</h3>
          </div>
          <div className="space-y-3 mb-4">
            <div className="flex justify-center">
              <Calendar
                mode="single"
                selected={blockDate}
                onSelect={setBlockDate}
                disabled={[{ before: new Date() }]}
                locale={es}
                data-testid="block-date-calendar"
                className="rounded-xl"
              />
            </div>
            <Input
              placeholder="Motivo (ej: Festivo, Vacaciones)"
              value={blockDateReason}
              onChange={(e) => setBlockDateReason(e.target.value)}
              data-testid="block-date-reason"
              className="h-9 rounded-lg border-[#4A5D23]/15 bg-[#FAF9F6] text-sm"
            />
            <button
              onClick={addBlockedDate}
              data-testid="add-blocked-date-btn"
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#4A5D23]/10 text-[#4A5D23] py-2 text-sm font-medium hover:bg-[#4A5D23]/20 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" /> Bloquear día completo
            </button>
          </div>
          {(settings.blocked_dates || []).length > 0 && (
            <div className="border-t border-[#4A5D23]/10 pt-4 space-y-2 max-h-48 overflow-y-auto">
              {settings.blocked_dates.map((bd) => (
                <div key={bd.id} data-testid={`blocked-date-${bd.id}`} className="flex items-center justify-between bg-red-50/50 rounded-lg px-3 py-2">
                  <div className="text-sm">
                    <span className="font-medium text-[#2B2F2A]">{bd.date}</span>
                    {bd.reason && <span className="text-[#5C615A]/60 ml-2">— {bd.reason}</span>}
                  </div>
                  <button onClick={() => removeBlockedDate(bd.id)} className="p-1 hover:bg-red-100 rounded text-red-400">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Row 3: Recurring Blocks */}
      <div className="bg-white rounded-2xl border border-[#4A5D23]/10 p-6">
        <div className="flex items-center gap-2 mb-5">
          <Repeat className="w-4 h-4 text-[#D4A373]" />
          <h3 className="font-['Outfit'] text-base font-medium text-[#2B2F2A]">Bloqueos recurrentes semanales</h3>
        </div>
        <p className="text-sm text-[#5C615A] mb-4">
          Bloquea un horario fijo cada semana (ej: formación, reunión interna).
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mb-4">
          <Select value={recurDay} onValueChange={setRecurDay}>
            <SelectTrigger data-testid="recurring-day-select" className="h-9 rounded-lg border-[#4A5D23]/15 bg-[#FAF9F6] text-sm">
              <SelectValue placeholder="Día" />
            </SelectTrigger>
            <SelectContent>
              {DAYS.map((d) => <SelectItem key={d.key} value={d.key}>{d.label}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={recurTime} onValueChange={setRecurTime}>
            <SelectTrigger data-testid="recurring-time-select" className="h-9 rounded-lg border-[#4A5D23]/15 bg-[#FAF9F6] text-sm">
              <SelectValue placeholder="Hora" />
            </SelectTrigger>
            <SelectContent className="max-h-48">
              {TIME_OPTIONS.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
            </SelectContent>
          </Select>
          <Input
            placeholder="Motivo (opcional)"
            value={recurReason}
            onChange={(e) => setRecurReason(e.target.value)}
            data-testid="recurring-reason-input"
            className="h-9 rounded-lg border-[#4A5D23]/15 bg-[#FAF9F6] text-sm"
          />
          <button
            onClick={addRecurringBlock}
            data-testid="add-recurring-block-btn"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#4A5D23]/10 text-[#4A5D23] py-2 text-sm font-medium hover:bg-[#4A5D23]/20 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Añadir
          </button>
        </div>
        {(settings.recurring_blocks || []).length > 0 && (
          <div className="border-t border-[#4A5D23]/10 pt-4 space-y-2">
            {settings.recurring_blocks.map((rb) => (
              <div key={rb.id} data-testid={`recurring-block-${rb.id}`} className="flex items-center justify-between bg-[#D4A373]/5 rounded-lg px-3 py-2">
                <div className="text-sm">
                  <span className="font-medium text-[#2B2F2A] capitalize">
                    {DAYS.find((d) => d.key === rb.day_of_week)?.label || rb.day_of_week}
                  </span>
                  <span className="text-[#5C615A] ml-2">{rb.time}</span>
                  {rb.reason && <span className="text-[#5C615A]/60 ml-2">— {rb.reason}</span>}
                </div>
                <button onClick={() => removeRecurringBlock(rb.id)} className="p-1 hover:bg-red-100 rounded text-red-400">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
