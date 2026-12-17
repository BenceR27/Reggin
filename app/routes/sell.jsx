import { useEffect, useState } from "react";
import { API_URL } from "../lib/api";

const brands = [
  "BMW",
  "Mercedes-Benz",
  "Audi",
  "Volkswagen",
  "Toyota",
  "Skoda",
  "Ford",
  "Opel",
  "Renault",
  "Peugeot",
];

const fuelOptions = ["Benzin", "Dízel", "Hibrid", "Elektromos"];
const transmissionOptions = ["Automata", "Kézi"];
const equipmentOptions = [
  "Digitális klíma",
  "Navigáció",
  "Tolatókamera / Parkradar",
  "Tempomat / Adaptív tempomat",
  "Bőr / Alcantara ülések",
  "Ülésfűtés",
  "LED / Matrix fényszóró",
  "Vezetett szervizkönyv",
];

function isPageDark() {
  if (typeof document === "undefined") return false;
  const html = document.documentElement;
  const dataTheme = html.getAttribute("data-theme");

  if (dataTheme === "dark") return true;
  if (dataTheme === "light") return false;
  if (html.classList.contains("dark")) return true;
  if (html.classList.contains("light")) return false;

  try {
    const saved = window.localStorage.getItem("theme");
    if (saved === "dark") return true;
    if (saved === "light") return false;
  } catch {
    // ignore storage errors
  }

  return false;
}

export default function Sell({ onBack, onHome }) {
  const [dark, setDark] = useState(() => isPageDark());
  const [sellStep, setSellStep] = useState(1);
  const [sellSubmitted, setSellSubmitted] = useState(false);

  // 1. lépés: Jármű adatai
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [km, setKm] = useState("");
  const [fuel, setFuel] = useState("Dízel");
  const [transmission, setTransmission] = useState("Automata");

  // 2. lépés: Állapot & Felszereltség
  const [condition, setCondition] = useState("Megkímélt");
  const [color, setColor] = useState("");
  const [vin, setVin] = useState("");
  const [equipment, setEquipment] = useState([]);
  const [notes, setNotes] = useState("");

  // 3. lépés: Árazás & Kapcsolat
  const [expectedPrice, setExpectedPrice] = useState("");
  const [city, setCity] = useState("Miskolc");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const syncTheme = () => {
      const nextDark = isPageDark();
      setDark((prev) => (prev === nextDark ? prev : nextDark));
    };

    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme", "class"],
    });

    window.addEventListener("storage", syncTheme);
    window.addEventListener("popstate", syncTheme);
    const intervalId = window.setInterval(syncTheme, 250);

    return () => {
      observer.disconnect();
      window.removeEventListener("storage", syncTheme);
      window.removeEventListener("popstate", syncTheme);
      window.clearInterval(intervalId);
    };
  }, []);

  const handleBackClick = () => {
    if (onBack) {
      onBack();
    } else if (onHome) {
      onHome();
    } else {
      window.history.back();
    }
  };

  const toggleEquipment = (item) => {
    setEquipment((prev) =>
      prev.includes(item) ? prev.filter((e) => e !== item) : [...prev, item]
    );
  };

  const resetForm = () => {
    setSellStep(1);
    setSellSubmitted(false);
    setBrand("");
    setModel("");
    setYear("");
    setKm("");
    setFuel("Dízel");
    setTransmission("Automata");
    setCondition("Megkímélt");
    setColor("");
    setVin("");
    setEquipment([]);
    setNotes("");
    setExpectedPrice("");
    setCity("Miskolc");
    setFullName("");
    setPhone("");
    setEmail("");
    setAcceptedTerms(false);
    setErrorMsg("");
  };

  const handleNextStep = () => {
    setErrorMsg("");
    if (sellStep === 1) {
      if (!brand || !model.trim() || !year.trim() || !km.trim()) {
        setErrorMsg(
          "Kérlek töltsd ki a márkát, modellt, évjáratot és a futásteljesítményt."
        );
        return;
      }
      setSellStep(2);
    } else if (sellStep === 2) {
      setSellStep(3);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!Number(expectedPrice) || Number(expectedPrice) <= 0) {
      setErrorMsg("Kérlek add meg az elképzelt árat.");
      return;
    }

    if (!fullName.trim() || !phone.trim() || !email.trim()) {
      setErrorMsg("Kérlek add meg a neved, telefonszámod és e-mail címed.");
      return;
    }

    if (!acceptedTerms) {
      setErrorMsg("A beküldéshez fogadd el az adatvédelmi tájékoztatót.");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/listings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brand,
          model,
          year: Number(year),
          km: Number(km.replace(/\s/g, "")),
          fuel,
          transmission,
          condition,
          color: color || null,
          vin: vin || null,
          equipment: equipment.join(", ") || null,
          notes: notes || null,
          expectedPriceHuf: Number(expectedPrice),
          city,
          fullName,
          phone,
          email,
        }),
      });
      if (!res.ok) throw new Error();
      setSellSubmitted(true);
    } catch {
      setErrorMsg("Nem sikerült elküldeni, ellenőrizd az adatokat és próbáld újra.");
    }
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        dark
          ? "bg-[#07111f] text-slate-100"
          : "bg-[#F4F7FA] text-[#002855]"
      }`}
    >
      {/* Hero bar */}
      <div
        className={`py-10 border-b ${
          dark
            ? "bg-[#08192e] border-slate-800"
            : "bg-[#002855] border-transparent"
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex items-center gap-4">
          <button
            type="button"
            onClick={handleBackClick}
            aria-label="Vissza"
            className="text-white/65 hover:text-white transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <div>
            <p
              className={`text-xs font-bold uppercase tracking-widest mb-1 ${
                dark ? "text-[#34d379]" : "text-[#00A651]"
              }`}
            >
              Értékesítés
            </p>
            <h1 className="text-2xl sm:text-3xl font-black text-white">
              Add el az autódat
            </h1>
          </div>
        </div>
      </div>

      {/* Step indicator */}
      {!sellSubmitted && (
        <div
          className={`border-b ${
            dark
              ? "bg-[#0d1d33] border-slate-800"
              : "bg-white border-[#EEF2F7]"
          }`}
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex gap-0">
            {[
              { n: 1, label: "Jármű adatai" },
              { n: 2, label: "Állapot & Felszereltség" },
              { n: 3, label: "Árazás & Kapcsolat" },
            ].map((s, i) => (
              <div key={s.n} className="flex items-center flex-1">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-black transition-all ${
                      sellStep > s.n
                        ? "bg-[#00A651] text-white"
                        : sellStep === s.n
                        ? dark
                          ? "bg-[#00A651] text-white"
                          : "bg-[#002855] text-white"
                        : dark
                        ? "bg-slate-800 text-slate-500"
                        : "bg-[#EEF2F7] text-[#002855]/45"
                    }`}
                  >
                    {sellStep > s.n ? (
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    ) : (
                      s.n
                    )}
                  </div>
                  <span
                    className={`text-xs font-semibold hidden sm:block ${
                      sellStep === s.n
                        ? dark
                          ? "text-white"
                          : "text-[#002855]"
                        : dark
                        ? "text-slate-400"
                        : "text-[#002855]/45"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {i < 2 && (
                  <div
                    className={`flex-1 h-0.5 mx-3 ${
                      sellStep > s.n
                        ? "bg-[#00A651]"
                        : dark
                        ? "bg-slate-800"
                        : "bg-[#EEF2F7]"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {sellSubmitted ? (
          <div
            className={`rounded-3xl border shadow-sm text-center py-16 px-6 ${
              dark
                ? "bg-[#0d1d33] border-slate-800"
                : "bg-white border-[#E4EAF1]"
            }`}
          >
            <div className="w-20 h-20 bg-[#00A651]/15 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className={`w-10 h-10 ${
                  dark ? "text-[#34d379]" : "text-[#00A651]"
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <img
              src="/regginlogo_nobg.webp"
              alt="Reggin logo"
              className="h-9 object-contain mx-auto mb-4 bg-white rounded-lg px-2.5 py-1"
            />
            <h2
              className={`text-2xl sm:text-3xl font-black mb-2 ${
                dark ? "text-white" : "text-[#002855]"
              }`}
            >
              Sikeresen beküldted az autód adatait!
            </h2>
            <p
              className={`max-w-lg mx-auto text-sm sm:text-base leading-relaxed ${
                dark ? "text-slate-300" : "text-[#002855]/65"
              }`}
            >
              Szakértőink átnézik a{" "}
              <span
                className={`font-bold ${
                  dark ? "text-white" : "text-[#002855]"
                }`}
              >
                {brand || "megadott"} {model}
              </span>{" "}
              adatait, és hamarosan felveszik veled a kapcsolatot az ajánlattal.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="bg-[#00A651] hover:bg-[#008040] text-white px-6 py-3 rounded-xl text-sm font-bold transition-colors"
              >
                Új autó feladása
              </button>
              <button
                type="button"
                onClick={handleBackClick}
                className={`border px-6 py-3 rounded-xl text-sm font-bold transition-colors ${
                  dark
                    ? "border-slate-700 hover:border-slate-500 text-slate-200"
                    : "border-[#D4DCE8] hover:border-[#002855] text-[#002855]"
                }`}
              >
                Vissza a főoldalra
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className={`rounded-3xl border shadow-sm p-6 sm:p-9 space-y-6 ${
              dark
                ? "bg-[#0d1d33] border-slate-800"
                : "bg-white border-[#E4EAF1]"
            }`}
          >
            {errorMsg && (
              <div
                className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                  dark
                    ? "bg-red-950/50 border-red-800 text-red-300"
                    : "bg-red-50 border-red-200 text-red-700"
                }`}
              >
                {errorMsg}
              </div>
            )}

            {/* 1. LÉPÉS: JÁRMŰ ADATAI */}
            {sellStep === 1 && (
              <div className="space-y-5">
                <div>
                  <h2
                    className={`text-xl font-black ${
                      dark ? "text-white" : "text-[#002855]"
                    }`}
                  >
                    1. Jármű alapadatai
                  </h2>
                  <p
                    className={`text-sm mt-1 ${
                      dark ? "text-slate-400" : "text-[#002855]/60"
                    }`}
                  >
                    Add meg az eladni kívánt autó legfontosabb műszaki adatait.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      className={`text-xs font-bold mb-1.5 block ${
                        dark ? "text-slate-300" : "text-[#002855]/75"
                      }`}
                    >
                      Márka *
                    </label>
                    <select
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00A651] focus:ring-2 focus:ring-[#00A651]/20 ${
                        dark
                          ? "border-slate-700 bg-[#132642] text-white"
                          : "border-[#D4DCE8] bg-white text-[#002855]"
                      }`}
                    >
                      <option value="">Válassz márkát...</option>
                      {brands.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                      <option value="Egyéb">Egyéb márka</option>
                    </select>
                  </div>

                  <div>
                    <label
                      className={`text-xs font-bold mb-1.5 block ${
                        dark ? "text-slate-300" : "text-[#002855]/75"
                      }`}
                    >
                      Modell / Típus *
                    </label>
                    <input
                      type="text"
                      value={model}
                      onChange={(e) => setModel(e.target.value)}
                      placeholder="pl. 320d Touring, Golf VIII, Octavia"
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00A651] focus:ring-2 focus:ring-[#00A651]/20 ${
                        dark
                          ? "border-slate-700 bg-[#132642] text-white placeholder:text-slate-500"
                          : "border-[#D4DCE8] bg-white text-[#002855] placeholder:text-slate-400"
                      }`}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      className={`text-xs font-bold mb-1.5 block ${
                        dark ? "text-slate-300" : "text-[#002855]/75"
                      }`}
                    >
                      Évjárat *
                    </label>
                    <input
                      type="number"
                      min={1970}
                      max={2027}
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      placeholder="pl. 2020"
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00A651] focus:ring-2 focus:ring-[#00A651]/20 ${
                        dark
                          ? "border-slate-700 bg-[#132642] text-white placeholder:text-slate-500"
                          : "border-[#D4DCE8] bg-white text-[#002855] placeholder:text-slate-400"
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      className={`text-xs font-bold mb-1.5 block ${
                        dark ? "text-slate-300" : "text-[#002855]/75"
                      }`}
                    >
                      Futásteljesítmény (km) *
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={100}
                      value={km}
                      onChange={(e) => setKm(e.target.value)}
                      placeholder="pl. 85000"
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00A651] focus:ring-2 focus:ring-[#00A651]/20 ${
                        dark
                          ? "border-slate-700 bg-[#132642] text-white placeholder:text-slate-500"
                          : "border-[#D4DCE8] bg-white text-[#002855] placeholder:text-slate-400"
                      }`}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      className={`text-xs font-bold mb-2 block ${
                        dark ? "text-slate-300" : "text-[#002855]/75"
                      }`}
                    >
                      Üzemanyag
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {fuelOptions.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setFuel(item)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                            fuel === item
                              ? dark
                                ? "bg-[#00A651] text-white border-[#00A651]"
                                : "bg-[#002855] text-white border-[#002855]"
                              : dark
                              ? "bg-[#132642] text-slate-300 border-slate-700 hover:border-slate-500"
                              : "bg-white text-[#002855]/80 border-[#D4DCE8] hover:border-[#002855]"
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      className={`text-xs font-bold mb-2 block ${
                        dark ? "text-slate-300" : "text-[#002855]/75"
                      }`}
                    >
                      Sebességváltó
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {transmissionOptions.map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTransmission(item)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                            transmission === item
                              ? dark
                                ? "bg-[#00A651] text-white border-[#00A651]"
                                : "bg-[#002855] text-white border-[#002855]"
                              : dark
                              ? "bg-[#132642] text-slate-300 border-slate-700 hover:border-slate-500"
                              : "bg-white text-[#002855]/80 border-[#D4DCE8] hover:border-[#002855]"
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. LÉPÉS: ÁLLAPOT & FELSZERELTSÉG */}
            {sellStep === 2 && (
              <div className="space-y-5">
                <div>
                  <h2
                    className={`text-xl font-black ${
                      dark ? "text-white" : "text-[#002855]"
                    }`}
                  >
                    2. Állapot és felszereltség
                  </h2>
                  <p
                    className={`text-sm mt-1 ${
                      dark ? "text-slate-400" : "text-[#002855]/60"
                    }`}
                  >
                    Minél pontosabb képet adsz az autóról, annál pontosabb ajánlatot tudunk adni.
                  </p>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      className={`text-xs font-bold mb-1.5 block ${
                        dark ? "text-slate-300" : "text-[#002855]/75"
                      }`}
                    >
                      Általános állapot
                    </label>
                    <select
                      value={condition}
                      onChange={(e) => setCondition(e.target.value)}
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00A651] ${
                        dark
                          ? "border-slate-700 bg-[#132642] text-white"
                          : "border-[#D4DCE8] bg-white text-[#002855]"
                      }`}
                    >
                      <option value="Újszerű">Újszerű</option>
                      <option value="Megkímélt">Megkímélt</option>
                      <option value="Normál">Normál</option>
                      <option value="Hibás / Sérült">Hibás / Sérült</option>
                    </select>
                  </div>

                  <div>
                    <label
                      className={`text-xs font-bold mb-1.5 block ${
                        dark ? "text-slate-300" : "text-[#002855]/75"
                      }`}
                    >
                      Szín
                    </label>
                    <input
                      type="text"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      placeholder="pl. Metálfekete"
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00A651] focus:ring-2 focus:ring-[#00A651]/20 ${
                        dark
                          ? "border-slate-700 bg-[#132642] text-white placeholder:text-slate-500"
                          : "border-[#D4DCE8] bg-white text-[#002855] placeholder:text-slate-400"
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      className={`text-xs font-bold mb-1.5 block ${
                        dark ? "text-slate-300" : "text-[#002855]/75"
                      }`}
                    >
                      Alvázszám (opcionális)
                    </label>
                    <input
                      type="text"
                      value={vin}
                      onChange={(e) => setVin(e.target.value)}
                      placeholder="pl. WBA..."
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00A651] focus:ring-2 focus:ring-[#00A651]/20 ${
                        dark
                          ? "border-slate-700 bg-[#132642] text-white placeholder:text-slate-500"
                          : "border-[#D4DCE8] bg-white text-[#002855] placeholder:text-slate-400"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className={`text-xs font-bold mb-2.5 block ${
                      dark ? "text-slate-300" : "text-[#002855]/75"
                    }`}
                  >
                    Felszereltség
                  </label>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {equipmentOptions.map((item) => {
                      const active = equipment.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => toggleEquipment(item)}
                          className={`flex items-center justify-between px-4 py-2.5 rounded-xl border text-left text-xs font-semibold transition-all ${
                            active
                              ? dark
                                ? "border-[#00A651] bg-[#00A651]/20 text-white"
                                : "border-[#00A651] bg-[#00A651]/10 text-[#002855]"
                              : dark
                              ? "border-slate-700 bg-[#132642] text-slate-300 hover:border-slate-500"
                              : "border-[#D4DCE8] bg-white text-[#002855]/75 hover:border-[#002855]/40"
                          }`}
                        >
                          <span>{item}</span>
                          <span
                            className={`w-4 h-4 rounded flex items-center justify-center text-[10px] font-black ${
                              active
                                ? "bg-[#00A651] text-white"
                                : dark
                                ? "border border-slate-600"
                                : "border border-[#D4DCE8]"
                            }`}
                          >
                            {active ? "✓" : ""}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    className={`text-xs font-bold mb-1.5 block ${
                      dark ? "text-slate-300" : "text-[#002855]/75"
                    }`}
                  >
                    Egyéb megjegyzés (szerviz, hibák, extrák)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Pl. friss műszaki, téli-nyári kerékszett, kisebb karc a lökhárítón..."
                    className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00A651] focus:ring-2 focus:ring-[#00A651]/20 resize-none ${
                      dark
                        ? "border-slate-700 bg-[#132642] text-white placeholder:text-slate-500"
                        : "border-[#D4DCE8] bg-white text-[#002855] placeholder:text-slate-400"
                    }`}
                  />
                </div>
              </div>
            )}

            {/* 3. LÉPÉS: ÁRAZÁS & KAPCSOLAT */}
            {sellStep === 3 && (
              <div className="space-y-5">
                <div>
                  <h2
                    className={`text-xl font-black ${
                      dark ? "text-white" : "text-[#002855]"
                    }`}
                  >
                    3. Irányár és elérhetőség
                  </h2>
                  <p
                    className={`text-sm mt-1 ${
                      dark ? "text-slate-400" : "text-[#002855]/60"
                    }`}
                  >
                    Add meg a kívánt árat és a kapcsolatfelvételi adataidat.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      className={`text-xs font-bold mb-1.5 block ${
                        dark ? "text-slate-300" : "text-[#002855]/75"
                      }`}
                    >
                      Elképzelt ár (Ft)
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={50000}
                      value={expectedPrice}
                      onChange={(e) => setExpectedPrice(e.target.value)}
                      placeholder="pl. 7500000"
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00A651] focus:ring-2 focus:ring-[#00A651]/20 ${
                        dark
                          ? "border-slate-700 bg-[#132642] text-white placeholder:text-slate-500"
                          : "border-[#D4DCE8] bg-white text-[#002855] placeholder:text-slate-400"
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      className={`text-xs font-bold mb-1.5 block ${
                        dark ? "text-slate-300" : "text-[#002855]/75"
                      }`}
                    >
                      Jármű helye (város)
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="pl. Miskolc"
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00A651] focus:ring-2 focus:ring-[#00A651]/20 ${
                        dark
                          ? "border-slate-700 bg-[#132642] text-white placeholder:text-slate-500"
                          : "border-[#D4DCE8] bg-white text-[#002855] placeholder:text-slate-400"
                      }`}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      className={`text-xs font-bold mb-1.5 block ${
                        dark ? "text-slate-300" : "text-[#002855]/75"
                      }`}
                    >
                      Teljes név *
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Kovács Péter"
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00A651] focus:ring-2 focus:ring-[#00A651]/20 ${
                        dark
                          ? "border-slate-700 bg-[#132642] text-white placeholder:text-slate-500"
                          : "border-[#D4DCE8] bg-white text-[#002855] placeholder:text-slate-400"
                      }`}
                    />
                  </div>

                  <div>
                    <label
                      className={`text-xs font-bold mb-1.5 block ${
                        dark ? "text-slate-300" : "text-[#002855]/75"
                      }`}
                    >
                      Telefonszám *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+36 30 123 4567"
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00A651] focus:ring-2 focus:ring-[#00A651]/20 ${
                        dark
                          ? "border-slate-700 bg-[#132642] text-white placeholder:text-slate-500"
                          : "border-[#D4DCE8] bg-white text-[#002855] placeholder:text-slate-400"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className={`text-xs font-bold mb-1.5 block ${
                      dark ? "text-slate-300" : "text-[#002855]/75"
                    }`}
                  >
                    E-mail cím *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="pelda@email.hu"
                    className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#00A651] focus:ring-2 focus:ring-[#00A651]/20 ${
                      dark
                        ? "border-slate-700 bg-[#132642] text-white placeholder:text-slate-500"
                        : "border-[#D4DCE8] bg-white text-[#002855] placeholder:text-slate-400"
                    }`}
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-[#D4DCE8] accent-[#00A651]"
                  />
                  <span
                    className={`text-xs leading-relaxed ${
                      dark ? "text-slate-400" : "text-[#002855]/70"
                    }`}
                  >
                    Elfogadom az{" "}
                    <span
                      className={`font-bold ${
                        dark ? "text-slate-200" : "text-[#002855]"
                      }`}
                    >
                      Általános Szerződési Feltételeket
                    </span>{" "}
                    és az{" "}
                    <span
                      className={`font-bold ${
                        dark ? "text-slate-200" : "text-[#002855]"
                      }`}
                    >
                      Adatvédelmi nyilatkozatot
                    </span>
                    , és hozzájárulok, hogy a megadott adataimmal megkeressenek.
                  </span>
                </label>
              </div>
            )}

            {/* Alsó léptető gombok */}
            <div
              className={`pt-4 border-t flex items-center justify-between gap-4 ${
                dark ? "border-slate-800" : "border-[#EEF2F7]"
              }`}
            >
              {sellStep > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg("");
                    setSellStep((s) => s - 1);
                  }}
                  className={`border px-5 py-3 rounded-xl text-sm font-bold transition-colors ${
                    dark
                      ? "border-slate-700 hover:border-slate-500 text-slate-200"
                      : "border-[#D4DCE8] hover:border-[#002855] text-[#002855]"
                  }`}
                >
                  ← Előző lépés
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleBackClick}
                  className={`text-sm font-semibold transition-colors ${
                    dark
                      ? "text-slate-400 hover:text-white"
                      : "text-[#002855]/65 hover:text-[#002855]"
                  }`}
                >
                  Mégse
                </button>
              )}

              {sellStep < 3 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="bg-[#002855] hover:bg-[#00A651] text-white px-6 py-3 rounded-xl text-sm font-bold transition-colors"
                >
                  Következő lépés →
                </button>
              ) : (
                <button
                  type="submit"
                  className="bg-[#00A651] hover:bg-[#008040] text-white px-7 py-3 rounded-xl text-sm font-black transition-colors"
                >
                  Ajánlatkérés beküldése
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}