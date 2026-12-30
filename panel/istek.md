bulgu(async () => {
  const detay = (await yukle("hat_detay")).Marmaray;
  const haftaIciSaat = detay.s[0];
  const cumartesiSaat = detay.s[1];
  const pazarSaat = detay.s[2];

  const haftaIciToplam = toplam(haftaIciSaat);
  const cumartesiToplam = toplam(cumartesiSaat);
  const pazarToplam = toplam(pazarSaat);

  const ogledenSonraSaatler = SAATLER.filter(s => s >= 12 && s <= 17);
  const cumartesiOneCikan = SAATLER.map(s =>
    s >= 12 && s <= 17 ? cumartesiSaat[s] : null
  );

  return {
    baslik: "Marmaray'da cumartesi öğleden sonra yoğunluğu",
    metin: [
      `Marmaray hattında olağan bir hafta içi günde ${okunur(haftaIciToplam)} yolculuk yapılırken pazar günü ${okunur(pazarToplam)} yolculuk görülüyor. Cumartesi toplamı ise ${okunur(cumartesiToplam)} düzeyinde.`,
      `Özellikle ${saat(12)} ile ${saat(17)} saatleri arasında cumartesi yoğunluğu hafta içi çizgisinin üzerine çıkabilir. Akşam zirvesi ise olağan bir hafta içi günde ${saatte(18)} öne çıkıyor.`,
    ],
    cizgi: {
      etiketler: SAATLER.map(saat),
      birim: "yolculuk",
      seriler: [
        { ad: "Hafta içi", veri: haftaIciSaat, renk: RENK.rayli },
        { ad: "Pazar", veri: pazarSaat, renk: RENK.gri },
        { ad: "Cumartesi", veri: cumartesiSaat, renk: RENK.karayolu },
        { ad: "Cumartesi (12-17)", veri: cumartesiOneCikan, renk: "#c3cbe0" },
      ],
    },
    not: `Ocak-Mart 2024, Marmaray olağan gün saat profilleri (${ogledenSonraSaatler.length} saatlik öğleden sonra penceresi vurgulu).`,
  };
});