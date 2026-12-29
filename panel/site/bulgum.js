bulgu({
  gunler: typeof gunler !== "undefined" ? gunler : [],
  gecis: typeof gecis !== "undefined" ? gecis : [],
  ortanca: typeof ortanca === "function" ? ortanca : (d) => d[Math.floor(d.length / 2)] || 0,
  RENK: typeof RENK !== "undefined" ? RENK : { rayli: "#1f6feb", gri: "#8b949e" },
  baslik: "Hafta sonu yolculuk sapmasi",
  metin: [
    "Hafta ici gunlere gore ayrilan gunlerde olağan disi bir artis olabilir.",
    "Verideki ortanca deger ile en yuksek gun arasindaki fark mevsimsel olabilir."
  ],
  not: "Kaynak: Istanbul Mobilite Veri Platformu, 11 Subat 2026."
});