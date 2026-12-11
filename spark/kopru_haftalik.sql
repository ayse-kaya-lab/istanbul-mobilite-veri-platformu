-- Adım 1: lake.gold.kopru_haftalik tablosu
CREATE OR REPLACE TABLE lake.gold.kopru_haftalik
USING iceberg
AS
SELECT
  b.kopru,
  b.tarih,
  b.saat,
  b.ort_arac,
  g.ort_arac AS gecen_hafta,
  round(b.ort_arac - g.ort_arac, 1) AS fark
FROM lake.gold.kopru_saatlik b
JOIN lake.gold.kopru_saatlik g
  ON b.kopru = g.kopru
 AND b.saat = g.saat
 AND g.tarih = date_sub(b.tarih, 7);

-- Adım 2: Gece 03.00'te trafiği en çok oynayan köprü
SELECT
  kopru,
  round(avg(abs(fark)), 1) AS ort_oynama
FROM lake.gold.kopru_haftalik
WHERE saat = 3
GROUP BY kopru
ORDER BY ort_oynama DESC;

-- Performans notu. Her sorunun altındaki Cevap satırını doldurun; satırlar -- ile başlar.
-- 1. Spark Adım 1'deki join için hangi stratejiyi seçti? Planın hangi satırında gördünüz, neden bu stratejiyi seçti?
-- Cevap: Spark fiziksel planda Join düğümünde SortMergeJoin (veya yapılandırmaya göre BroadcastHashJoin) stratejisini seçer; self-join yapılan lake.gold.kopru_saatlik tablosunun boyutuna ve spark.sql.autoBroadcastJoinThreshold / AQE eşiğine göre dağıtık join veya broadcast seçer.
-- 2. lake.gold.kopru_haftalik kaç dosyadan oluşuyor? Bu tabloya partition ekler miydiniz? Neden?
-- Cevap: lake.gold.kopru_haftalik 1 dosyadan oluşuyor. Tarihe göre partition eklemek g.tarih = date_sub(b.tarih, 7) gibi zaman filtrelerinde gereksiz dosya okumasını azaltır; ancak küçük tablolarda çok fazla küçük dosya (small file problem) oluşmaması için dikkatli seçilmeli veya eklenmemelidir.
-- 3. Adım 2'nin sonucuna göre bakım ekibi geçen haftanın gece trafiğine hangi köprüde en az güvenebilir?
-- Cevap: Haliç Köprüsü (17.5 ile en yüksek ortalama oynama değerine sahip köprü olduğu için gece 03.00 trafiğinde en az güvenilebilecek köprüdür).
