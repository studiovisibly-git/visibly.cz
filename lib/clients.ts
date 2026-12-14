export type ClientLogo = {
  name: string;
  src: string;
  /** Šířka celého SVG v procentech buňky, včetně prázdných okrajů v kresbě. */
  width: number;
  /** Optická korekce středu v procentech vlastní šířky a výšky SVG. */
  shift?: string;
};

export const clientLogos: ClientLogo[] = [
  { name: "Hotel Andante", src: "/logos/andante.svg", width: 66 },
  { name: "Canis", src: "/logos/canis.svg", width: 69 },
  { name: "Broker Consulting", src: "/logos/broker-consulting.svg", width: 73, shift: "3% 3%" },
  { name: "BBQ Art Bistro", src: "/logos/bbq.svg", width: 34, shift: "2% 4%" },
  { name: "Hansen Reinders", src: "/logos/hansen.svg", width: 63 },
  { name: "PS Green", src: "/logos/ps-green.svg", width: 64 },

  { name: "Nord Invest Company", src: "/logos/nord-invest.svg", width: 77 },
  { name: "KHT", src: "/logos/kht.svg", width: 49, shift: "3% 0" },
  { name: "Iberia Hotel & Restaurant", src: "/logos/iberia.svg", width: 70, shift: "0 -4%" },
  { name: "Jirdos", src: "/logos/jirdos.svg", width: 72, shift: "3% 0" },
  { name: "Křikloun", src: "/logos/krikloun.svg", width: 47 },
  { name: "Teichmann Real Estate", src: "/logos/teichmann.svg", width: 90, shift: "0 4%" },

  { name: "Medica Iberia", src: "/logos/medica.svg", width: 45 },
  { name: "Rage Fitness", src: "/logos/rage-fitness-logo.svg", width: 67 },
  { name: "Pavlík", src: "/logos/pavlik.svg", width: 42, shift: "0 -4%" },
  { name: "Smart Phoenix", src: "/logos/smart.svg", width: 66 },
  { name: "Rodina v pohybu", src: "/logos/rodina.svg", width: 54 },
];
