import { ServicePage } from "../components/ServicePage";

export function meta() {
  return [{ title: "Tárolás - Reggin" }];
}

export default function Storage() {
  return (
    <ServicePage
      kind="storage"
      eyebrow="Prémium járműtárolás"
      title="Biztonságos hely az autódnak, amíg távol vagy."
      intro="Rövid és hosszú távú, felügyelt tárolás személyautók, veteránok és szezonális járművek számára Miskolcon."
      cardTitle="Mit biztosítunk?"
      checks={["0–24 órás kamerás megfigyelés", "Fedett és zárt tárolóhelyek", "Rugalmas havi konstrukciók", "Állapotmegőrző extra szolgáltatások"]}
      benefitsTitle="Több mint egy parkolóhely"
      benefits={[
        ["Őrzött telephely", "Kamerával megfigyelt, beléptetőrendszerrel védett miskolci terület."],
        ["Időjárás elleni védelem", "Fedett és zárt tárolóhelyek rövid vagy hosszú időtartamra."],
        ["Gondoskodó tárolás", "Igény szerint akkumulátortöltés, guminyomás-ellenőrzés és mozgatás."],
      ]}
      steps={[
        ["Ajánlatkérés", "Add meg a jármű adatait és a tervezett tárolási időszakot."],
        ["Hely kiválasztása", "Segítünk kiválasztani a megfelelő kültéri, fedett vagy zárt helyet."],
        ["Állapotfelvétel", "Érkezéskor fényképes állapotlapot készítünk és rögzítjük az igényeket."],
        ["Biztonságos átvétel", "Előre egyeztetett időpontban, gyorsan és dokumentáltan veheted át autódat."],
      ]}
      subjectLabel="Jármű típusa"
      subjectPlaceholder="pl. személyautó, veterán"
      optionLabel="Tárolás időtartama"
      options={["1 hónap alatt", "1–3 hónap", "3–6 hónap", "6 hónap felett"]}
    />
  );
}
