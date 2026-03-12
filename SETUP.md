# Supabase 设置指南

## 步骤 1：创建 Supabase 项目

1. 访问 [supabase.com](https://supabase.com)
2. 点击 **Start your project** 或 **Sign Up**
3. 用 GitHub/Email 登录
4. 点击 **New project**
5. 填写：
   - **Name**: `item-board`
   - **Database Password**: 记下来（后面用不到但需要设置）
   - **Region**: 选离你近的（亚洲选 Singapore 或 Tokyo）
6. 点击 **Create new project**

等待几分钟，项目创建完成。

---

## 步骤 2：创建数据库表

1. 进入项目后，点击左侧 **Table Editor**
2. 点击 **New table**
3. 填写：
   - **Name**: `items`
   - **Enable RLS**: ✅ 勾选
4. 点击 **Create**

### 添加列

点击 **Add column**，依次添加：

| 名称 | 类型 | 默认值 | 可空 |
|------|------|--------|------|
| `name` | `text` | - | ❌ |
| `description` | `text` | - | ❌ |
| `price` | `numeric` | `0` | ✅ |
| `is_free` | `boolean` | `false` | ❌ |
| `contact` | `text` | - | ❌ |
| `image_url` | `text` | - | ✅ |
| `seller_name` | `text` | - | ✅ |

`id` 和 `created_at` 会自动创建。

---

## 步骤 3：创建存储桶（用于图片）

1. 点击左侧 **Storage**
2. 点击 **New bucket**
3. 填写：
   - **Name**: `item-images`
   - **Public**: ✅ 勾选（公开访问）
4. 点击 **Create bucket**

### 设置存储策略

1. 在 Storage 页面，点击 `item-images` 桶
2. 点击 **Policies** 标签
3. 点击 **New policy**
4. 选择 **For full customization**
5. 填写：
   - **Policy name**: `Allow public upload`
   - **Allowed operation**: `INSERT`, `SELECT`, `UPDATE`, `DELETE`
   - **Target roles**: `anon`, `authenticated`
6. 点击 **Review** → **Save policy**

或者用 SQL 编辑器执行：
```sql
CREATE POLICY "Allow public upload"
ON storage.objects FOR ALL
USING (bucket_id = 'item-images')
WITH CHECK (bucket_id = 'item-images');
```

---

## 步骤 4：获取 API 密钥

1. 点击左侧 **Settings**（齿轮图标）
2. 点击 **API**
3. 复制：
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon/public key**: `eyJhbG...`（很长的字符串）

---

## 步骤 5：配置到代码中

1. 打开 `/root/.openclaw/workspace/item-board/index.html`
2. 找到这部分（大约第 370 行）：

```javascript
const SUPABASE_URL = 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';
```

3. 替换为你的值：

```javascript
const SUPABASE_URL = 'https://你的项目 ID.supabase.co';
const SUPABASE_ANON_KEY = '你的 anon key';
```

4. 保存文件

---

## 步骤 6：推送更新到 GitHub

```bash
cd /root/.openclaw/workspace/item-board
git add .
git commit -m "集成 Supabase 后台"
git push
```

---

## 步骤 7：测试

1. 访问 `https://hellofish1986.github.io/item-board/`
2. 点击 **➕ 发布闲置**
3. 填写信息并发布
4. 应该能看到物品出现在列表中！

---

## 常见问题

### Q: 图片上传失败？
A: 检查存储桶策略是否正确，确保是公开的。

### Q: 发布后看不到数据？
A: 检查浏览器控制台（F12）的错误信息。

### Q: 需要用户登录吗？
A: 当前版本是匿名发布，如需用户认证可以后续添加。

### Q: 免费额度够吗？
A: 免费套餐：
- 数据库：500MB
- 存储：1GB
- 带宽：5GB/月
对于小项目完全够用！

---

🎉 完成！现在你的公告板有真正的后台了！
