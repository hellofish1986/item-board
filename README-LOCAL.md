# 本地 PostgreSQL 版本部署指南

## 前提条件

需要安装：
- **Node.js** (v16+)
- **PostgreSQL** (v12+)

---

## 步骤 1：安装 PostgreSQL

### macOS
```bash
brew install postgresql
brew services start postgresql
```

### Ubuntu/Debian
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### Windows
下载并安装：https://www.postgresql.org/download/windows/

---

## 步骤 2：配置数据库

### 设置密码
```bash
# 进入 PostgreSQL
sudo -u postgres psql

# 设置密码（替换 your_password）
ALTER USER postgres WITH PASSWORD 'your_password';

# 退出
\q
```

---

## 步骤 3：安装后端依赖

```bash
cd /root/.openclaw/workspace/item-board/server

# 安装 npm 包
npm install

# 复制环境变量文件
cp .env.example .env

# 编辑 .env 文件，填入你的数据库密码
# DB_PASSWORD=你的密码
```

---

## 步骤 4：初始化数据库

```bash
cd /root/.openclaw/workspace/item-board/server
npm run init-db
```

成功后会看到：
```
✅ 数据库 item_board 创建成功
✅ 数据表 items 创建成功
✅ 索引创建成功
✅ 测试数据插入成功
🎉 数据库初始化完成！
```

---

## 步骤 5：启动后端服务

```bash
cd /root/.openclaw/workspace/item-board/server
npm start
```

看到以下输出表示成功：
```
✅ 数据库连接成功
🚀 服务器运行在 http://localhost:3000
```

---

## 步骤 6：打开前端页面

**方式 1：直接打开文件**
```
/root/.openclaw/workspace/item-board/index-local.html
```
用浏览器直接打开即可。

**方式 2：用本地服务器（推荐）**
```bash
cd /root/.openclaw/workspace/item-board
python3 -m http.server 8080
```
然后访问 `http://localhost:8080/index-local.html`

---

## 步骤 7：测试

1. 打开 `index-local.html`
2. 应该能看到 4 条测试数据
3. 点击 **➕ 发布闲置** 测试发布功能
4. 上传图片、填写信息、发布

---

## API 端点

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | `/api/items` | 获取所有物品 |
| GET | `/api/items/:id` | 获取单个物品 |
| POST | `/api/items` | 创建物品 |
| PUT | `/api/items/:id` | 更新物品 |
| DELETE | `/api/items/:id` | 删除物品 |
| GET | `/api/stats` | 统计信息 |
| GET | `/api/health` | 健康检查 |

---

## 常见问题

### Q: 无法连接数据库？
A: 检查 `.env` 文件中的密码是否正确，PostgreSQL 是否运行。

### Q: 图片上传失败？
A: 确保 `server/uploads` 目录存在且有写权限。

### Q: 跨域错误？
A: 后端已配置 CORS，确保前端访问的是 `http://localhost:3000` 的 API。

### Q: 如何重置数据库？
```bash
# 删除数据库
dropdb -U postgres item_board

# 重新初始化
npm run init-db
```

---

## 让别人访问（局域网）

1. 确保服务器防火墙允许 3000 和 8080 端口
2. 获取本机 IP：`ifconfig` 或 `ip addr`
3. 别人访问：`http://你的 IP:8080/index-local.html`

---

🎉 完成！现在你有一个完全本地的闲置物品交易平台了！
