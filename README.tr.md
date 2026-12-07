# ChatGPT uygulama örnekleri

Bu galeride ChatGPT konuşmasına yerleşen bileşenleri ve bu bileşenlere veri sağlayan MCP sunucularını birlikte inceleyebilirsiniz. İlk deneme için Pizzaz örneğini derleyip Python veya Node.js sunucusunu başlatın. [Apps SDK belgeleri](https://developers.openai.com/apps-sdk)

## Örnek seçme

| Örnek | Ne gösteriyor? | Kod |
| --- | --- | --- |
| Pizzaz | Liste, kaydırılabilir kartlar, harita ve sipariş akışı | [Node.js](pizzaz_server_node/) · [Python](pizzaz_server_python/) |
| Alışveriş sepeti | Araç çağrıları arasında sepet durumunu `widgetSessionId` ile paylaşma | [Python](shopping_cart_python/README.md) |
| Güneş sistemi | Sohbet içinde üç boyutlu bir sahne gösterme | [Python](solar-system_server_python/) |
| Kitchen sink lite | Tema ve görünüm durumunu okuma, `setWidgetState` ile kaydetme ve bileşenden `callTool` çağırma | [Node.js](kitchen_sink_server_node/) · [Python](kitchen_sink_server_python/) |
| Kimlik doğrulama | Oturum gerektiren araç çağrılarını uygulama | [Python](authenticated_server_python/README.md) |

## Türkçe sepeti deneme

[Alışveriş sepeti bileşeni](src/shopping-cart/) ChatGPT dili Türkçe olduğunda ürünleri, düğmeleri ve ekran okuyucu etiketlerini Türkçe gösterir. Uygulamayı ChatGPT dışında açarsanız sayfa veya tarayıcı dili kullanılır. **Yumurta** kartında **Ekle** düğmesine basıp miktarı değiştirebilirsiniz. Arayüz dili değiştiğinde sepetteki ürünlerin kimliği ve adedi korunur.

## Galeriyi çalıştırma

Node.js 18 veya üzeri, pnpm ve Python örnekleri için Python 3.10 veya üzeri gerekir. Depo kökünde şu komutları çalıştırın.

```sh
pnpm install
pnpm run build
```

Arayüz kaynakları [src](src/) altında yer alır. [Derleme betiği](build-all.mts), her bileşen için sürümlenmiş HTML, JavaScript ve CSS dosyalarını `assets/` klasörüne yazar. Arayüz üzerinde çalışırken `pnpm run dev`, derlenen dosyaları yerelde sunmak için `pnpm run serve` kullanabilirsiniz.

### Pizzaz sunucusu

Node.js seçeneği için depo kökünden çalıştırın.

```sh
cd pizzaz_server_node
pnpm start
```

Python seçeneği için depo kökünde bir sanal ortam oluşturup sunucuyu başlatın.

```sh
python -m venv .venv
source .venv/bin/activate
python -m pip install -r pizzaz_server_python/requirements.txt
python -m uvicorn pizzaz_server_python.main:app --port 8000
```

Windows PowerShell'de sanal ortamı etkinleştirme komutu `.\.venv\Scripts\Activate.ps1` şeklindedir.

## Bir araç sonucu ekranda nasıl görünür?

1. MCP sunucusu araç adını, açıklamasını ve giriş şemasını bildirir.
2. ChatGPT uygun aracı çağırır. Sunucu isteği işler ve yapılandırılmış verileri döndürür.
3. Araçla ilişkilendirilen `_meta.ui.resourceUri`, ChatGPT'nin ilgili arayüz kaynağını bulmasını sağlar. Bileşen sonuçları konuşmada görüntüler.

Sepet örneğinde arayüz ve model aynı sepet durumunu görür. Canlı mağazada sepetin kalıcı kaydını sunucuda tutmak gerekir. [Sepetin çalışma biçimi](shopping_cart_python/README.md)

## ChatGPT ile deneme

[Geliştirici modunu](https://platform.openai.com/docs/guides/developer-mode) açın ve uygulamayı erişilebilir HTTPS MCP adresiyle bağlayın. Yerel Python sunucusuna bir geliştirme tüneli üzerinden bağlanacaksanız, sunucuyu başlatmadan önce `MCP_ALLOWED_HOSTS` değerine tünelin tam ana bilgisayar adını, `MCP_ALLOWED_ORIGINS` değerine ise aynı adresin HTTPS kökenini girin.

Pizzaz uygulamasını sohbete ekleyip “Şehirde hangi pizzacıları önerirsin?” diye sorun. Kendi verilerinizi bağlamak için [Python araç işleyicilerini](pizzaz_server_python/main.py) veya [Node.js kaynaklarını](pizzaz_server_node/src/) düzenleyebilirsiniz.

[Diğer sunucular ve dağıtım seçenekleri](README.md) · [MIT lisansı](LICENSE)
