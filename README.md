# 🎟️ Ticket Master Backend

Bu proje, yüksek ölçeklenebilirlik, veri tutarlılığı ve performans odaklı geliştirilmiş bir **etkinlik bilet satış sistemi**dir. **Microservices** mimarisine geçişe hazır, modüler bir **Monolithic** yapı üzerine kurulmuştur.

---

## 🧰 Teknolojiler

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge\&logo=typescript\&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge\&logo=node.js\&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge\&logo=postgresql\&logoColor=white)
![Redis](https://img.shields.io/badge/redis-%23DD0031.svg?style=for-the-badge\&logo=redis\&logoColor=white)
![RabbitMQ](https://img.shields.io/badge/RabbitMQ-FF6600?style=for-the-badge\&logo=rabbitmq\&logoColor=white)
![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge\&logo=docker\&logoColor=white)

---

## 🚀 Özellikler & Mimari

Bu proje sadece "çalışan kod" değil, **Kurumsal Yazılım Standartları (Enterprise Grade)** gözetilerek tasarlanmıştır.

* **🛡️ Güvenlik & Auth**
  JWT tabanlı kimlik doğrulama, `bcrypt` ile şifreleme ve Rol Tabanlı Erişim Kontrolü (**RBAC – Admin / User**).

* **⚛️ ACID Transactions**
  Bilet satın alma işlemlerinde **Race Condition** ve **Overbooking (çifte satış)** problemlerini önlemek için **veritabanı transaction** ve **atomic update** kullanımı.

* **⚡ Caching Stratejisi**
  Redis ile okuma performansını %90+ artıran cache yapısı ve **cache invalidation** mekanizması.

* **🐰 Asenkron Mimari**
  E-posta gönderimi gibi yavaş işlemlerin API’yi bloklamaması için **RabbitMQ + Worker** yapısı (Event‑Driven Architecture).

* **✅ Veri Doğrulama**
  `Zod` ile runtime validation ve uçtan uca tip güvenliği.

* **🐳 Containerization**
  Tüm servislerin (API, DB, Cache, MQ) **Docker Compose** ile tek komutla ayağa kaldırılması.

---

## 🛠️ Teknoloji Yığını (Tech Stack)

* **Dil:** TypeScript, Node.js (Express)
* **Veritabanı:** PostgreSQL 15
* **ORM:** Drizzle ORM (Type‑safe SQL)
* **Cache:** Redis
* **Message Broker:** RabbitMQ
* **Validation:** Zod
* **DevOps:** Docker & Docker Compose

---

## 🏗️ Proje Kurulumu

Projeyi yerel ortamınızda çalıştırmak için **Docker** kurulu olması yeterlidir.

### 1️⃣ Repoyu Klonlayın

```bash
git clone https://github.com/kullaniciadi/ticket-master-backend.git
cd ticket-master-backend
```

### 2️⃣ Çevresel Değişkenler

`.env.example` dosyasını `.env` olarak kopyalayın.
Docker için tüm ayarlar hazırdır.

### 3️⃣ Servisleri Başlatın (Sihirli Komut 🪄)

```bash
docker-compose up -d --build
```

Bu komut aşağıdaki servisleri ayağa kaldırır:

* Node.js API
* PostgreSQL
* Redis
* RabbitMQ

### 4️⃣ Veritabanı Şemasını Yükleyin

```bash
npm run db:push
```

---

## 🔌 API Dokümantasyonu

Servis varsayılan olarak **[http://localhost:3000](http://localhost:3000)** adresinde çalışır.

### 🔐 Auth

* `POST /api/auth/register` – Yeni kullanıcı kaydı
* `POST /api/auth/login` – Giriş yap ve JWT al
* `GET /api/auth/profile` – Profil bilgisi (**Token gerekli**)

### 🎫 Events (Etkinlikler)

* `GET /api/events` – Tüm etkinlikleri listele (**Redis Cache destekli**)
* `POST /api/events` – Yeni etkinlik oluştur (**Sadece Admin**)

### 🎟️ Tickets (Biletler)

* `POST /api/tickets/buy` – Bilet satın al (**Transaction & RabbitMQ destekli**)
* `GET /api/tickets/my-tickets` – Satın aldığım biletler

---

## 📂 Proje Yapısı

```text
src/
├── config/         # DB, Redis, RabbitMQ bağlantı ayarları
├── controllers/    # Request / Response yönetimi (validasyon burada)
├── middlewares/    # Auth (JWT) ve diğer ara katmanlar
├── routes/         # API rotaları ve endpoint tanımları
├── services/       # İş mantığı (Business Logic) ve DB sorguları
├── workers/        # RabbitMQ kuyruğunu dinleyen arka plan işçileri
├── types/          # TypeScript tip tanımları ve interface’ler
└── db/             # Drizzle ORM şema tanımları
```