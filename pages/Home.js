import { useState } from "react";

export default function Home() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    tonnen: "",
    dauer: "",
    bereitstellen: "nein",
    einbau: false,
    ausbau: false,
    kontakte: { name: "", email: "" },
  });
  const [result, setResult] = useState(null);

  const handleNext = () => {
    if (step === 5) {
      const tonnen = parseFloat(form.tonnen);
      const monate = parseInt(form.dauer);
      const einbau = form.einbau ? 760 * tonnen : 0;
      const ausbau = form.ausbau ? 230 * tonnen : 0;
      const miete = 29 * tonnen * monate;
      const bereitstellen = form.bereitstellen === "ja" ? Math.ceil(tonnen / 20) * 300 : 0;
      const transport = Math.ceil(tonnen / 20) * 980;
      const total = einbau + ausbau + miete + bereitstellen + transport;

      setResult({ einbau, ausbau, miete, bereitstellen, transport, total });
    }
    setStep(step + 1);
  };

  const handleChange = (field, value) => {
    if (field.startsWith("kontakte.")) {
      const key = field.split(".")[1];
      setForm({ ...form, kontakte: { ...form.kontakte, [key]: value } });
    } else {
      setForm({ ...form, [field]: value });
    }
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return <input className="border p-2 w-full" placeholder="Wie viele Tonnen Stahlträger?" value={form.tonnen} onChange={(e) => handleChange("tonnen", e.target.value)} />;
      case 1:
        return <input className="border p-2 w-full" placeholder="Wie viele Monate Vorhaltedauer?" value={form.dauer} onChange={(e) => handleChange("dauer", e.target.value)} />;
      case 2:
        return (
          <div className="space-x-2">
            <button className={\`p-2 border \${form.bereitstellen === "ja" ? "bg-black text-white" : ""}\`} onClick={() => handleChange("bereitstellen", "ja")}>Material bereitstellen</button>
            <button className={\`p-2 border \${form.bereitstellen === "nein" ? "bg-black text-white" : ""}\`} onClick={() => handleChange("bereitstellen", "nein")}>Material ist vorhanden</button>
          </div>
        );
      case 3:
        return (
          <div className="space-x-2">
            <button className={\`p-2 border \${form.einbau ? "bg-black text-white" : ""}\`} onClick={() => handleChange("einbau", !form.einbau)}>Einbau durch uns</button>
            <button className={\`p-2 border \${form.ausbau ? "bg-black text-white" : ""}\`} onClick={() => handleChange("ausbau", !form.ausbau)}>Ausbau durch uns</button>
          </div>
        );
      case 4:
        return (
          <div className="space-y-2">
            <input className="border p-2 w-full" placeholder="Ihr Name" value={form.kontakte.name} onChange={(e) => handleChange("kontakte.name", e.target.value)} />
            <input className="border p-2 w-full" placeholder="Ihre E-Mail" value={form.kontakte.email} onChange={(e) => handleChange("kontakte.email", e.target.value)} />
          </div>
        );
      case 5:
        return result ? (
          <div className="space-y-2">
            <p><strong>Einbau:</strong> CHF {result.einbau.toFixed(2)}</p>
            <p><strong>Ausbau:</strong> CHF {result.ausbau.toFixed(2)}</p>
            <p><strong>Miete:</strong> CHF {result.miete.toFixed(2)}</p>
            <p><strong>Bereitstellen:</strong> CHF {result.bereitstellen.toFixed(2)}</p>
            <p><strong>Transport:</strong> CHF {result.transport.toFixed(2)}</p>
            <p className="font-bold text-xl">Gesamt: CHF {result.total.toFixed(2)}</p>
            <p className="text-sm text-gray-500">Wir senden Ihnen das Angebot zusätzlich per E-Mail.</p>
          </div>
        ) : null;
      default:
        return <p>Vielen Dank!</p>;
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-xl rounded-xl p-6 max-w-xl w-full space-y-6">
        <h1 className="text-2xl font-bold">Offerte für Baugrubensicherung</h1>
        {renderStep()}
        {step <= 5 && <button className="bg-black text-white px-4 py-2 rounded" onClick={handleNext}>Weiter</button>}
      </div>
    </main>
  );
}
