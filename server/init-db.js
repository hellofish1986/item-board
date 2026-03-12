const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD,
  database: 'postgres' // 先连接默认数据库
});

async function initDatabase() {
  let client;
  
  try {
    client = await pool.connect();
    
    // 创建数据库（如果不存在）
    const dbName = process.env.DB_NAME || 'item_board';
    await client.query(`
      SELECT pg_terminate_backend(pid) 
      FROM pg_stat_activity 
      WHERE datname = '${dbName}' AND pid <> pg_backend_pid()
    `);
    await client.query(`CREATE DATABASE ${dbName}`);
    console.log(`✅ 数据库 ${dbName} 创建成功`);
    
  } catch (error) {
    if (error.code === '42P04') {
      console.log(`ℹ️  数据库已存在，跳过创建`);
    } else {
      console.error('❌ 创建数据库失败:', error.message);
    }
  } finally {
    if (client) client.release();
    await pool.end();
  }
  
  // 连接到新创建的数据库
  const dbPool = new Pool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'item_board'
  });
  
  let dbClient;
  
  try {
    dbClient = await dbPool.connect();
    
    // 创建物品表
    await dbClient.query(`
      CREATE TABLE IF NOT EXISTS items (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        category VARCHAR(50) DEFAULT 'other',
        description TEXT NOT NULL,
        price DECIMAL(10, 2) DEFAULT 0,
        is_free BOOLEAN DEFAULT FALSE,
        contact VARCHAR(255) NOT NULL,
        image_url VARCHAR(500),
        seller_name VARCHAR(100),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✅ 数据表 items 创建成功');
    
    // 创建索引
    await dbClient.query(`
      CREATE INDEX IF NOT EXISTS idx_items_category ON items(category);
      CREATE INDEX IF NOT EXISTS idx_items_is_free ON items(is_free);
      CREATE INDEX IF NOT EXISTS idx_items_created_at ON items(created_at DESC);
    `);
    console.log('✅ 索引创建成功');
    
    // 插入测试数据
    await dbClient.query(`
      INSERT INTO items (name, category, description, price, is_free, contact, seller_name)
      VALUES 
        ('闲置山地自行车', 'sports', '捷安特山地车，8 成新，变速正常，轮胎磨损小，因换车出售', 800, false, '微信：test123', '张三'),
        ('儿童绘本套装', 'books', '适合 3-6 岁儿童，共 20 本，九成新，无涂画', 0, true, '电话：138****5678', '李四'),
        ('办公椅', 'furniture', '人体工学椅，可调节高度和扶手，网布透气，使用 1 年', 350, false, '钉钉：wangwu', '王五'),
        ('iPhone 充电线', 'electronics', '原装 Lightning 充电线，1 米，全新未拆封', 50, false, '微信：test123', '赵六')
      ON CONFLICT DO NOTHING
    `);
    console.log('✅ 测试数据插入成功');
    
    console.log('\n🎉 数据库初始化完成！');
    console.log('运行 npm start 启动服务器\n');
    
  } catch (error) {
    console.error('❌ 初始化失败:', error.message);
  } finally {
    if (dbClient) dbClient.release();
    await dbPool.end();
  }
}

initDatabase();
