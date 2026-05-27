# Toko Elektronik Online REST API

REST API sederhana untuk mengelola produk elektronik online menggunakan Express.js dengan database persistent berbentuk file JSON.

## Requirements

- Node.js (v14 atau lebih tinggi)
- npm atau yarn

## Installation

1. Clone atau download project ini
2. Install dependencies:

```bash
npm install
```

## Running the Server

Untuk menjalankan server:

```bash
npm start
```

Server akan berjalan pada `http://localhost:3000`

Untuk development dengan auto-reload (memerlukan nodemon):

```bash
npm run dev
```

## API Endpoints

### 1. GET /api/electronics
Menampilkan semua produk elektronik.

**Response:**
```json
{
  "success": true,
  "message": "Data produk berhasil diambil",
  "data": [
    {
      "id": 1,
      "name": "iPhone 15 Pro",
      "price": 15999000,
      "stock": 50,
      "category": "Smartphone",
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "total": 5
}
```

### 2. POST /api/electronics
Menambah produk elektronik baru.

**Request Body:**
```json
{
  "name": "Samsung Galaxy S24",
  "price": 12999000,
  "stock": 40,
  "category": "Smartphone"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Produk berhasil ditambahkan",
  "data": {
    "id": 6,
    "name": "Samsung Galaxy S24",
    "price": 12999000,
    "stock": 40,
    "category": "Smartphone",
    "createdAt": "2024-01-20T15:45:00.000Z"
  }
}
```

### 3. PUT /api/electronics/:id
Mengupdate data produk berdasarkan ID (bisa update harga, stok, atau data lainnya).

**Request Body (dapat mengupdate sebagian atau seluruh field):**
```json
{
  "price": 11999000,
  "stock": 35
}
```

**Response:**
```json
{
  "success": true,
  "message": "Produk berhasil diupdate",
  "data": {
    "id": 1,
    "name": "iPhone 15 Pro",
    "price": 11999000,
    "stock": 35,
    "category": "Smartphone",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-20T15:50:00.000Z"
  }
}
```

### 4. DELETE /api/electronics/:id
Menghapus produk elektronik berdasarkan ID.

**Response:**
```json
{
  "success": true,
  "message": "Produk berhasil dihapus",
  "data": {
    "id": 6,
    "name": "Samsung Galaxy S24",
    "price": 12999000,
    "stock": 40,
    "category": "Smartphone",
    "createdAt": "2024-01-20T15:45:00.000Z"
  }
}
```

## Health Check

**GET /health**

Endpoint untuk mengecek status server.

**Response:**
```json
{
  "success": true,
  "message": "Server berjalan dengan baik"
}
```

## Struktur Database

Database disimpan dalam file `products.json` dengan struktur:

```json
{
  "products": [
    {
      "id": 1,
      "name": "string",
      "price": 0,
      "stock": 0,
      "category": "string",
      "createdAt": "string (ISO 8601 format)",
      "updatedAt": "string (ISO 8601 format)"
    }
  ],
  "nextId": 6
}
```

## Validasi Data

Setiap produk harus memenuhi validasi berikut:

- **name**: String, tidak boleh kosong
- **price**: Integer positif (> 0)
- **stock**: Integer positif (> 0)
- **category**: String, tidak boleh kosong

Kategori yang tersedia:
- Smartphone
- Laptop
- Aksesoris
- Audio
- Gaming

## Error Handling

Jika terjadi kesalahan, API akan mengembalikan response dengan format:

```json
{
  "success": false,
  "message": "Deskripsi error",
  "errors": ["error1", "error2"]
}
```

## Testing dengan cURL

### Mendapatkan semua produk:
```bash
curl http://localhost:3000/api/electronics
```

### Menambah produk baru:
```bash
curl -X POST http://localhost:3000/api/electronics \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Dell XPS 15",
    "price": 18999000,
    "stock": 25,
    "category": "Laptop"
  }'
```

### Update produk:
```bash
curl -X PUT http://localhost:3000/api/electronics/1 \
  -H "Content-Type: application/json" \
  -d '{
    "price": 14999000,
    "stock": 45
  }'
```

### Menghapus produk:
```bash
curl -X DELETE http://localhost:3000/api/electronics/1
```

## Technologies Used

- Express.js - Web framework
- Body-parser - Middleware untuk parsing JSON
- Node.js File System (fs) - Untuk manage file JSON
- Nodemon - Development tool untuk auto-reload

## Project Structure

```
backend_ejak/
├── server.js          # Main server file
├── package.json       # Dependencies dan scripts
├── products.json      # Database file (di .gitignore)
├── README.md          # Dokumentasi
└── .gitignore         # Git ignore rules
```

## Notes

- Database disimpan dalam file JSON, data akan hilang jika file dihapus
- Untuk production, gunakan database yang lebih robust seperti MongoDB atau PostgreSQL
- `products.json` tidak akan di-commit ke Git karena sudah di-list di `.gitignore`

## Author

Backend EJAK - Semester 6

## License

ISC
