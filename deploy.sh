#!/bin/bash
# ============================================
# Explore China 一键部署脚本 (CentOS 8)
# 使用方法: chmod +x deploy.sh && ./deploy.sh
# ============================================

set -e

echo "========================================="
echo "  Explore China 部署脚本"
echo "========================================="

# 1. 安装 Node.js 18.x
echo ""
echo "[1/5] 检查 Node.js..."
if ! command -v node &> /dev/null; then
    echo ">>> 安装 Node.js 18.x..."
    curl -fsSL https://rpm.nodesource.com/setup_18.x | bash -
    yum install -y nodejs
else
    echo ">>> Node.js 已安装: $(node -v)"
fi

# 2. 安装项目依赖
echo ""
echo "[2/5] 安装项目依赖..."
cd "$(dirname "$0")"
npm install --production

# 3. 构建前端（如果 dist 不存在）
echo ""
echo "[3/5] 检查前端构建..."
if [ ! -d "dist" ]; then
    echo ">>> 构建前端..."
    npm run build
else
    echo ">>> 前端已构建，跳过"
fi

# 4. 创建必要目录
echo ""
echo "[4/5] 创建数据目录..."
mkdir -p public/uploads/products
mkdir -p data

# 5. 配置 systemd 服务
echo ""
echo "[5/5] 配置系统服务..."
SERVICE_FILE=/etc/systemd/system/explore-china.service
APP_DIR=$(pwd)

cat > $SERVICE_FILE << EOF
[Unit]
Description=Explore China E-commerce Platform
After=network.target

[Service]
Type=simple
WorkingDirectory=${APP_DIR}
ExecStart=$(which node) server/index.cjs
Restart=always
RestartSec=5
Environment=NODE_ENV=production
Environment=PORT=3001

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable explore-china
systemctl restart explore-china

echo ""
echo "========================================="
echo "  部署完成！"
echo "========================================="
echo ""
echo "  访问地址: http://$(hostname -I | awk '{print $1}'):3001"
echo "  管理后台: http://$(hostname -I | awk '{print $1}'):3001/admin"
echo "  管理员账号: admin / admin123"
echo ""
echo "  常用命令:"
echo "    启动服务: systemctl start explore-china"
echo "    停止服务: systemctl stop explore-china"
echo "    重启服务: systemctl restart explore-china"
echo "    查看日志: journalctl -u explore-china -f"
echo "    查看状态: systemctl status explore-china"
echo ""
echo "  防火墙配置:"
echo "    firewall-cmd --permanent --add-port=3001/tcp"
echo "    firewall-cmd --reload"
echo ""
