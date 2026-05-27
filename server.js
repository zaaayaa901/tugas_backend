const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'products.json');

// Middleware
app.use(bodyParser.json());

// Fungsi untuk membaca database
function readDatabase() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      return { products: [], nextId: 1 };
    }
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading database:', error);
    return { products: [], nextId: 1 };
  }
}

// Fungsi untuk menulis database
function writeDatabase(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing database:', error);
  }
}

// Fungsi validasi
function validateProduct(product) {
  const errors = [];

  if (!product.name || typeof product.name !== 'string' || product.name.trim() === '') {
    errors.push('name: String, tidak boleh kosong');
  }

  if (!Number.isInteger(product.price) || product.price <= 0) {
    errors.push('price: harus Integer positif');
  }

  if (!Number.isInteger(product.stock) || product.stock <= 0) {
    errors.push('stock: harus Integer positif');
  }

  if (!product.category || typeof product.category !== 'string' || product.category.trim() === '') {
    errors.push('category: String, tidak boleh kosong');
  }

  return errors;
}

// GET /api/products - Menampilkan semua produk
app.get('/api/products', (req, res) => {
  try {
    const db = readDatabase();
    res.status(200).json({
      success: true,
      message: 'Data produk berhasil diambil',
      data: db.products,
      total: db.products.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server',
      error: error.message
    });
  }
});

// POST /api/products - Menambah produk baru
app.post('/api/products', (req, res) => {
  try {
    const { name, price, stock, category } = req.body;

    // Validasi input
    const validationErrors = validateProduct({ name, price, stock, category });
    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validasi data gagal',
        errors: validationErrors
      });
    }

    const db = readDatabase();
    const newProduct = {
      id: db.nextId,
      name: name.trim(),
      price,
      stock,
      category: category.trim(),
      createdAt: new Date().toISOString()
    };

    db.products.push(newProduct);
    db.nextId++;
    writeDatabase(db);

    res.status(201).json({
      success: true,
      message: 'Produk berhasil ditambahkan',
      data: newProduct
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server',
      error: error.message
    });
  }
});

// PUT /api/products/:id - Mengupdate data produk (Harga/Stok) berdasarkan ID
app.put('/api/products/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { price, stock, category, name } = req.body;

    const db = readDatabase();
    const product = db.products.find(p => p.id === parseInt(id));

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Produk dengan ID ${id} tidak ditemukan`
      });
    }

    // Validasi data yang akan diupdate
    const updateData = {
      name: name !== undefined ? name : product.name,
      price: price !== undefined ? price : product.price,
      stock: stock !== undefined ? stock : product.stock,
      category: category !== undefined ? category : product.category
    };

    const validationErrors = validateProduct(updateData);
    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validasi data gagal',
        errors: validationErrors
      });
    }

    // Update produk
    product.name = updateData.name.trim();
    product.price = updateData.price;
    product.stock = updateData.stock;
    product.category = updateData.category.trim();
    product.updatedAt = new Date().toISOString();

    writeDatabase(db);

    res.status(200).json({
      success: true,
      message: 'Produk berhasil diupdate',
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server',
      error: error.message
    });
  }
});

// DELETE /api/products/:id - Menghapus produk berdasarkan ID
app.delete('/api/products/:id', (req, res) => {
  try {
    const { id } = req.params;
    const db = readDatabase();
    const productIndex = db.products.findIndex(p => p.id === parseInt(id));

    if (productIndex === -1) {
      return res.status(404).json({
        success: false,
        message: `Produk dengan ID ${id} tidak ditemukan`
      });
    }

    const deletedProduct = db.products.splice(productIndex, 1);
    writeDatabase(db);

    res.status(200).json({
      success: true,
      message: 'Produk berhasil dihapus',
      data: deletedProduct[0]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan server',
      error: error.message
    });
  }
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint tidak ditemukan'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server berjalan pada http://localhost:${PORT}`);
});
