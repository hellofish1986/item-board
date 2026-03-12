const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const SERVER_IP = process.env.SERVER_IP || '43.99.3.50';

// 中间件
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 确保上传目录存在
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// 配置文件上传
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'item-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB 限制
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('只允许上传图片文件'));
    }
  }
});

// 数据库连接
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'item_board'
});

// 测试数据库连接
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ 数据库连接失败:', err.message);
  } else {
    console.log('✅ 数据库连接成功');
  }
});

// API 路由

// 获取所有物品
app.get('/api/items', async (req, res) => {
  try {
    const { category, is_free, search, sort } = req.query;
    
    let query = 'SELECT * FROM items WHERE 1=1';
    const params = [];
    let paramIndex = 1;
    
    if (category && category !== 'all') {
      query += ` AND category = $${paramIndex}`;
      params.push(category);
      paramIndex++;
    }
    
    if (is_free !== undefined) {
      query += ` AND is_free = $${paramIndex}`;
      params.push(is_free === 'true');
      paramIndex++;
    }
    
    if (search) {
      query += ` AND (name ILIKE $${paramIndex} OR description ILIKE $${paramIndex})`;
      params.push(`%${search}%`);
      paramIndex++;
    }
    
    // 排序
    switch (sort) {
      case 'oldest':
        query += ' ORDER BY created_at ASC';
        break;
      case 'price-low':
        query += ' ORDER BY price ASC';
        break;
      case 'price-high':
        query += ' ORDER BY price DESC';
        break;
      default:
        query += ' ORDER BY created_at DESC';
    }
    
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('获取物品失败:', error);
    res.status(500).json({ error: '获取物品失败' });
  }
});

// 获取单个物品
app.get('/api/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM items WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: '物品不存在' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('获取物品失败:', error);
    res.status(500).json({ error: '获取物品失败' });
  }
});

// 创建物品
app.post('/api/items', upload.single('image'), async (req, res) => {
  try {
    const { name, category, description, price, is_free, contact, seller_name } = req.body;
    
    let image_url = null;
    if (req.file) {
      image_url = `http://${SERVER_IP}:${PORT}/uploads/${req.file.filename}`;
    }
    
    const result = await pool.query(
      `INSERT INTO items (name, category, description, price, is_free, contact, image_url, seller_name)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [name, category || 'other', description, parseFloat(price) || 0, is_free === 'true' || is_free === true, contact, image_url, seller_name || '匿名用户']
    );
    
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('创建物品失败:', error);
    res.status(500).json({ error: '创建物品失败' });
  }
});

// 更新物品
app.put('/api/items/:id', upload.single('image'), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, category, description, price, is_free, contact, seller_name } = req.body;
    
    let image_url = req.body.image_url || null;
    if (req.file) {
      image_url = `http://localhost:${PORT}/uploads/${req.file.filename}`;
    }
    
    const result = await pool.query(
      `UPDATE items 
       SET name = $1, category = $2, description = $3, price = $4, is_free = $5, contact = $6, image_url = $7, seller_name = $8, updated_at = CURRENT_TIMESTAMP
       WHERE id = $9
       RETURNING *`,
      [name, category, description, parseFloat(price) || 0, is_free === 'true', contact, image_url, seller_name, id]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: '物品不存在' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('更新物品失败:', error);
    res.status(500).json({ error: '更新物品失败' });
  }
});

// 删除物品
app.delete('/api/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM items WHERE id = $1 RETURNING *', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: '物品不存在' });
    }
    
    res.json({ message: '删除成功' });
  } catch (error) {
    console.error('删除物品失败:', error);
    res.status(500).json({ error: '删除物品失败' });
  }
});

// 统计信息
app.get('/api/stats', async (req, res) => {
  try {
    const total = await pool.query('SELECT COUNT(*) FROM items');
    const free = await pool.query('SELECT COUNT(*) FROM items WHERE is_free = true');
    const paid = await pool.query('SELECT COUNT(*) FROM items WHERE is_free = false');
    
    res.json({
      total: parseInt(total.rows[0].count),
      free: parseInt(free.rows[0].count),
      paid: parseInt(paid.rows[0].count)
    });
  } catch (error) {
    console.error('获取统计失败:', error);
    res.status(500).json({ error: '获取统计失败' });
  }
});

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 服务器运行在 http://localhost:${PORT}`);
  console.log(`📊 API 文档：http://localhost:${PORT}/api/health`);
});
