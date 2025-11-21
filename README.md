## Test Builder – Drag & Drop Case Study

Bu proje, PDF ile tanımlanan “Test Builder” ön mülakat case’ini bire bir uygular. Sağda bileşen listesi içeren bir sidebar ve solda sürükle-bırak yapılabilen canvas alanı bulunur. Kullanıcılar sidebar’daki Header, Footer, Card, Text Content ve Slider bileşenlerini canvas’a bırakır; her bırakma işleminde konum grid’e snaplenir, yüzde bazlı metrikler hesaplanır ve benzersiz kimlikle state’e eklenir.

### Canlı Demo

- https://react-drag-drop-builder-murat-kazma.vercel.app/

### Desteklenen Bileşen Davranışları

- **Header**: 100% genişlik, 80px yükseklik, sticky top.
- **Footer**: 100% genişlik, 60px yükseklik, canvas altına pinlenmiş.
- **Card**: 300x200px kart, draggable + resizable (aspect ratio korunur).
- **Text Content**: Esnek genişlik/x yüzdesi, serbest resize, HTML & plain text içerik alanı.
- **Slider**: 100% genişlik, 400px yükseklik, yatay yerleşim.

### TC-001 – TC-004 Özeti

- Drag start’ta yarı şeffaf görünüm, grabbing cursor ve özel drag image.
- Canvas dragover highlight, valid alanlarda copy, çakışma veya alan dışı durumlarda not-allowed cursor.
- Drop sırasında grid snap + relative yüzdeler hesaplanır, çarpışma kontrolü yapılır.
- Seçim, taşıma, resize, Delete tuşu ile silme ve toolbar’dan z-index yönetimi uygulanır.

### TC-005 – JSON Export

- `Sidebar` üzerindeki “JSON Export” butonu tüm state’i PDF’deki şemayla uyumlu olarak oluşturur.
- Project, canvas/grid snapshot, element bazlı responsive tanımlar ve içerik metadata’ları export edilir.

## Geliştirme

```bash
npm install
npm run dev
```
