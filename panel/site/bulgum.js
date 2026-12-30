bulgu(async () => {
  const gunler = (await yukle("sehir")).gunler;
  const detay = (await yukle("hat_detay")).MARMARAY;
  const gunluk = detay.g;
  const haftaIciOlagan = toplam(detay.s[0]);
  const cumartesiOlagan = toplam(detay.s[1]);
  const hedefIdx = gunler.findIndex(g => g.gun === "2024-02-24");
  const hedefGun = gunler[hedefIdx];
  const hedefDeger = gunluk[hedefIdx];

  return {
    baslik: "Marmaray'ın üç aydaki en yoğun günü",
    metin: [
      `Marmaray'da ${tarih(hedefGun.gun)} cumartesi günü ${okunur(hedefDeger)} yolculuk yapıldı. Bu sayı üç ayın en yükseği.`,
      `Olağan bir cumartesi günü ${okunur(cumartesiOlagan)}, olağan bir hafta içi gününde ${okunur(haftaIciOlagan)} yolculuk yapılıyor. 24 Şubat'ta oran olarak en çok artan istasyonlar Söğütlüçeşme, Florya Akvaryum ve Süreyya Plajı. Üçü de sahile yakın. Güzel hava ve o akşam Kadıköy'de oynanan Fenerbahçe - Kasımpaşa maçı bu yoğunluğu açıklıyor olabilir.`,
    ],
    cubuk: {
      etiketler: gunler.map(g => tarih(g.gun)),
      veri: gunluk,
      birim: "yolculuk",
      renk: gunluk.map((_, i) => (i === hedefIdx ? RENK.karayolu : "#c3cbe0")),
      aciklama: [["24 Şubat cumartesi", RENK.karayolu], ["Diğer günler", "#c3cbe0"]],
    },
    not: "Ocak-Mart 2024, Marmaray gün gün yolculuk. Yoğunluğun nedeni tahmindir. Maçın kaynağı: TFF, 24 Şubat 2024.",
  };
});