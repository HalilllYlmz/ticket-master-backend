# 🎟️ Ticket Master Backend

Ticket Master Backend, yüksek ölçeklenebilirlik, veri tutarlılığı ve performans odaklı geliştirilmiş bir **etkinlik bilet satış sistemi**dir.
Proje; **Microservices** mimarisine geçişe hazır, modüler ve sürdürülebilir bir **Monolithic** yapı üzerine inşa edilmiştir.

Bu repository, yalnızca çalışan bir API değil; **Enterprise-Grade Backend Architecture** prensipleri gözetilerek tasarlanmış, gerçek dünya ölçekli bir backend uygulamasıdır.

---

## 🧰 Teknolojiler

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge\&logo=typescript\&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge\&logo=node.js\&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge\&logo=postgresql\&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DD0031?style=for-the-badge\&logo=redis\&logoColor=white)
![RabbitMQ](https://img.shields.io/badge/RabbitMQ-FF6600?style=for-the-badge\&logo=rabbitmq\&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-0db7ed?style=for-the-badge\&logo=docker\&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-OpenAPI-green?style=for-the-badge\&logo=swagger)

---

## 🚀 Özellikler & Mimari Yaklaşım

Bu proje, **ölçeklenebilirlik**, **güvenlik** ve **bakım kolaylığı** odaklı tasarlanmıştır.

### 🛡️ Güvenlik & Kimlik Doğrulama

* JWT tabanlı authentication
* `bcrypt` ile güçlü parola hashleme
* Rol tabanlı erişim kontrolü (**RBAC – Admin / User**)
* Middleware bazlı route koruması

### ⚛️ ACID Transactions & Veri Tutarlılığı

* Bilet satın alma işlemlerinde:

  * **Race Condition** önleme
  * **Overbooking (çifte satış)** engelleme
* Veritabanı transaction’ları ve atomic update kullanımı

### ⚡ Cache & Performans

* Redis tabanlı cache katmanı
* Okuma ağırlıklı endpoint’lerde yüksek performans
* Cache invalidation stratejileri

### 🐰 Asenkron & Event-Driven Mimari

* RabbitMQ ile message-based iletişim
* E-posta vb. yavaş işlemler worker’lara aktarılır
* API hiçbir zaman bloklanmaz

### ✅ Veri Doğrulama

* `Zod` ile runtime validation
* Request & response seviyesinde tip güvenliği
* Hatalı veriler erken aşamada yakalanır

### 🐳 Containerization

* API, PostgreSQL, Redis ve RabbitMQ
* Docker Compose ile tek komutla ayağa kalkar

---

## 🛠️ Teknoloji Yığını (Tech Stack)

* **Dil:** TypeScript
* **Runtime:** Node.js (Express)
* **Veritabanı:** PostgreSQL 15
* **ORM:** Drizzle ORM (Type-Safe SQL)
* **Cache:** Redis
* **Message Broker:** RabbitMQ
* **Validation:** Zod
* **API Dokümantasyonu:** Swagger (OpenAPI 3.0)
* **DevOps:** Docker & Docker Compose

---

## 🏗️ Proje Kurulumu

Yerel ortamda projeyi çalıştırmak için yalnızca **Docker** kurulu olması yeterlidir.

### 1️⃣ Repoyu Klonlayın

```bash
git clone https://github.com/kullaniciadi/ticket-master-backend.git
cd ticket-master-backend
```

### 2️⃣ Ortam Değişkenleri

```bash
cp .env.example .env
```

### 3️⃣ Servisleri Başlatın

```bash
docker-compose up -d --build
```

### 4️⃣ Veritabanı Şemasını Yükleyin

```bash
npm run db:push
```

---

## 🔌 API Dokümantasyonu (Swagger)

API, **Swagger (OpenAPI 3.0)** ile dokümante edilmiştir.

👉 **[http://localhost:3000/api-docs](http://localhost:3000/api-docs)**

### 🔐 JWT Kullanımı

1. `POST /api/auth/login` ile token alın
2. Swagger UI → **Authorize 🔒**
3. Sadece token’ı girin
4. Korumalı endpoint’ler artık erişilebilir

---

## 🔐 Auth

* `POST /api/auth/register` – Kullanıcı kaydı
* `POST /api/auth/login` – JWT üretir
* `GET /api/auth/profile` – Kullanıcı profili (**JWT gerekli**)

## 🎫 Events

* `GET /api/events` – Etkinlikleri listeler (**Redis cache**)
* `POST /api/events` – Etkinlik oluştur (**Admin only**)

## 🎟️ Tickets

* `POST /api/tickets/buy` – Bilet satın al (**Transaction & MQ**)
* `GET /api/tickets/my-tickets` – Kullanıcının biletleri

---

## 📂 Proje Yapısı

```text
src/
├── config/         # DB, Redis, RabbitMQ konfigürasyonları
├── controllers/    # Request / Response yönetimi
├── middlewares/    # JWT Auth, RBAC
├── routes/         # API endpoint tanımları
├── services/       # İş mantığı
├── workers/        # RabbitMQ worker’ları
├── types/          # Ortak TypeScript tipleri
└── db/             # Drizzle ORM şemaları
```

---

## 🧠 Mimari Notlar

* Controller → Service → DB katmanlı yapı
* İş kuralları controller içinde yazılmaz
* Stateless API tasarımı
* Microservice’e geçiş için hazır bounded context’ler

---

## 🧪 Testler (Auth API)

Bu projede **Auth (Register / Login)** uç noktaları için entegrasyon testleri yazılmıştır. Testler, gerçek servis bağlantıları (PostgreSQL, Redis, RabbitMQ) ile çalışacak şekilde yapılandırılmıştır.

### Kullanılan Teknolojiler

* **Jest** – Test koşucusu
* **Supertest** – HTTP endpoint testleri
* **PostgreSQL (Drizzle ORM)** – Veritabanı
* **Redis** – Cache / Token yönetimi
* **RabbitMQ** – Event & mesajlaşma altyapısı

---

### Test Senaryoları

Aşağıdaki senaryolar `Auth API` için kapsanmıştır:

1. **POST /api/auth/register**

   * Yeni kullanıcı başarıyla kayıt olur
   * `201 Created` döner

2. **POST /api/auth/login**

   * Kayıtlı kullanıcı giriş yapabilir
   * `200 OK` ve **JWT Token** döner

3. **POST /api/auth/register (Duplicate Email)**

   * Aynı email ile tekrar kayıt olunamaz
   * `400 Bad Request` döner

---

### Test Akışı

* Testler başlamadan önce:

  * PostgreSQL bağlantısı kurulur
  * RabbitMQ bağlantısı başlatılır

* Testler bittikten sonra:

  * Redis bağlantısı kapatılır
  * PostgreSQL client kapatılır

Bu sayede testler **gerçekçi bir production benzeri ortamda** çalıştırılır.

---

### Testleri Çalıştırma

```bash
npm run test
```

veya

```bash
npm run test:watch
```

---

### Örnek Test Dosyası

```ts
POST /api/auth/register -> başarılı kayıt
POST /api/auth/login    -> token döner
Duplicate email         -> 400 hatası
```

> ⚠️ Not: Test ortamında kullanılan veritabanı **production DB olmamalıdır**. Ayrı bir `test` veritabanı kullanılması önerilir.

---


## 📌 Gelecek Planları

* Refresh Token & Token Rotation
* Rate Limiting & Brute Force koruması
* API Gateway
* Microservices ayrımı
* Observability (Prometheus & Grafana)

---

## 📄 Lisans

MIT License
