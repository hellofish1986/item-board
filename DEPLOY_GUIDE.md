# 闲置物品公告板 - GitHub 部署指南

## 快速部署步骤

### 1️⃣ 在 GitHub 创建仓库

1. 登录 github.com
2. 点击右上角 **+** → **New repository**
3. 仓库名：`item-board`
4. 设为 **Public**
5. **不要** 勾选 "Add a README file"
6. 点击 **Create repository**

---

### 2️⃣ 推送代码

在 GitHub 仓库页面，复制你的仓库地址，然后执行：

```bash
cd /root/.openclaw/workspace/item-board

# 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/item-board.git

# 推送代码
git push -u origin main
```

如果提示分支名不对，用这个：
```bash
git push -u origin master
```

---

### 3️⃣ 开启 GitHub Pages

1. 进入你的 GitHub 仓库
2. 点击 **Settings**（设置）
3. 左侧菜单找到 **Pages**
4. **Build and deployment** 下：
   - Source: **Deploy from a branch**
   - Branch: **main** (或 master)
   - Folder: **/(root)**
5. 点击 **Save**

---

### 4️⃣ 等待并访问

等待 1-2 分钟，然后访问：

```
https://你的用户名.github.io/item-board/
```

---

## 📦 本地文件位置

所有文件已准备好，在：
```
/root/.openclaw/workspace/item-board/
```

包含：
- `index.html` - 主页面
- `README.md` - 说明文档
- `deploy.sh` - 自动部署脚本（可选）

---

## ❓ 常见问题

**Q: 推送时需要密码？**
A: 可以使用 GitHub Token 或配置 SSH 密钥

**Q: Pages 页面显示 404？**
A: 等待 1-2 分钟，GitHub 需要时间构建

**Q: 如何更新代码？**
A: 修改后执行 `git add . && git commit -m "更新" && git push`

---

🎉 祝你部署成功！
