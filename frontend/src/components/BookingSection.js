import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CalendarDays, Clock, ArrowRight, Loader2 } from "lucide-react";
import { es } from "date-fns/locale";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function BookingSection() {
  const [selectedDate, setSelectedDate] = useState(undefined);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    program: "",
    notes: "",
  });

  // Fetch available slots when date changes
  useEffect(() => {
    if (!selectedDate) return;
    const dateStr = formatDate(selectedDate);
    setLoadingSlots(true);
    setSelectedSlot("");
    axios
      .get(`${API}/available-slots?date=${dateStr}`)
      .then((res) => {
        setAvailableSlots(res.data.available_slots);
      })
      .catch(() => {
        toast.error("Error al cargar horarios disponibles");
        setAvailableSlots([]);
      })
      .finally(() => setLoadingSlots(false));
  }, [selectedDate]);

  function formatDate(d) {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedSlot) {
      toast.error("Selecciona una fecha y horario");
      return;
    }
    if (!form.name || !form.email || !form.phone) {
      toast.error("Completa todos los campos obligatorios");
      return;
    }

    setSubmitting(true);
    try {
      await axios.post(`${API}/appointments`, {
        name: form.name,
        email: form.email,
        phone: form.phone,
        date: formatDate(selectedDate),
        time_slot: selectedSlot,
        program: form.program,
        notes: form.notes,
      });
      setSuccess(true);
      toast.success("¡Cita reservada con éxito! Te contactaremos pronto.");
    } catch (err) {
      const msg =
        err.response?.data?.detail ||
        "Error al reservar. Intenta de nuevo.";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  // Disable past dates and weekends
  const disabledDays = [
    { before: new Date() },
    { dayOfWeek: [0] }, // Sunday
  ];

  if (success) {
    return (
      <section
        id="reservar"
        data-testid="booking-section"
        className="py-24 md:py-32 bg-[#F2EBE5]/50"
      >
        <div className="max-w-2xl mx-auto px-6 md:px-12 text-center">
          <div className="bg-white rounded-3xl p-12 border border-[#4A5D23]/10 shadow-[0_8px_32px_rgba(43,47,42,0.04)]">
            <div className="w-16 h-16 rounded-full bg-[#4A5D23]/10 flex items-center justify-center mx-auto mb-6">
              <CalendarDays className="w-8 h-8 text-[#4A5D23]" />
            </div>
            <h3
              data-testid="booking-success-title"
              className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3"
            >
              ¡Cita reservada!
            </h3>
            <p className="text-[#5C615A] mb-2">
              Tu valoración para el{" "}
              <strong className="text-[#2B2F2A]">
                {selectedDate?.toLocaleDateString("es-ES", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}
              </strong>{" "}
              a las <strong className="text-[#2B2F2A]">{selectedSlot}h</strong> ha sido confirmada.
            </p>
            <p className="text-[#5C615A] text-sm">
              Te enviaremos un email con los detalles. ¡Nos vemos pronto!
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="reservar"
      data-testid="booking-section"
      className="py-24 md:py-32 bg-[#F2EBE5]/50"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-[#D4A373] uppercase tracking-[0.2em] mb-4 block">
            Reservar cita
          </span>
          <h2 className="font-['Outfit'] text-4xl sm:text-5xl font-medium text-[#2B2F2A] tracking-tight mb-4">
            No estás solo/a en el proceso.{" "}
            <span className="text-[#4A5D23]">Da el primer paso.</span>
          </h2>
          <p className="text-lg text-[#5C615A] max-w-2xl mx-auto">
            Reserva tu sesión de valoración gratuita. Sin compromiso, sin presión.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          data-testid="booking-form"
          className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          {/* Left - Calendar & Slots */}
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-[#4A5D23]/10 shadow-[0_8px_32px_rgba(43,47,42,0.04)]">
            <div className="flex items-center gap-3 mb-6">
              <CalendarDays className="w-5 h-5 text-[#4A5D23]" />
              <h3 className="font-['Outfit'] text-lg font-medium text-[#2B2F2A]">
                Elige fecha y hora
              </h3>
            </div>

            <div className="flex justify-center mb-6">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                disabled={disabledDays}
                locale={es}
                data-testid="booking-calendar"
                className="rounded-2xl"
              />
            </div>

            {selectedDate && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-[#4A5D23]" />
                  <p className="text-sm font-medium text-[#2B2F2A]">
                    Horarios disponibles para el{" "}
                    {selectedDate.toLocaleDateString("es-ES", {
                      day: "numeric",
                      month: "long",
                    })}
                  </p>
                </div>
                {loadingSlots ? (
                  <div className="flex items-center justify-center py-6">
                    <Loader2 className="w-5 h-5 animate-spin text-[#4A5D23]" />
                  </div>
                ) : availableSlots.length === 0 ? (
                  <p className="text-sm text-[#5C615A] py-4 text-center">
                    No hay horarios disponibles para esta fecha.
                  </p>
                ) : (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2" data-testid="time-slots-grid">
                    {availableSlots.map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        data-testid={`time-slot-${slot}`}
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-2.5 px-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                          selectedSlot === slot
                            ? "bg-[#4A5D23] text-white shadow-md"
                            : "bg-[#FAF9F6] text-[#2B2F2A] hover:bg-[#4A5D23]/10 border border-[#4A5D23]/10"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right - Form */}
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-[#4A5D23]/10 shadow-[0_8px_32px_rgba(43,47,42,0.04)]">
            <h3 className="font-['Outfit'] text-lg font-medium text-[#2B2F2A] mb-6">
              Tus datos
            </h3>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-[#2B2F2A] mb-1.5 block">
                  Nombre completo *
                </label>
                <Input
                  data-testid="booking-name"
                  placeholder="Tu nombre"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="h-12 rounded-xl border-[#4A5D23]/15 focus:ring-[#4A5D23] bg-[#FAF9F6]"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-[#2B2F2A] mb-1.5 block">
                  Email *
                </label>
                <Input
                  data-testid="booking-email"
                  type="email"
                  placeholder="tu@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="h-12 rounded-xl border-[#4A5D23]/15 focus:ring-[#4A5D23] bg-[#FAF9F6]"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-[#2B2F2A] mb-1.5 block">
                  Teléfono *
                </label>
                <Input
                  data-testid="booking-phone"
                  type="tel"
                  placeholder="+34 627 450 018"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="h-12 rounded-xl border-[#4A5D23]/15 focus:ring-[#4A5D23] bg-[#FAF9F6]"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-[#2B2F2A] mb-1.5 block">
                  Programa de interés
                </label>
                <Select
                  value={form.program}
                  onValueChange={(v) => setForm({ ...form, program: v })}
                >
                  <SelectTrigger
                    data-testid="booking-program-select"
                    className="h-12 rounded-xl border-[#4A5D23]/15 bg-[#FAF9F6]"
                  >
                    <SelectValue placeholder="Selecciona un programa" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="4weeks">4 Semanas - Reinicio rápido</SelectItem>
                    <SelectItem value="8weeks">8 Semanas - Cambio de hábitos</SelectItem>
                    <SelectItem value="12weeks">12 Semanas - Transformación total</SelectItem>
                    <SelectItem value="undecided">Aún no lo sé</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="text-sm font-medium text-[#2B2F2A] mb-1.5 block">
                  Cuéntanos sobre ti (opcional)
                </label>
                <Textarea
                  data-testid="booking-notes"
                  placeholder="¿Cuáles son tus objetivos? ¿Algo que debamos saber?"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="min-h-[100px] rounded-xl border-[#4A5D23]/15 focus:ring-[#4A5D23] bg-[#FAF9F6] resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || !selectedDate || !selectedSlot}
                data-testid="booking-submit"
                className="w-full flex items-center justify-center gap-2 rounded-full bg-[#4A5D23] text-white py-4 text-base font-medium hover:bg-[#3D4D1D] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-xl hover:shadow-[#4A5D23]/20 group mt-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Reservando...
                  </>
                ) : (
                  <>
                    Confirmar reserva
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </>
                )}
              </button>

              <p className="text-xs text-[#5C615A] text-center mt-2">
                La sesión de valoración es gratuita y sin compromiso.
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
