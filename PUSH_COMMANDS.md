# 推送命令（复制粘贴即可）

## 在 GitHub 创建仓库后，执行以下命令：

```bash
# 进入项目目录
cd /root/.openclaw/workspace/item-board

# 添加远程仓库（把 YOUR_USERNAME 换成你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/item-board.git

# 推送代码
git push -u origin main
```

## 如果提示分支名不对，用这个：

```bash
git push -u origin master
```

## 如果提示需要认证，可以用 Token：

```bash
git remote add origin https://YOUR_TOKEN@github.com/YOUR_USERNAME/item-board.git
git push -u origin main
```

---

## 开启 Pages 后访问地址：

```
https://YOUR_USERNAME.github.io/item-board/
```
