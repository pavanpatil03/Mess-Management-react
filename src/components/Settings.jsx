import { useEffect, useState } from "react";
import MessNav from "./messNav";
import Footer from "./footer";
import { fetchSettings, saveSettings } from "../api/membersApi";

export default function Settings() {
  const [form, setForm] = useState({
    messName: "",
    mealPrice: "",
    autoExpiryDays: "",
    supportPhone: "",
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSettings() {
      setLoading(true);
      setError("");
      try {
        const data = await fetchSettings();
        setForm({
          messName: data.messName || "",
          mealPrice: data.mealPrice ?? "",
          autoExpiryDays: data.autoExpiryDays ?? "",
          supportPhone: data.supportPhone || "",
        });
      } catch (apiError) {
        setError(apiError.message || "Failed to load settings");
      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSave(event) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");
    try {
      await saveSettings({
        messName: form.messName,
        mealPrice: Number(form.mealPrice),
        autoExpiryDays: Number(form.autoExpiryDays),
        supportPhone: form.supportPhone,
      });
      setMessage("Settings saved successfully.");
    } catch (apiError) {
      setError(apiError.message || "Failed to save settings");
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <MessNav />
      <div className="min-h-[76vh] bg-slate-50 p-4 sm:p-6 md:p-8">
        <div className="mx-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 md:p-8 shadow-sm">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
            Settings
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Configure core details used by the mess management system.
          </p>

          {loading && <p className="mt-4 text-slate-600">Loading settings...</p>}
          {error && <p className="mt-4 text-red-600">{error}</p>}
          {message && <p className="mt-4 text-emerald-600">{message}</p>}

          <form onSubmit={onSave} className="mt-6 grid grid-cols-1 gap-4 sm:gap-5">
            <input
              value={form.messName}
              onChange={(e) => updateField("messName", e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2"
              placeholder="Mess name"
              required
            />
            <input
              type="number"
              min="1"
              value={form.mealPrice}
              onChange={(e) => updateField("mealPrice", e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2"
              placeholder="Meal price"
              required
            />
            <input
              type="number"
              min="1"
              value={form.autoExpiryDays}
              onChange={(e) => updateField("autoExpiryDays", e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2"
              placeholder="Auto expiry days"
              required
            />
            <input
              value={form.supportPhone}
              onChange={(e) => updateField("supportPhone", e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2"
              placeholder="Support phone"
              required
            />

            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-blue-700 px-4 py-2 text-white disabled:opacity-70"
            >
              {saving ? "Saving..." : "Save Settings"}
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}
