window.BULGUM = function ({ gunler = [], gecis = [], ortanca, RENK } = {}) {
  const pazarIdx = gunler.findIndex((g) => g && g.ad === "Pazar");
  const isGunleri = gecis.filter((_, i) => i !== pazarIdx);
  const olagan = typeof ortanca === "function" ? ortanca(isGunleri) : 0;

  const enCokIdx = gecis.length ? gecis.indexOf(Math.max(...gecis)) : 0;
  const ayrilanGun = (gunler[enCokIdx] && gunler[enCokIdx].ad) || "Pazar";
  const ayrilanSayi = gecis[enCokIdx] || 0;
  const farkOrani = olagan ? Math.round(((ayrilanSayi - olagan) / olagan) * 100) : 0;

  const renkAna = (RENK && RENK.rayli) || "#1f6feb";
  const renkGri = (RENK && RENK.gri) || "#8b949e";

  return {
    baslik: `${ayrilanGun} gunu olagan yolculuktan sapma`,
    metin: [
      `Hafta ici olagan gecis ortancasi ${olagan} seviyesinde; en yuksek gun ${ayrilanGun} gunu ${ayrilanSayi} ile kaydedildi.`,
      `Bu gun olagan duzeyin yuzde ${farkOrani} kadari uzerinde; nedeni hafta sonu hareketliligi olabilir.`
    ],
    not: "Kaynak: Istanbul Mobilite Veri Platformu, 11 Subat 2026.",
    seriler: [
      { ad: "Gunluk gecis", veri: gecis, renk: renkAna },
      { ad: "Olagan cizgi", veri: gecis.map(() => olagan), renk: renkGri }
    ]
  };
};