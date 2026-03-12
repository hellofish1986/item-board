# 闲置物品公告板

一个简单好用的闲置物品分享平台。

## 功能

- 📝 发布闲置物品（名称、描述、价格/免费、联系方式、图片）
- 📋 物品展示墙（卡片式布局）
- 🔍 搜索 + 筛选（全部/免费/出售）
- 📊 统计面板（总数、免费数、出售数）
- 💾 本地存储（数据保存在浏览器）
- 📱 响应式设计（手机电脑都能用）

## 部署到 GitHub Pages

### 步骤 1：创建 GitHub 仓库

1. 登录 GitHub
2. 点击右上角 **+** → **New repository**
3. 仓库名：`item-board`（或你喜欢的名字）
4. 设为 **Public**
5. 不要初始化 README
6. 点击 **Create repository**

### 步骤 2：推送代码

在仓库页面复制你的仓库地址，然后运行：

```bash
cd /root/.openclaw/workspace/item-board
git remote add origin https://github.com/你的用户名/你的仓库名.git
git push -u origin main
```

### 步骤 3：开启 Pages

1. 进入仓库的 **Settings** → **Pages**
2. Source 选择 **Deploy from a branch**
3. Branch 选择 **main**，文件夹选 **/(root)**
4. 点击 **Save**

### 步骤 4：访问网站

等待 1-2 分钟，你的网站就会在：
```
https://你的用户名.github.io/你的仓库名/
```

## 本地测试

直接用浏览器打开 `index.html` 即可预览。

## 技术栈

- 纯 HTML/CSS/JavaScript
- LocalStorage 本地存储
- 无需后端，开箱即用
