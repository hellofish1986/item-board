#!/bin/bash

echo "🚀 部署到 GitHub Pages"
echo ""

# 检查是否已配置 git
if ! git config user.email > /dev/null 2>&1; then
    echo "⚠️  请先配置 git 用户信息："
    echo "   git config user.email '你的邮箱@example.com'"
    echo "   git config user.name '你的名字'"
    echo ""
    exit 1
fi

# 获取仓库地址
read -p "请输入你的 GitHub 仓库地址 (例如：https://github.com/用户名/item-board.git): " REPO_URL

if [ -z "$REPO_URL" ]; then
    echo "❌ 仓库地址不能为空"
    exit 1
fi

# 添加远程仓库
git remote add origin $REPO_URL 2>/dev/null || git remote set-url origin $REPO_URL

echo ""
echo "📦 推送到 GitHub..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ 推送成功！"
    echo ""
    echo "📝 下一步：开启 GitHub Pages"
    echo "   1. 进入你的仓库页面"
    echo "   2. Settings → Pages"
    echo "   3. Source: Deploy from a branch"
    echo "   4. Branch: main, Folder: /(root)"
    echo "   5. 点击 Save"
    echo ""
    echo "🌐 等待 1-2 分钟后访问："
    echo "   https://你的用户名.github.io/你的仓库名/"
else
    echo ""
    echo "❌ 推送失败，请检查："
    echo "   - 仓库地址是否正确"
    echo "   - 是否有 GitHub 访问权限"
    echo "   - 是否需要配置 token 或 SSH"
fi
