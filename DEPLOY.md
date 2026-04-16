# Explore China 部署指南

## 一、项目说明

| 项目 | 说明 |
|------|------|
| 项目名称 | Explore China 电商平台 |
| 技术栈 | React 19 + Vite + Express 4 + SQLite |
| 运行端口 | 3001（前台+后台+API 统一端口） |
| 管理后台 | http://你的IP:3001/admin |
| 管理员账号 | admin / admin123 |

---

## 方式一：Render.com 免费部署（推荐，有公网地址）

### 1. 推送代码到 GitHub

```bash
# 在项目目录下
git init
git add -A
git commit -m "v2.0.0"
git remote add origin https://github.com/你的用户名/explore-china.git
git push -u origin main
```

### 2. 在 Render.com 创建服务

1. 打开 https://dashboard.render.com ，用 GitHub 账号登录
2. 点击 **New** → **Web Service**
3. 选择你的 `explore-china` 仓库
4. Render 会自动识别 `render.yaml` 配置，确认以下设置：
   - **Runtime**: Node.js
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `node server/index.cjs`
   - **Plan**: Free
5. 点击 **Create Web Service**

### 3. 等待部署完成

- 首次部署约需 2-3 分钟
- 部署成功后，Render 会分配一个公网地址，如：`https://explore-china-xxxx.onrender.com`
- 访问该地址即可看到前台商城
- 访问 `https://explore-china-xxxx.onrender.com/admin` 进入管理后台

### 4. 自动部署（可选）

每次推送到 `main` 分支，Render 会自动重新部署：

1. 在 Render Dashboard 中进入你的服务
2. 点击 **Settings** → 找到 **Deploy Hook** URL
3. 在 GitHub 仓库中设置：**Settings** → **Secrets and variables** → **Actions** → 添加：
   - Name: `RENDER_DEPLOY_HOOK`
   - Value: 你的 Deploy Hook URL
4. 之后每次 `git push` 都会自动触发部署

### ⚠️ Render 免费版限制

- 服务 15 分钟无请求会自动休眠，下次访问需等待约 30 秒冷启动
- 数据存储在临时磁盘，**服务重新部署后数据会丢失**（建议同时部署到自己的服务器做正式环境）

---

## 方式二：CentOS 8 服务器部署

```bash
# 1. 上传项目包到服务器
scp explore-china.tar.gz root@你的服务器IP:/opt/

# 2. 登录服务器
ssh root@你的服务器IP

# 3. 解压项目
cd /opt
tar -xzf explore-china.tar.gz
cd explore-china

# 4. 执行一键部署脚本
chmod +x deploy.sh
./deploy.sh
```

部署完成后访问：`http://你的服务器IP:3001`

---

## 三、手动部署步骤

### 3.1 安装 Node.js

```bash
# 安装 Node.js 18.x
curl -fsSL https://rpm.nodesource.com/setup_18.x | bash -
yum install -y nodejs

# 验证安装
node -v    # v18.x.x
npm -v     # 9.x.x
```

### 3.2 上传并解压项目

```bash
# 创建项目目录
mkdir -p /opt/explore-china
cd /opt/explore-china

# 上传项目包后解压
tar -xzf explore-china.tar.gz
```

### 3.3 安装依赖

```bash
cd /opt/explore-china
npm install --production
```

### 3.4 创建必要目录

```bash
mkdir -p public/uploads/products
mkdir -p data
```

> `public/uploads/products/` 用于存储上传的产品图片
> `data/` 目录下会自动创建 SQLite 数据库文件

### 3.5 启动服务

#### 方式一：直接启动（测试用）

```bash
cd /opt/explore-china
node server/index.cjs
```

#### 方式二：systemd 服务（推荐，生产环境）

```bash
# 创建服务文件
cat > /etc/systemd/system/explore-china.service << 'EOF'
[Unit]
Description=Explore China E-commerce Platform
After=network.target

[Service]
Type=simple
WorkingDirectory=/opt/explore-china
ExecStart=/usr/bin/node server/index.cjs
Restart=always
RestartSec=5
Environment=NODE_ENV=production
Environment=PORT=3001

[Install]
WantedBy=multi-user.target
EOF

# 启用并启动服务
systemctl daemon-reload
systemctl enable explore-china
systemctl start explore-china

# 查看状态
systemctl status explore-china
```

---

## 四、防火墙配置

```bash
# 开放 3001 端口
firewall-cmd --permanent --add-port=3001/tcp
firewall-cmd --reload

# 验证
firewall-cmd --list-ports
```

如果使用云服务器（阿里云/腾讯云等），还需在安全组中放行 3001 端口。

---

## 五、Nginx 反向代理（可选，推荐）

如果需要域名访问和 HTTPS，建议配置 Nginx 反向代理。

### 5.1 安装 Nginx

```bash
yum install -y nginx
systemctl enable nginx
systemctl start nginx
```

### 5.2 配置反向代理

```bash
cat > /etc/nginx/conf.d/explore-china.conf << 'EOF'
server {
    listen 80;
    server_name your-domain.com;  # 替换为你的域名

    client_max_body_size 50M;

    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # 上传文件大小限制
    location /api/products/upload {
        proxy_pass http://127.0.0.1:3001;
        client_max_body_size 50M;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
EOF

# 测试配置并重启
nginx -t
systemctl restart nginx
```

### 5.3 配置 HTTPS（可选）

```bash
# 安装 certbot
yum install -y certbot python3-certbot-nginx

# 申请免费 SSL 证书
certbot --nginx -d your-domain.com

# 自动续期
echo "0 3 * * * certbot renew --quiet" | crontab -
```

---

## 六、常用管理命令

### 服务管理

```bash
# 启动
systemctl start explore-china

# 停止
systemctl stop explore-china

# 重启
systemctl restart explore-china

# 查看状态
systemctl status explore-china

# 查看实时日志
journalctl -u explore-china -f
```

### 数据备份

```bash
# 备份数据库（SQLite 文件）
cp /opt/explore-china/data/explore-china.db /opt/backup/explore-china-$(date +%Y%m%d).db

# 备份上传的图片
tar -czf /opt/backup/uploads-$(date +%Y%m%d).tar.gz /opt/explore-china/public/uploads/
```

### 数据恢复

```bash
# 恢复数据库
systemctl stop explore-china
cp /opt/backup/explore-china-20260416.db /opt/explore-china/data/explore-china.db
systemctl start explore-china
```

---

## 七、项目目录结构

```
explore-china/
├── server/                  # 后端代码
│   ├── index.cjs           # 服务入口
│   ├── db.cjs              # 数据库配置
│   ├── admin/
│   │   └── index.html      # 管理后台页面
│   └── routes/
│       ├── messages.cjs    # 留言 & 统计 API
│       ├── users.cjs       # 用户 API
│       ├── products.cjs    # 产品 API
│       ├── cart.cjs        # 购物车 API
│       ├── orders.cjs      # 订单 API
│       └── plugins.cjs     # 插件 API
├── dist/                    # 前端构建产物（已打包）
│   └── index.html
├── public/                  # 静态资源
│   ├── images/             # 商品图片等
│   └── uploads/            # 用户上传文件
│       └── products/       # 产品图片上传目录
├── data/                    # 数据目录（自动创建）
│   └── explore-china.db    # SQLite 数据库
├── package.json             # 项目配置
├── vite.config.js           # Vite 配置
├── deploy.sh                # 一键部署脚本
└── DEPLOY.md                # 本文档
```

---

## 八、常见问题

### Q: 启动报错 "Error: Cannot find module"
```bash
cd /opt/explore-china && npm install
```

### Q: 端口被占用
```bash
# 查看占用端口的进程
lsof -i:3001
# 或修改端口
export PORT=8080
node server/index.cjs
```

### Q: 图片上传失败
```bash
# 确保上传目录存在且有写权限
mkdir -p /opt/explore-china/public/uploads/products
chmod 755 /opt/explore-china/public/uploads/products
```

### Q: 数据库损坏
```bash
# 停止服务后删除数据库，重启会自动重建
systemctl stop explore-china
rm /opt/explore-china/data/explore-china.db
systemctl start explore-china
```

### Q: 如何修改管理员密码
编辑 `/opt/explore-china/server/db.cjs`，找到 admin 表的默认密码，修改后重启服务。

---

## 九、性能优化建议

1. **启用 Nginx gzip 压缩**：在 nginx.conf 中添加 `gzip on;`
2. **配置 CDN**：将 `public/images/` 下的静态图片放到 CDN
3. **定期备份数据库**：设置 crontab 定时备份
4. **日志轮转**：配置 journalctl 日志轮转避免磁盘占满
