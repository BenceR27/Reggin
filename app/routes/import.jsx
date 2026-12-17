import { ServicePage } from "../components/ServicePage";

export function meta() {
  return [{ title: "Importálás - Reggin" }];
}

export default function Import() {
  return (
    <ServicePage
      kind="import"
      eyebrow="Autóimport egyszerűen"
      title="A kiszemelt autód, bárhol is legyen Európában."
      intro="Szakértőink felkutatják, ellenőrzik és hazahozzák a megfelelő járművet. Nincs nyelvi akadály, rejtett költség vagy bonyolult papírmunka."
      cardTitle="Mit vállalunk?"
      checks={["Nemzetközi járműkeresés", "Független helyszíni átvizsgálás", "Szállítás és teljes honosítás", "6 hónap REGGIN garancia"]}
      benefitsTitle="Biztonságos import, kompromisszumok nélkül"
      benefits={[
        ["Teljes körű ügyintézés", "A kereséstől a magyar rendszámig minden lépést kézben tartunk."],
        ["Ellenőrzött előélet", "Alvázszám, szervizmúlt és kilométeróra-adatok részletes vizsgálata."],
        ["Átlátható költségek", "Előre kalkulált szállítási, honosítási és regisztrációs díjak."],
      ]}
      steps={[
        ["Igényfelmérés", "Megbeszéljük a kívánt márkát, modellt, felszereltséget és a teljes keretet."],
        ["Keresés és ellenőrzés", "Partnerhálózatunkból kiválasztjuk és műszakilag átvizsgáljuk a legjobb autókat."],
        ["Szállítás és honosítás", "Hazaszállítjuk az autót, intézzük az okmányokat és a magyar forgalomba helyezést."],
        ["Kulcsátadás", "Átvizsgálva, kitakarítva és magyar rendszámmal adjuk át az autódat."],
      ]}
      subjectLabel="Keresett márka / modell"
      subjectPlaceholder="pl. BMW 530d"
      optionLabel="Tervezett keret"
      options={["5–10 millió Ft", "10–15 millió Ft", "15–25 millió Ft", "25 millió Ft felett"]}
    />
  );
}
