import { useState } from "react";
import MessNav from "./messNav";
import Footer from "./footer";
import { DATA_MODE } from "../config/dataMode";
import { useMessData } from "../context/useMessData";

export default function Settings() {
  const { settings, saveSettings, restoreDemoData, loading, error, canEditSettings } = useMessData();
  const settingsKey = settings
    ? [settings.messName, settings.mealPrice, settings.autoExpiryDays, settings.supportPhone].join("|")
    : "";
  const [syncedKey, setSyncedKey] = useState(settingsKey);
  const [form, setForm] = useState({
    messName: settings?.messName || "",
    mealPrice: settings?.mealPrice ?? "",
    autoExpiryDays: settings?.autoExpiryDays ?? "",
    supportPhone: settings?.supportPhone || "",
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  if (settingsKey !== syncedKey) {
    setSyncedKey(settingsKey);
    setForm({
      messName: settings?.messName || "",
      mealPrice: settings?.mealPrice ?? "",
      autoExpiryDays: settings?.autoExpiryDays ?? "",
      supportPhone: settings?.supportPhone || "",
    });
  }

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setMessage("");
  }

  async function onSave(event) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    const saved = await saveSettings(form);
    if (saved) setMessage("Settings saved successfully.");
    setSaving(false);
  }

  async function onRestore() {
    const confirmed = window.confirm(
      "Restore original demo data? Changes saved in this browser will be replaced.",
    );
    if (!confirmed) return;
    setMessage("");
    const restored = await restoreDemoData();
    if (restored) setMessage("Demo data restored.");
  }

  return (
    <>
      <MessNav />
      <div className="min-h-[76vh] bg-slate-50 p-4 sm:p-6 md:p-8">
        <div className="mx-auto w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 md:p-8 shadow-sm">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">Settings</h1>
          <p className="mt-1 text-sm text-slate-500">
            Configure core details used by the mess management system.
          </p>
          {!canEditSettings && (
            <p className="mt-4 text-sm text-slate-500">
              You can view settings. Only an admin can save changes.
            </p>
          )}

          {loading && <p className="mt-4 text-slate-600">Loading settings...</p>}
          {error && <p className="mt-4 text-red-600">{error}</p>}
          {message && <p className="mt-4 text-emerald-600">{message}</p>}

          <form onSubmit={onSave} className="mt-6 grid grid-cols-1 gap-4 sm:gap-5">
            <input
              value={form.messName}
              onChange={(e) => updateField("messName", e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2"
              placeholder="Mess name"
              disabled={!canEditSettings}
              required
            />
            <input
              type="number"
              min="1"
              step="0.01"
              value={form.mealPrice}
              onChange={(e) => updateField("mealPrice", e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2"
              placeholder="Meal price"
              disabled={!canEditSettings}
              required
            />
            <input
              type="number"
              min="1"
              value={form.autoExpiryDays}
              onChange={(e) => updateField("autoExpiryDays", e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2"
              placeholder="Auto expiry days"
              disabled={!canEditSettings}
              required
            />
            <input
              value={form.supportPhone}
              onChange={(e) => updateField("supportPhone", e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2"
              placeholder="Support phone"
              disabled={!canEditSettings}
              required
            />

            <button
              type="submit"
              disabled={saving || !canEditSettings}
              className="rounded-lg bg-blue-700 px-4 py-2 text-white disabled:opacity-70"
            >
              {saving ? "Saving..." : "Save Settings"}
            </button>
            {DATA_MODE === "mock" && canEditSettings && (
              <button
                type="button"
                onClick={onRestore}
                className="rounded-lg border border-slate-300 px-4 py-2 text-slate-700"
              >
                Restore demo data
              </button>
            )}
          </form>
        </div>
      </div>
      <Footer />
    </>
  );
}
