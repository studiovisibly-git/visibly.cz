import type { VehicleScope } from "./poptavka";

// Stejná orientace v ceně na stránce služby i v průvodci. Částka je za jeden vůz.
export const vehiclePrices = {
  logo: "od 3 000 Kč",
  carPartial: "10 000–25 000 Kč",
  vanPartial: "15 000–25 000 Kč",
  carFull: "od 30 000 Kč",
  vanFull: "od 40 000 Kč",
};

export type WrapOption = {
  id: VehicleScope;
  label: string;
  price: string;
  time: string;
  text: string;
};

export function wrapOptions(van: boolean): WrapOption[] {
  return [
    {
      id: "logo",
      label: "Logo a kontakt",
      price: vehiclePrices.logo,
      time: "několik hodin",
      text: van
        ? "Název a telefon vyřežeme z fólie a nalepíme na boky a zadní dveře. Kolem písmen zůstane vidět lak."
        : "Logo na přední dveře, web nebo telefon na záď. Písmena vyřežeme z fólie bez pozadí.",
    },
    {
      id: "castecny",
      label: "Částečný polep",
      price: van ? vehiclePrices.vanPartial : vehiclePrices.carPartial,
      time: "obvykle 1 den",
      text: van
        ? "Na boční panel dáme velký motiv. Kontakt umístíme na zadní dveře tak, aby číslo nerozdělila spára."
        : "Motiv může navazovat přes oboje dveře až k zadnímu kolu. Zbytek karoserie využijeme jako pozadí.",
    },
    {
      id: "celopolep",
      label: "Celopolep",
      price: van ? vehiclePrices.vanFull : vehiclePrices.carFull,
      time: van ? "2–3 dny" : "1–3 dny",
      text: van
        ? "Fólií sjednotíme barvu celé dodávky včetně sloupků a prahů. Na novou plochu přidáme firemní grafiku."
        : "Fólií překryjeme původní barvu vozu. Předem si domluvíme i provedení střechy, zrcátek a nárazníků.",
    },
  ];
}
