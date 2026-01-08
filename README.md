# Ürün Yönetim Sistemi

Spring Boot (Backend) ve React (Frontend) kullanılarak geliştirilmiş öğretici bir CRUD uygulaması.

## Proje Yapısı

### Backend (Spring Boot)
- **Model**: `Product.java` - Veritabanı tablosunu temsil eden entity sınıfı
- **Repository**: `ProductRepository.java` - Veritabanı işlemleri için interface
- **Service**: `ProductService.java` - İş mantığı katmanı
- **Controller**: `ProductController.java` - REST API endpoint'leri

### Frontend (React)
- **Services**: `productService.js` - Backend API ile iletişim
- **Components**: 
  - `ProductList.js` - Ürün listesi ve ana sayfa
  - `ProductForm.js` - Ürün ekleme/düzenleme formu

## Gereksinimler

- Java 25
- Node.js ve npm
- PostgreSQL veritabanı

## Kurulum

### 1. PostgreSQL Veritabanı

PostgreSQL'de yeni bir veritabanı oluşturun:
```sql
CREATE DATABASE productdb;
```

### 2. Backend Kurulumu

1. `application.properties` dosyasındaki veritabanı bilgilerini düzenleyin:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/productdb
spring.datasource.username=postgres
spring.datasource.password=postgres
```

2. Spring Boot uygulamasını çalıştırın:
```bash
mvn spring-boot:run
```

Backend `http://localhost:8080` adresinde çalışacaktır.

### 3. Frontend Kurulumu

1. Frontend klasörüne gidin:
```bash
cd frontend
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. React uygulamasını çalıştırın:
```bash
npm start
```

Frontend `http://localhost:3000` adresinde çalışacaktır.

## Kullanım

1. Tarayıcıda `http://localhost:3000` adresine gidin
2. "Yeni Ürün Ekle" butonuna tıklayarak ürün ekleyin
3. Tablodaki "Düzenle" butonu ile ürünleri güncelleyin
4. "Sil" butonu ile ürünleri silebilirsiniz

## API Endpoint'leri

- `GET /api/products` - Tüm ürünleri listele
- `GET /api/products/{id}` - ID'ye göre ürün getir
- `POST /api/products` - Yeni ürün ekle
- `PUT /api/products/{id}` - Ürün güncelle
- `DELETE /api/products/{id}` - Ürün sil

