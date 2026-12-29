# İstanbul Mobilite Veri Platformu

[![Yayın](https://github.com/ayse-kaya-lab/istanbul-mobilite-veri-platformu/actions/workflows/yayin.yml/badge.svg)](https://github.com/ayse-kaya-lab/istanbul-mobilite-veri-platformu/actions/workflows/yayin.yml)

İstanbul'da toplu taşıma ve trafik verilerini işleyip hatların yoğunluğunu ve öne çıkan bulguları açık bir panelde sunar.

**Canlı panel:** https://ayse-kaya-lab.github.io/istanbul-mobilite-veri-platformu/

Hazırlayan: [ayse-kaya-lab](https://www.linkedin.com/in/ayse-kaya-0245273bb?utm_source=share_via&utm_content=profile&utm_medium=member_android), Açıköğretim öğrencisi, yapay zekâ destekli kodlama ve veri mühendisliği

## Neler Var

- Ocak-Mart 2024'ün 644.870.949 yolculuğu ve 2024'ün 19.080.773 trafik ölçümü: hat hat, istasyon istasyon, köprü köprü, saat saat.
- Herkesin kullanabileceği bir panel: hattınızı ya da köprünüzü seçip sakin saatini bulabilir, veri setlerini indirebilirsiniz.
- Gece zinciri: o gecenin verisini alıyor, sınıyor, raporları kuruyor ve paneli yeniden yazıyor. Yedi gecenin kaydıyla çalıştırıldı.
- Panelin tablolarında 17 test. Dosyalardaki yolculuk sayısı ile paneldeki sayı tutmazsa panel yayına çıkmıyor.
- Zincir durunca telefona gelen uyarı ve ne yapılacağını yazan bir [runbook](RUNBOOK.md).

## Mimari

```mermaid
flowchart LR
    A["Aylık dosyalar<br>toplu ulaşım, trafik"] --> B[("Bronze<br>geldiği gibi")]
    G1["Gece gelen veri<br>API ve üç dosya"] --> B
    B --> K{"Kalite<br>sayılar tutuyor mu?"}
    K --> S[("Silver<br>temiz, tekil")]
    S --> G[("Gold<br>sorulara hazır")]
    G --> D{"Denetim<br>testler, GitHub Actions"}
    D --> W["Canlı panel<br>GitHub Pages"]
    K -. "sayı tutmazsa" .-> U["Telegram uyarısı<br>ve runbook"]
```

Tabloların tek tek yolu panelin [Nasıl Yapıldı](https://ayse-kaya-lab.github.io/istanbul-mobilite-veri-platformu/nasil.html#mimari) sayfasında.

| Katman | Araç |
|---|---|
| Depolama | Apache Iceberg tabloları, Apache Polaris kataloğu |
| İşleme | DuckDB, dbt, Apache Spark |
| Orkestrasyon | Apache Airflow 3 |
| Denetim ve yayın | dbt testleri, GitHub Actions, GitHub Pages |

## Beni En Çok Uğraştıran

Makefile başındaki bozuk satırı temizleyip yolculuk_gunluk.sql modelinde number_of_passage kolonuna geçerek panel denetimini ve veri üretimini tamamlamak.

## Verdiğim Bir Karar

Bulgu kaydında şablon yerine veride ayrışan dönemi seçip not alanına URL yerine kaynak adı ve tarih yazmak.

## Nereden Başlanır

| Dosya | İçerik |
|---|---|
| [panel/dbt/models](panel/dbt/models) | Panelin tabloları |
| [panel/dbt/tests](panel/dbt/tests) | Testler: yolculuk kayboldu mu, bir gün iki kez mi yüklendi? |
| [dags/platform.py](dags/platform.py) | Gece zincirinin bütünü |
| [panel/site](panel/site) | Panelin sayfaları |
| [.github/workflows/yayin.yml](.github/workflows/yayin.yml) | Denetim ve yayın hattı |
| [lab/KURULUM.md](lab/KURULUM.md) | Ortamın kurulması |

## Veri Ve Lisans

Kaynak: İstanbul Büyükşehir Belediyesi Açık Veri Portalı (data.ibb.gov.tr), İBB Açık Veri Lisansı. Veri eğitim için yeniden düzenlendi.

Bu platform Tech Istanbul Data Engineering Bootcamp'in bitirme projesi olarak kuruldu.
