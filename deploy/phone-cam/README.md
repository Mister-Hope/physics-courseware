# 手机实拍（PhoneCam）宿主机部署手册

面向 **宝塔面板 + 国内 200M 云服务器** 的宿主机方案。目标：

- 手机打开书签即推流（后置摄像头、无麦克风）；
- 课件里点一下按钮，`<iframe>` 零额外操作自动出画面；
- 课件源码 / 公开静态页里**没有真实密码**；
- 一个 `#k=` 同时作为 **Coturn TURN 密码** 和 **VDO.Ninja 房间密码**；
- 普通访客不带 `#k=` 时组件完全不渲染，拿到域名和 `teacher` 用户名也无法白嫖 TURN。

本方案**不使用 Docker**：VDO.Ninja 前端是静态文件，信令是官方源码里的一个 Node 进程，Coturn 是系统服务。Node 22+ 即可（宝塔已有 Node 26，满足要求）。

## 0. 最终架构

```text
手机浏览器 ──HTTPS/WSS──┐
                        ├─ 宝塔 Nginx（443，cam.mister-hope.com）
课件 iframe ──HTTPS/WSS─┘   ├─ /        → /opt/phone-cam/vdo.ninja 静态前端
                            └─ /ws      → 127.0.0.1:8443（systemd: vdoninja.js）
手机/电脑媒体 ──UDP──────→ Coturn（宿主机服务，3478 + 39900-40000）
```

- 宝塔 Nginx 直接托管静态前端并反代 `/ws`。
- `vdoninja.js` 只做 WebRTC 信令握手，不转发音视频。
- Coturn 走 UDP 中继，媒体不经过 Nginx。

## 1. 前置条件

1. DNS：`cam.mister-hope.com` A 记录指向服务器公网 IP。
2. 宝塔：新建站点 `cam.mister-hope.com`，申请 Let's Encrypt 证书并开启强制 HTTPS。
3. Node.js 22 或更新版本（Node 26 可用）。在服务器上确认：

   ```bash
   node -v
   command -v node
   ```

   如果 `node` 不在 PATH，先在宝塔「Node.js 版本管理器」里安装/切换到 26，再记下 `command -v node` 的绝对路径。

4. 云安全组 / 宝塔防火墙放行：

| 端口        | 协议      | 用途                                      |
| ----------- | --------- | ----------------------------------------- |
| 80          | TCP       | 证书申请 / HTTP 跳转                      |
| 443         | TCP       | 课件、VDO.Ninja 前端、WSS                 |
| 3478        | TCP + UDP | STUN / TURN 控制                          |
| 39900-40000 | UDP       | TURN 中继媒体（`no-tcp-relay`，只需 UDP） |

> **`8443` 只给本机 Nginx 反代用，绝对不要对公网放行**；`5349` 未启用。
> 下面第 4 步还会把 `vdoninja.js` 改成只监听 `127.0.0.1`，双保险。

## 2. 目录与代码

```bash
mkdir -p /opt/phone-cam
cd /opt/phone-cam

# VDO.Ninja 纯静态前端（默认分支 master）
git clone --depth 1 https://github.com/steveseguin/vdo.ninja.git

# 信令服务（vdoninja.js）
git clone --depth 1 https://github.com/steveseguin/websocket_server.git

# 信令依赖
cd /opt/phone-cam/websocket_server
npm ci --omit=dev
```

把本目录的 4 个文件放到 `/opt/phone-cam/`：

```text
/opt/phone-cam/
├── turnserver.conf          # Coturn 配置模板（复制到 /etc/turnserver.conf）
├── nginx-bt.conf            # 仅参考，内容粘贴到宝塔站点配置
├── phone-cam-signal.service # systemd 服务模板（复制到 /etc/systemd/system/）
├── push.html                # 手机推流短链跳转页（对应 /push）
├── vdo.ninja/               # 静态前端
└── websocket_server/        # 信令源码
```

## 3. 配置 Coturn

先安装 Coturn 并复制配置：

```bash
apt update
apt install -y coturn
cp /opt/phone-cam/turnserver.conf /etc/turnserver.conf
```

编辑 `/etc/turnserver.conf`，替换 3 个占位符：

| 占位符              | 填什么                                                            | 示例         |
| ------------------- | ----------------------------------------------------------------- | ------------ |
| `__PUBLIC_IP__`     | 云服务器公网 IP                                                   | `1.2.3.4`    |
| `__PRIVATE_IP__`    | 服务器内网 IP（`ip -4 addr show scope global` 看主网卡，如 ens5） | `172.17.0.2` |
| `__TURN_PASSWORD__` | 与课件 `#k=` 完全一致的密码                                       | `N7q...`     |

如果公网 IP **直接绑在网卡上、没有云 NAT**，把 `external-ip` 改成只写公网 IP：

```conf
external-ip=1.2.3.4
```

**怎么判断自己是哪一种？** 在服务器执行：

```bash
ip -4 addr show scope global
curl -4 ifconfig.me
```

- 如果网卡只有 `10.x` / `172.16-31.x` / `192.168.x` 这类内网地址，而 `curl` 返回的是另一个公网地址 → 属于**云 NAT**，保留 `external-ip=公网/内网`；
- 如果网卡地址和 `curl` 返回的是**同一个公网地址** → 属于**公网直绑**，改成 `external-ip=公网`。

轻量应用服务器一般属于前者；控制台里显示的公网 IP 不一定真的出现在操作系统网卡上。

`listening-ip` / `relay-ip` 一般填内网 IP；没有内网网卡时填公网 IP。

```bash
grep -n '__' /etc/turnserver.conf   # 应该没有输出
chown root:turnserver /etc/turnserver.conf
chmod 640 /etc/turnserver.conf      # 有密码，只让 root 和 turnserver 读
```

密码建议用 16 位以上大小写 + 数字，**不要包含** `;` `#` `&` `%` `?`，否则要额外 URL 编码，手机书签和 TURN 配置容易对不上。

启用 Coturn（Ubuntu/Debian 有些版本需要 `/etc/default/coturn` 开关）：

```bash
if [ -f /etc/default/coturn ]; then
  sed -i 's/^#\?TURNSERVER_ENABLED=.*/TURNSERVER_ENABLED=1/' /etc/default/coturn
fi
systemctl enable --now coturn
systemctl restart coturn
systemctl status coturn --no-pager
journalctl -u coturn -n 80 --no-pager
```

确认 3478 已监听：

```bash
ss -lntup | grep 3478
```

> 如果系统里没有 `turnserver` 用户，说明 apt 包版本不同；此时把 `chown` 那一行去掉，并把文件权限设为 `644`，先确认 Coturn 服务能正常读取。

## 4. 启动信令（systemd）

先给 `vdoninja.js` 加一行回环绑定，避免 8443 暴露到公网：

```bash
sed -i "s|server.listen(port, () =>|server.listen(port, '127.0.0.1', () =>|" \
  /opt/phone-cam/websocket_server/vdoninja.js
grep -n "server.listen" /opt/phone-cam/websocket_server/vdoninja.js
```

期望输出：

```text
server.listen(port, '127.0.0.1', () => { console.log(`Server started on port ${port}`) });
```

> 升级 `websocket_server` 后这行可能被 `git pull` 覆盖，需要重新执行。即使忘了，只要 8443 不放行公网，也不会暴露。

编辑 `/opt/phone-cam/phone-cam-signal.service`，把 `__NODE_BIN__` 换成上一步 `command -v node` 的结果：

```bash
NODE_BIN=$(command -v node)
sed -i "s|__NODE_BIN__|$NODE_BIN|" /opt/phone-cam/phone-cam-signal.service
grep -n 'ExecStart\|KEY_PATH\|CERT_PATH' /opt/phone-cam/phone-cam-signal.service
```

宝塔证书默认路径是：

```text
/www/server/panel/vhost/cert/cam.mister-hope.com/privkey.pem
/www/server/panel/vhost/cert/cam.mister-hope.com/fullchain.pem
```

如果站点证书路径不同，修改 service 里的 `KEY_PATH` / `CERT_PATH`。

**关于运行用户：** 模板默认让服务以 root 运行，因为宝塔证书目录中的 `privkey.pem` 通常只有 root 可读。若改成 `User=www`，先用下面命令确认可读，否则服务会启动失败：

```bash
sudo -u www test -r /www/server/panel/vhost/cert/cam.mister-hope.com/privkey.pem && echo OK
```

安装并启动：

```bash
cp /opt/phone-cam/phone-cam-signal.service /etc/systemd/system/
systemctl daemon-reload
systemctl enable --now phone-cam-signal
systemctl status phone-cam-signal --no-pager
journalctl -u phone-cam-signal -n 80 --no-pager
```

日志应出现：

```text
Server started on port 8443
```

检查本机 HTTPS（返回 404 也正常，关键是 TLS 已建立）：

```bash
curl -k -I https://127.0.0.1:8443/
ss -lntup | grep 8443
```

`ss` 应显示 `127.0.0.1:8443`，不要出现 `0.0.0.0:8443`。

## 5. 宝塔站点配置

**不要修改宝塔的站点根目录**，保留默认的 `/www/wwwroot/cam.mister-hope.com`。
静态文件仍放在 `/opt/phone-cam/vdo.ninja`，只在 `location /` 里用 `root`
指定静态目录即可；这不是改站点根目录，也不需要给静态文件再套一层反代。

1. 让 Nginx worker（宝塔默认是 `www` 用户）能读取 `/opt` 下的静态文件。
   只开放静态目录，**不要 chown 整个 `/opt/phone-cam`**，那里还有带密码的
   `turnserver.conf`：

```bash
chmod o+x /opt/phone-cam
chmod -R o+rX /opt/phone-cam/vdo.ninja
sudo -u www test -r /opt/phone-cam/vdo.ninja/index.html && echo "www 可读"
```

2. 把短链跳转页放到 `/opt/phone-cam/push.html`（仓库里的 `deploy/phone-cam/push.html`，
   用宝塔文件管理器上传即可），并确保 Nginx worker 可读：

```bash
chmod o+r /opt/phone-cam/push.html
```

3. 打开「设置 → 配置文件」，把默认的 `location /` 块替换成 `nginx-bt.conf`
   的三段（`/ws` 是反向代理；`/push` 是短链跳转页；`/` 是 Nginx 直接托管静态文件）：

```nginx
location = /ws {
    proxy_pass https://127.0.0.1:8443;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_read_timeout 3600s;
    proxy_send_timeout 3600s;
    proxy_ssl_server_name on;
    proxy_ssl_name cam.mister-hope.com;
    proxy_ssl_verify off;
}

location = /push {
    rewrite ^ /push.html last;
}

location / {
    root /opt/phone-cam/vdo.ninja;
    index index.html;
    try_files $uri $uri/ /index.html;
}
```

4. 保存后重载 Nginx：

```bash
nginx -t && nginx -s reload
```

> 宝塔默认已有 `location /`，用上面的版本**替换**；`location = /ws`、`location = /push` 放在它前面
> （或依赖精确匹配优先级）。`/ws` 也可以通过宝塔的「反向代理」界面建立，目标填
> `https://127.0.0.1:8443` 并开启 WebSocket，效果与上面的配置相同。
> `/` 不要用宝塔的「反向代理」——反代需要一个 HTTP 上游，而 `/opt` 里的静态文件
> 不是服务；同一个 Nginx 直接 `root` 托管是最简单的做法。如果一定要走反代，
> 就得额外起一个静态 HTTP 服务，这里不采用。
> `proxy_ssl_verify off` 只因为后端在本机回环、且用的是同一张域名证书；不要把这个配置套到公网后端。

## 6. 手机端书签

手机浏览器（iOS Safari / Android Chrome）保存为书签，打开即进入推流页。

### 6.1 短链（推荐）

把 `push.html` 放到 `/opt/phone-cam/push.html` 并加上 `location = /push` 后，
书签可以只保存这一行：

```text
https://cam.mister-hope.com/push#k=<PASSWORD>
```

打开 `/push` 时浏览器只把路径发给服务器，`#k=` 不进入 Nginx 日志；
页面里的脚本读取 fragment 后，在本地拼出完整推流地址并 `location.replace`：

- 密码**不写进 Nginx 配置**，知道 `/push` 的人不带 `#k=` 也拿不到密码；
- 短链和完整链接一样，都是“知道链接的人就能推流”，书签不要外传；
- 如果 `/push` 没部署，或者不想改 Nginx，直接用下面的完整链接。

### 6.2 完整链接

```text
https://cam.mister-hope.com/?push=courseware_cam&webcam&autostart&ad=0&facing=environment&maxframerate=30&contenthint=detail&wss=wss%3A%2F%2Fcam.mister-hope.com%2Fws&stun=stun%3Acam.mister-hope.com%3A3478#turn=teacher%3B<PASSWORD>%3Bturn%3Acam.mister-hope.com%3A3478&p=<PASSWORD>
```

把 `<PASSWORD>` 替换成真实密码（两处）。说明：

- `&ad=0`：不采集麦克风，避免现场啸叫；
- `&facing=environment`：默认后置摄像头；
- `&webcam&autostart`：跳过设备选择、打开页面即请求推流；
- `&contenthint=detail`：告诉浏览器这是“细节优先”的摄像头画面。**不要删**——强制 TURN 中转时 Chrome 会因为带宽估算把画面降到 640×360，这个参数让它优先保持分辨率；
- `turn` 和 `p` 放在 `#` 后：不会进入 Nginx 访问日志；
- iOS Safari 首次仍可能要求点一次「允许」；这是浏览器权限策略，无法用代码绕过。

## 7. 课件端使用

### 7.1 所有课件已经接好了 addon

128 套课件的 headmatter 里已经是：

```yaml
addons:
  - ../workspace/shared
```

`PhoneCam` 由共享 addon 自动全局注册，**不需要逐课改 package、装依赖或 import**。只在需要摄像头的课件页写一行：

```md
# 手机实拍

<PhoneCam />
```

可选 props：

| prop        | 默认                                    | 说明                                     |
| ----------- | --------------------------------------- | ---------------------------------------- |
| `stream-id` | `courseware_cam`                        | 与手机书签 `&push=` 一致；多机位时改这里 |
| `host`      | `https://cam.mister-hope.com`           | 自托管 VDO.Ninja 首页                    |
| `wss`       | 由 `host` 推导为 `wss://<host>/ws`      | 信令地址                                 |
| `stun`      | 由 `host` 推导为 `stun:<hostname>:3478` | STUN 地址                                |
| `turn-user` | `teacher`                               | Coturn 用户名                            |
| `turn-host` | 由 `host` 推导                          | Coturn 主机名（一般不用改）              |

### 7.2 带密码打开

当前线上课件是 history 路由（地址形如 `https://.../xxx/`，**不带 `#/`**），
所以直接在这个完整地址末尾追加 fragment 即可：

```text
https://你的课件地址/#k=<PASSWORD>
```

例如带 `?teacher=张老师` 的地址：

```text
https://你的课件地址/?teacher=张老师#k=<PASSWORD>
```

- 密码放在 `#` 后面：fragment 不会发给服务器，Nginx 访问日志里不会出现密码；
- 不要用 `?k=<PASSWORD>`：query 会进服务器日志，不推荐；
- 页面原有的 `?teacher=...` 等 query 会保留，密码单独加 `#k=` 即可；
- `#/20?clicks=1&k=<PASSWORD>` 那种写法只适用于 `routerMode: hash` 的课件，当前 history 模式不需要。

addon 在首屏挂载前读取密码、用 `history.replaceState(history.state, ...)` 擦掉地址栏，并通过 `provide/inject` 下发给组件；同时写入 `sessionStorage`（仅当前标签页，关标签页即销毁），所以讲课中途 F5 不会丢。

> 密码在服务器上只存在 `/etc/turnserver.conf`；不要写进 `slides.md`、`README`、Git、公开静态文件或课件构建产物。

## 8. 验收

### 8.1 基本连通

```bash
curl -I https://cam.mister-hope.com/          # 站点 HTTPS
curl -k -I https://127.0.0.1:8443/            # 信令本机 HTTPS 是否活着
systemctl status phone-cam-signal --no-pager
systemctl status coturn --no-pager
```

`/ws` 不能用普通 curl 完整验证，返回 400/426 之类是正常的；用下面的浏览器测试。

### 8.2 HOST / SRFLX / RELAY

1. 手机打开书签，允许摄像头；
2. 电脑课件带 `#k=` 打开，点「打开手机画面」；
3. 在 iframe 画面上 **Ctrl + 鼠标左键**点击（Mac 用 `Control + 左键`），VDO.Ninja 会显示连接统计；
4. 看 `candidate` / `ICE` 类型：
   - `host`：局域网直连；
   - `srflx`：公网 STUN 打洞；
   - `relay`：走 Coturn 中转。

正常情况下应优先 host/srflx，打洞失败才 relay。**不要**在组件 URL 里加 `&relay`。

### 8.3 强制验证 TURN

临时把课件 iframe 的 URL 加上 `&relay`（或直接用 VDO.Ninja 播放页 URL 加 `&relay`），确认画面仍能出；验证完去掉。

若加了 `&relay` 后：

- 完全黑屏 / ICE failed：检查 3478 TCP+UDP、39900-40000 UDP、`external-ip`；
- 日志出现 401 / auth failed：检查 `/etc/turnserver.conf` 的 `user=teacher:密码` 与 URL 里的 `turn=teacher;密码;...` 是否一致。

### 8.4 防白嫖

- 不带 `#k=` 打开课件：组件应完全不存在（`section.phone-cam` 不渲染），普通访客看不到按钮；
- 只拿到 `cam.mister-hope.com` + `teacher` 用户名、但没有密码：Coturn 无法完成长期凭证认证，不能中继；
- 手机书签 / 课件 URL 里的密码都在 fragment 或本地书签中，不在公开页面源码里。

需要分清 `#p=` 和 TURN 密码各自管什么：

- **`#p=` 是媒体加密密钥**，不是推流页的准入密码。用随机密码打开推流页时，本地预览仍会成功，但这只是用错误密钥推了一条流：
  - 用**正确密码**的观看端看不到这条流；
  - Coturn 收到的是错误 TURN 凭证，无法分配中继；
- **Coturn 的 `lt-cred-mech` 才是服务器带宽的闸门**。可以这样验证：
  1. 观看 URL 的 `p=` 保留正确密码；
  2. 只把 `turn=teacher;...` 里的密码改成错值；
  3. URL 加 `&relay` 后打开。
     如果此时没有画面，而换回正确 TURN 密码后能出画面，就说明中继鉴权在生效；
- 公开的静态前端、`/ws` 信令和 STUN 仍然可以被任何人使用：它们只负责信令和打洞，不转发媒体。本方案接受“帮人打洞”，但不接受“没密码的人用我们的 39900-40000 转发音视频”。

## 9. 维护

- **证书续期**：宝塔续期后 `systemctl restart phone-cam-signal`（`vdoninja.js` 只在启动时读证书）。
- **改密码**：同时改 `/etc/turnserver.conf` 的 `user=teacher:新密码`、手机书签、讲师课件 URL；然后
  ```bash
  systemctl restart coturn
  ```
- **升级前端**：`cd /opt/phone-cam/vdo.ninja && git pull`（静态文件，无需重启）。
- **升级信令**：
  ```bash
  cd /opt/phone-cam/websocket_server
  git pull
  npm ci --omit=dev
  # 重新执行第 4 步的回环绑定 sed，然后：
  systemctl restart phone-cam-signal
  ```
- **看日志**：
  ```bash
  journalctl -u phone-cam-signal -f
  journalctl -u coturn -f
  ```

## 10. 常见问题

| 现象                        | 排查                                                                            |
| --------------------------- | ------------------------------------------------------------------------------- |
| `phone-cam-signal` 起不来   | 证书路径不对 / Node 绝对路径不对；`journalctl -u phone-cam-signal -n 100`       |
| `EADDRINUSE`                | 8443 被别的进程占用；`ss -lntup                                                 | grep 8443` |
| 页面能开，点按钮 iframe 502 | `/ws` 反代没生效；`curl -k https://127.0.0.1:8443/`；检查 `nginx -t`            |
| 画面一直转圈                | 信令连上了但媒体不通；先看 Ctrl+左键统计，再查 3478 / relay 端口                |
| 只有 relay 能通             | 正常兜底；若长期如此，检查 STUN 3478 UDP 和云 NAT                               |
| 手机不自动出图              | HTTPS 必须；iOS 首次要允许摄像头；低电量模式可能阻止自动播放                    |
| 地址栏 `#k` 还在            | 强刷 / 重新构建课件；确认使用的是最新 `workspace/shared`；不要复用旧 dev server |
| 证书续期后信令 TLS 报错     | `systemctl restart phone-cam-signal`                                            |

## 11. 为什么不用 Docker

VDO.Ninja 官方没有提供可直接 `docker pull` 的 signaling 镜像；官方 `websocket_server` README 的推荐路径就是本机 Node + systemd 示例。Docker 在这个场景只是包了一层 Node 22 环境，并不会减少配置项。宿主机方案少一层构建和镜像维护，适合这台只跑一路手机流的服务器。
