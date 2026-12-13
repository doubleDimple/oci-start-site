/* OCI-Start Guides Data — Part 2 (Articles 06–10, original author-voice bilingual content) */
window.OCI_GUIDES = window.OCI_GUIDES || [];

window.OCI_GUIDES.push(
  {
    id: "domain-security-alerts",
    num: "06",
    stage: "security",
    image: "../assets/guides/domain-security-alerts.webp",
    readMin: 4,
    zh: {
      title: "身份域安全通知怎么配？账号一有风吹草动第一时间收提醒",
      shortTitle: "身份域安全通知设置",
      summary: "花三分钟把 Identity Domain 的关键事件通知和审计日志打通，有人改密码、加用户或改 MFA 时立刻能收到邮件。",
      note: "平时我们不可能天天去刷 OCI 控制台的审计日志。最省心的防护是把系统自带的身份域通知打开——万一出现异常改密、新增用户或重置 MFA，你的安全邮箱几秒钟就能响。",
      tags: ["域通知", "审计日志", "异常告警"],
      sections: [
        {
          id: "where-to-enable",
          heading: "入口藏在哪里？跟着路径直接点进去",
          consolePath: ["身份与安全", "域", "Default", "设置", "通知"],
          paragraphs: [
            "Identity Domain 的通知设置藏在默认域的「设置」菜单下面，很多人找半天都在根账号设置里打转，按上面路径点进去就看到了："
          ],
          steps: [
            "左上角菜单 → 身份与安全（Identity & Security）→ 域（Domains）→ 点进 Default 域。",
            "在左侧栏最下方找到「设置（Settings）」→ 点击「通知（Notifications）」。",
            "先在「设置（Settings）」标签确认发件人邮箱和通知开关已启用，并核对你的管理员主邮箱/备用恢复邮箱都能正常收信。"
          ]
        },
        {
          id: "key-events",
          heading: "哪些通知事件一定要勾上？",
          paragraphs: [
            "通知列表里事件很多，不需要全勾免得变成垃圾邮件，重点盯着和“账号控制权”直接相关的几类就够了："
          ],
          list: [
            "密码重置与修改通知：防止有人偷偷触发改密。",
            "新增用户与管理员组变更：第一时间发现未知用户被加进 Administrators。",
            "MFA 因子增删或绕过码生成：验证手段被改往往是账号被接管的前兆。",
            "账户锁定通知：发现有人在撞库或反复尝试登录你的控制台。"
          ]
        },
        {
          id: "audit-and-panel",
          heading: "配合审计日志与 Cloud Guard 做事后复盘",
          paragraphs: [
            "收到邮件告警后，直接去 身份与安全 → 审计（Audit）按时间筛选过去 24 小时的事件，就能看到具体是谁、从哪个 IP、调了什么接口。"
          ],
          callout: {
            type: "tip",
            title: "在 OCI-Start 里集中看告警和审计",
            text: "如果你管着好几个租户，在 OCI-Start 的「安全与事件」里可以直接查看 Cloud Guard 风险与 ONS / Events 规则，在「租户审计日志」里按租户翻查操作记录，还能把异常登录提醒直接推到 Telegram / Bark / 钉钉 / 飞书。"
          }
        }
      ]
    },
    en: {
      title: "Setting Up Identity Domain Security Alerts (Know Instantly When Anything Changes)",
      shortTitle: "Domain Security Notifications",
      summary: "Spend three minutes wiring up Identity Domain notifications so password changes, new admins, or MFA edits hit your inbox immediately.",
      note: "Nobody checks OCI audit logs every morning. Turning on built-in Identity Domain notifications takes three minutes and gives you an instant heads-up the moment someone touches a password, MFA factor, or admin user.",
      tags: ["Domain Alerts", "Audit Logs", "Security"],
      sections: [
        {
          id: "where-to-enable",
          heading: "Where the Setting Lives in the Console",
          consolePath: ["Identity & Security", "Domains", "Default", "Settings", "Notifications"],
          paragraphs: [
            "This screen is tucked inside the Default Identity Domain rather than top-level tenancy settings:"
          ],
          steps: [
            "Open Navigation Menu → Identity & Security → Domains → Default.",
            "Scroll to Settings in the left sidebar → Notifications.",
            "Check that notifications are enabled and verify that your admin primary/recovery inbox receives test messages cleanly."
          ]
        },
        {
          id: "key-events",
          heading: "The Events Worth Enabling",
          paragraphs: [
            "Skip the noisy notifications and focus on events tied to account takeover:"
          ],
          list: [
            "Password resets and changes.",
            "New user creation and Administrators group membership edits.",
            "MFA factor enrollment/removal and bypass code generation.",
            "Account lockout alerts indicating repeated sign-in attempts."
          ]
        },
        {
          id: "audit-and-panel",
          heading: "Tracing What Happened With Audit Logs",
          paragraphs: [
            "Whenever an unexpected alert arrives, head to Identity & Security → Audit and filter the last 24 hours to see the exact caller, source IP, and API action."
          ],
          callout: {
            type: "tip",
            title: "Centralized security visibility in OCI-Start",
            text: "OCI-Start pulls tenant Audit Logs, Cloud Guard problems, and ONS/Events rules into one workspace—and forwards panel login protection alerts straight to Telegram, Bark, DingTalk, or Feishu."
          }
        }
      ]
    }
  },
  {
    id: "instance-init-checklist",
    num: "07",
    stage: "ops",
    image: "../assets/guides/instance-init-checklist.webp",
    readMin: 6,
    zh: {
      title: "实例刚开出来先做什么？这份初始化避坑清单直接照着走",
      shortTitle: "开机规划与初始化清单",
      summary: "从开机前的规格/硬盘规划，到连上 SSH 后的校时、系统更新、SSH 加固和月流量防超额，一次把基础打牢。",
      note: "好不容易抢到一台 ARM，千万别连上去就开始狂装业务。花 5 分钟把下面几步初始化做完，后面机器稳如老狗，也不会因为系统时间不准、SSH 被爆破或流量跑飞翻车。",
      tags: ["初始化", "SSH 安全", "系统校时"],
      sections: [
        {
          id: "before-create",
          heading: "开机页面上最容易漏看的 3 个选项",
          paragraphs: [
            "在控制台点「计算 → 实例 → 创建实例」时，别一路默认点到底，重点核对这三项："
          ],
          list: [
            "系统镜像：推荐 Debian 12 或 Ubuntu 22.04 / 24.04 Minimal，内存占用低、社区脚本兼容性最好；注意 ARM（A1.Flex）必须选标注 `aarch64` 的镜像。",
            "SSH 密钥：务必下载控制台生成的 `.key` 私钥，或者直接粘贴你自己的 `~/.ssh/id_ed25519.pub` 公钥——OCI 默认镜像不允许直接用密码登录。",
            "引导卷大小：按第 01 篇的 200GB 总额度提前规划好（比如每台留 50GB），别把第一台直接拉满。"
          ]
        },
        {
          id: "first-ssh",
          heading: "连上 SSH 后优先执行的 4 件基础事",
          paragraphs: [
            "Ubuntu 镜像默认用户名是 `ubuntu`，Debian / Oracle Linux 常见是 `opc` 或 `debian`。登录进去后按顺序走一遍："
          ],
          steps: [
            "校准系统时间与时区：系统时间漂移会导致证书校验和 OCI API 签名直接报错 401，先确认 NTP 开启。",
            "更新系统安全补丁，并顺手安装常用基础工具（`curl`、`htop`、`vim`）。",
            "如果你打算用自己的高强度 SSH 密钥并顺手把 22 端口换成冷门端口，先测试新端口能连上再关闭旧会话，千万别直接断网把自己关在外面。",
            "AMD 1GB 内存机器强烈建议加一个 1~2GB 的 Swap 交换文件，不然跑个 `apt upgrade` 或编译任务很容易 OOM 卡死。"
          ],
          code: {
            label: "初始化基础检查与校时命令（Debian / Ubuntu）",
            content: `# 1. 检查并开启 NTP 自动校时
sudo timedatectl set-ntp true
timedatectl status

# 2. 更新软件源与安全补丁
sudo apt update && sudo apt upgrade -y

# 3. 1GB 内存小机可选：创建 2GB Swap 防止 OOM
sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile
sudo mkswap /swapfile && sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab`
          }
        },
        {
          id: "bandwidth-and-idle",
          heading: "顺手做好流量监控与合理使用",
          paragraphs: [
            "OCI 免费账号每月提供 10TB 出站流量，日常建站、自托管面板、备份完全绰绰有余。但也别忘了开启流量盯防，防止服务被刷流量导致意外账单（尤其是 PAYG 账号）。"
          ],
          callout: {
            type: "tip",
            title: "用 OCI-Start 一键管齐开机、终端和流量保护",
            text: "在 OCI-Start 里可以直接配好 ARM/AMD 开机任务和费用估算；开机后自带 Web SSH / SFTP，还能给每个实例设置月度流量预警阈值，超线自动关机，也支持一键开启 Cloud Agent 监控。"
          }
        }
      ]
    },
    en: {
      title: "First 5 Minutes After Launching an OCI Instance: A Practical Setup Checklist",
      shortTitle: "Instance Init Checklist",
      summary: "Key options not to miss on the Create Instance screen, plus NTP clock sync, swap for 1GB AMD VMs, SSH hygiene, and traffic guardrails.",
      note: "Once your ARM or AMD instance finally provisions, spend five minutes locking down the basics before deploying workloads. Fixing NTP drift, adding swap on 1GB micro VMs, and setting traffic alerts early saves hours of debugging later.",
      tags: ["Setup", "SSH Hygiene", "NTP Sync"],
      sections: [
        {
          id: "before-create",
          heading: "Three Settings to Double-Check Before Clicking Create",
          paragraphs: [
            "Under Compute → Instances → Create instance, slow down on these three fields:"
          ],
          list: [
            "Image & architecture: Debian 12 or Ubuntu 22.04/24.04 Minimal are lean and predictable. For ARM (A1.Flex), make sure you select an `aarch64` image.",
            "SSH keys: Paste your own `~/.ssh/id_ed25519.pub` public key or download the generated private key—OCI images disable password SSH by default.",
            "Boot volume size: Keep your 200GB free-tier pool in mind (e.g., 50GB per VM) instead of giving one VM the whole quota."
          ]
        },
        {
          id: "first-ssh",
          heading: "Four Quick Tasks on Your First SSH Login",
          paragraphs: [
            "Sign in as `ubuntu` (Ubuntu) or `opc`/`debian` (Oracle Linux / Debian), then run through these steps:"
          ],
          steps: [
            "Verify NTP time sync immediately—clock drift breaks TLS checks and OCI API signatures (401 errors).",
            "Apply OS security updates.",
            "Keep SSH key-only authentication enabled (if you change the SSH port, test a second session before closing the first).",
            "On 1GB RAM AMD micro VMs, add a 2GB swap file so package upgrades or containers don't OOM-freeze the host."
          ],
          code: {
            label: "Baseline checks & swap setup (Debian / Ubuntu)",
            content: `# 1. Enable and verify NTP clock sync
sudo timedatectl set-ntp true
timedatectl status

# 2. Update packages
sudo apt update && sudo apt upgrade -y

# 3. Optional for 1GB AMD VMs: add 2GB swap
sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile
sudo mkswap /swapfile && sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab`
          }
        },
        {
          id: "bandwidth-and-idle",
          heading: "Guard Your Monthly Egress Allowance",
          paragraphs: [
            "OCI includes 10 TB/month of outbound data transfer per tenancy—plenty for personal services—but runaway traffic on a PAYG account can still generate charges if left unwatched."
          ],
          callout: {
            type: "tip",
            title: "All-in-one instance ops in OCI-Start",
            text: "Use OCI-Start for ARM/AMD boot tasks, built-in Web SSH/SFTP, one-click Cloud Agent monitoring toggles, and monthly traffic alerts with automatic shutdown."
          }
        }
      ]
    }
  },
  {
    id: "vcn-firewall-ports",
    num: "08",
    stage: "ops",
    image: "../assets/guides/vcn-firewall-ports.webp",
    readMin: 5,
    zh: {
      title: "服务跑起来却连不上？一文搞懂 OCI 安全列表与系统双层防火墙",
      shortTitle: "VCN 安全列表与端口放行",
      summary: "为什么在网页配了安全规则还是访问不了 80 / 443？因为 OCI 机器外面有一层 VCN 安全列表，系统里还默认拦了一层 iptables。",
      note: "这是新手问得最多的问题，没有之一：“我 Nginx / 面板明明跑起来了，端口也监听了，为什么公网死活打不开？” 记住一句话：OCI 放行端口一定要**云端 + 机内**两层同时看。",
      tags: ["VCN 安全列表", "iptables", "端口放行"],
      sections: [
        {
          id: "two-layers",
          heading: "先看懂这两层拦截分别在哪",
          paragraphs: [
            "一个公网请求想打到你实例里的服务，必须连续过两道门，任何一道没开都会直接超时或被拒："
          ],
          list: [
            "第一道门（云端）：VCN 子网绑定的「安全列表（Security List）」或实例网卡绑定的「网络安全组（NSG）」。默认新建的 VCN 只放行了 TCP 22 端口和 ICMP，其他端口全拦。",
            "第二道门（系统内部）：OCI 官方 Ubuntu / Debian / Oracle Linux 镜像里，默认预置了一套很严的 `iptables`（或 `firewalld`）规则，即便你云端全放行了，系统里面依然可能只放了 22 端口。"
          ]
        },
        {
          id: "cloud-security-list",
          heading: "第一步：在 OCI 控制台的 VCN 安全列表里放行目标端口",
          consolePath: ["计算", "实例", "子网", "默认安全列表", "添加入站规则"],
          paragraphs: [
            "最顺手的入口是从你的实例详情页直接点过去，不用去网络菜单里大海捞针："
          ],
          steps: [
            "打开「计算 → 实例」点进目标实例 → 点「子网（Subnet）」链接进入子网详情。",
            "点进绑定的「安全列表（Default Security List）」→ 点击「添加入站规则（Add Ingress Rules）」。",
            "源 CIDR 填 `0.0.0.0/0`（或填你自己的固定公网 IP/32 更安全），IP 协议选 TCP 或 UDP，目标端口范围按需填写（例如 `80,443` 或单个自定义冷门端口如 `18423`），保存即可秒级生效。"
          ],
          callout: {
            type: "warn",
            title: "安全建议：按需放行，别动不动把所有端口全开给 0.0.0.0/0",
            text: "业务用哪几个端口就只放哪几个（比如 Web 只放 80/443，管理面板放冷门端口或配合反向代理），数据库端口（3306/5432/6379）千万不要暴露到公网。"
          }
        },
        {
          id: "os-firewall",
          heading: "第二步：处理实例内部的 iptables / firewalld 规则",
          paragraphs: [
            "放行完云端安全列表还连不上，八成是被系统内置的 `REJECT` 规则拦了。推荐**按端口精确放行**，或者用 `ufw` / `firewalld` 接管规则："
          ],
          code: {
            label: "精确放行端口示例（以 Ubuntu/Debian 放行 80、443 为例）",
            content: `# 查看当前 INPUT 链规则与行号（注意是否有一条靠前的 REJECT 规则）
sudo iptables -L INPUT -n --line-numbers

# 在 REJECT 之前插入精确放行规则（把 80,443 换成你的实际端口）
sudo iptables -I INPUT 6 -m state --state NEW -p tcp -m multiport --dports 80,443 -j ACCEPT

# 持久化保存规则，防止重启后失效
sudo netfilter-persistent save

# Oracle Linux / RHEL 系使用 firewalld：
# sudo firewall-cmd --permanent --add-port=80/tcp --add-port=443/tcp
# sudo firewall-cmd --reload`
          },
          callout: {
            type: "tip",
            title: "在 OCI-Start 里直接改安全列表规则",
            text: "不用每次都层层点进 VCN 子网——在 OCI-Start 的「虚拟云网络」页面可以直接可视化查看和增删各租户的 VCN 安全列表入站/出站规则，顺带还能用「网络路径分析」排查到底卡在哪一跳。"
          }
        }
      ]
    },
    en: {
      title: "Service Running But Unreachable? Mastering OCI's Two-Layer Firewall",
      shortTitle: "VCN Security Lists & Ports",
      summary: "Opened port 80/443 in the OCI console and still getting timeouts? Here is how VCN Security Lists and the guest OS iptables rules interact.",
      note: "This is easily the #1 question from new OCI users: 'My web server is listening, why does every external request time out?' The answer is almost always OCI's two-layer firewall: you have to check both the cloud VCN and the OS inside the VM.",
      tags: ["Security Lists", "iptables", "Firewall"],
      sections: [
        {
          id: "two-layers",
          heading: "Two Gates Every Packet Must Pass",
          paragraphs: [
            "Traffic to your VM has to clear two separate firewalls—if either blocks it, connections hang or fail:"
          ],
          list: [
            "Layer 1 (Cloud): The VCN Subnet's Security List (or Network Security Group). By default, OCI only opens TCP 22 and ICMP.",
            "Layer 2 (Inside the OS): Official OCI Ubuntu, Debian, and Oracle Linux images ship with strict default `iptables` (or `firewalld`) rules that still reject non-SSH ports even after you open the VCN."
          ]
        },
        {
          id: "cloud-security-list",
          heading: "Step 1: Add Ingress Rules to Your VCN Security List",
          consolePath: ["Compute", "Instances", "Subnet", "Default Security List", "Add Ingress Rules"],
          paragraphs: [
            "The fastest route is directly from your instance details page:"
          ],
          steps: [
            "Go to Compute → Instances → click your instance → click the linked Subnet name.",
            "Open the attached Security List → click Add Ingress Rules.",
            "Set Source CIDR (`0.0.0.0/0` or your own static IP `/32`), pick TCP or UDP, enter only the destination ports you need (for example `80,443` or a non-standard port like `18423`), and save."
          ],
          callout: {
            type: "warn",
            title: "Open only what you need",
            text: "Avoid opening all ports to `0.0.0.0/0`. Expose only required web or app ports, and never open database ports (3306, 5432, 6379) directly to the public internet."
          }
        },
        {
          id: "os-firewall",
          heading: "Step 2: Allow the Port Inside the Guest OS",
          paragraphs: [
            "If cloud rules are open but traffic still fails, inspect the VM's built-in `iptables` (note the default `REJECT` rule) or `firewalld`:"
          ],
          code: {
            label: "Allow specific TCP ports cleanly (Ubuntu/Debian & Oracle Linux)",
            content: `# Inspect INPUT chain line numbers (watch for an early REJECT rule)
sudo iptables -L INPUT -n --line-numbers

# Insert an allow rule above REJECT (replace 80,443 with your ports)
sudo iptables -I INPUT 6 -m state --state NEW -p tcp -m multiport --dports 80,443 -j ACCEPT

# Persist across reboots
sudo netfilter-persistent save

# On Oracle Linux / RHEL (firewalld):
# sudo firewall-cmd --permanent --add-port=80/tcp --add-port=443/tcp
# sudo firewall-cmd --reload`
          },
          callout: {
            type: "tip",
            title: "Visual VCN rules & path diagnostics in OCI-Start",
            text: "Edit VCN security list rules across tenancies from OCI-Start's Virtual Cloud Network view—and run OCI Network Path Analyzer when you want to verify reachability hop by hop."
          }
        }
      ]
    }
  },
  {
    id: "public-ip-ipv6",
    num: "09",
    stage: "ops",
    image: "../assets/guides/public-ip-ipv6.webp",
    readMin: 6,
    zh: {
      title: "更换公网 IPv4 与开启 IPv6 全流程：控制台一步步配通",
      shortTitle: "换公网 IPv4 与开 IPv6",
      summary: "公网 IP 路由不理想或需要重分地址怎么换？想给机器同时配上原生 IPv6 要改哪 5 个地方？按顺序配一遍不漏项。",
      note: "换临时公网 IPv4 其实 30 秒就能搞定，但开启 IPv6 稍微绕一点——很多人只给 VCN 开完 CIDR 就去网卡点分配，结果死活 Ping 不通，多半是漏了路由表或者安全列表里的 `::/0` 规则。",
      tags: ["公网 IPv4", "原生 IPv6", "VNIC"],
      sections: [
        {
          id: "rotate-ipv4",
          heading: "一、如何给实例更换一个新的公网 IPv4",
          consolePath: ["计算", "实例", "附加的 VNIC", "主 VNIC", "IPv4 地址", "编辑"],
          paragraphs: [
            "OCI 实例自带的免费公网 IP 通常是「临时公共 IP（Ephemeral Public IP）」，更换不需要重启机器，直接在网卡（VNIC）里取消再重新分配即可："
          ],
          steps: [
            "进入「计算 → 实例」点进目标实例 → 左侧资源栏选「附加的 VNIC（Attached VNICs）」。",
            "点进主 VNIC → 左侧选「IPv4 地址」→ 找到右侧三个点菜单点击「编辑（Edit）」。",
            "先把公共 IP 类型改为「无公共 IP（No public IP）」并更新（旧 IP 立即释放）。",
            "再次点「编辑」→ 改回「临时公共 IP（Ephemeral public IP）」并更新，系统会自动分配一个新的公网 IPv4。"
          ],
          callout: {
            type: "warn",
            title: "注意别把正在连的 SSH 搞混",
            text: "旧 IP 一释放，你当前连着旧 IP 的 SSH 会立即断开，等新 IP 出来后换新 IP 重连就行。另外每个实例只绑定 1 个免费临时公网 IP，别频繁短时间狂刷。"
          }
        },
        {
          id: "enable-ipv6",
          heading: "二、给实例开通原生 IPv6 的 5 步完整链路",
          paragraphs: [
            "IPv6 要从上到下把 VCN → 子网 → 路由表 → 安全列表 → VNIC 全部串起来，按下面 5 步一步不漏："
          ],
          steps: [
            "开启 VCN IPv6 CIDR：进入该实例所在的 VCN →「CIDR 块 / 前缀」→ 添加 IPv6 前缀（选 Oracle 分配的 `/56`）。",
            "给子网分 `/64` 前缀：进入实例所在子网 →「IPv6 前缀」→ 添加 IPv6 前缀（填任意两位十六进制如 `01`）。",
            "加 IPv6 默认路由：进入子网关联的「路由表（Route Table）」→ 添加路由规则：目标类型选「Internet 网关」，目标 CIDR 块填 `::/0`，指向你的 Internet Gateway。",
            "放行安全列表 IPv6：在子网的「安全列表」中，**出站规则**添加目标 `::/0` 放行全部协议；**入站规则**按需添加源 `::/0` 放行对应 TCP/UDP 或 ICMPv6。",
            "给网卡分配 IPv6 地址：回到实例 → 附加的 VNIC → 主 VNIC →「IPv6 地址」→ 点击「分配 IPv6 地址」，系统会自动生成一个公网 IPv6。"
          ]
        },
        {
          id: "verify-ipv6",
          heading: "三、登录实例验证与快速生效",
          paragraphs: [
            "大部分新版本 Ubuntu / Debian 镜像会自动通过 DHCPv6 拿到刚分配的 IPv6；如果几分钟还没生效，在机器里触发一下 DHCPv6 或重启网络即可："
          ],
          code: {
            label: "检查并测试 IPv6 连通性",
            content: `# 查看网卡是否已拿到全球单播 IPv6 地址（非 fe80:: 开头）
ip -6 addr show

# 若未自动获取，可手动触发一次 dhclient（视网卡名如 ens3 / enp0s3 调整）
sudo dhclient -6

# 测试 IPv6 出站连通性
curl -6 -s https://ifconfig.co && echo`
          },
          callout: {
            type: "tip",
            title: "OCI-Start 支持按网段换 IPv4 与批量开 IPv6",
            text: "在 OCI-Start 实例详情里，可以直接一键更换公网 IPv4（还支持按目标 CIDR 网段筛选）以及批量给实例添加 IPv6 和附属 VNIC，省得每次在控制台五个页面之间来回切。"
          }
        }
      ]
    },
    en: {
      title: "Rotating Public IPv4 & Enabling Native IPv6 End-to-End in OCI",
      shortTitle: "Public IPv4 & Native IPv6",
      summary: "Swap an instance's ephemeral public IPv4 in 30 seconds without rebooting, and wire up all 5 layers needed for working native IPv6.",
      note: "Swapping an ephemeral IPv4 takes half a minute. Enabling IPv6 trips more people up because missing just one of the five links—especially the `::/0` route or security list egress rule—leaves the address silently unreachable.",
      tags: ["Public IPv4", "Native IPv6", "VNIC"],
      sections: [
        {
          id: "rotate-ipv4",
          heading: "Part 1: Rotate an Ephemeral Public IPv4",
          consolePath: ["Compute", "Instances", "Attached VNICs", "Primary VNIC", "IPv4 Addresses", "Edit"],
          paragraphs: [
            "You don't need to reboot the VM—just unassign and reassign the ephemeral public IP on its primary VNIC:"
          ],
          steps: [
            "Go to Compute → Instances → select your instance → Attached VNICs.",
            "Click the primary VNIC → IPv4 Addresses → open the row menu → Edit.",
            "Switch Public IP Type to No public IP and save (this releases the old address).",
            "Click Edit again, switch back to Ephemeral public IP, and save to receive a fresh public IPv4."
          ],
          callout: {
            type: "warn",
            title: "Your current SSH session will drop",
            text: "Releasing the old IP immediately disconnects active SSH sessions on that IP. Reconnect using the new IPv4 once assigned."
          }
        },
        {
          id: "enable-ipv6",
          heading: "Part 2: All 5 Steps for Working Native IPv6",
          paragraphs: [
            "Follow these five steps top-to-bottom from VCN down to the VNIC:"
          ],
          steps: [
            "Add an IPv6 prefix to the VCN: VCN → CIDR Blocks/Prefixes → Add CIDR Block / IPv6 Prefix (Oracle-allocated `/56`).",
            "Assign a `/64` prefix to the subnet: Subnet → IPv6 Prefixes → Add IPv6 Prefix (pick any 2 hex chars like `01`).",
            "Add the default IPv6 route: Subnet's Route Table → Add Route Rule → Target Type: Internet Gateway, Destination CIDR: `::/0`.",
            "Update Security Lists: Add an Egress rule for `::/0` (All Protocols), and Ingress rules from `::/0` only for the TCP/UDP/ICMPv6 ports you need.",
            "Assign an address on the VNIC: Instance → Attached VNICs → primary VNIC → IPv6 Addresses → Assign IPv6 Address."
          ]
        },
        {
          id: "verify-ipv6",
          heading: "Part 3: Verify Inside the VM",
          paragraphs: [
            "Modern Ubuntu and Debian images usually pick up the new IPv6 automatically via DHCPv6. Verify with:"
          ],
          code: {
            label: "Verify IPv6 address & outbound connectivity",
            content: `# Confirm a global unicast IPv6 address (not just fe80::)
ip -6 addr show

# Trigger DHCPv6 manually if needed
sudo dhclient -6

# Test outbound IPv6
curl -6 -s https://ifconfig.co && echo`
          },
          callout: {
            type: "tip",
            title: "Faster IP rotation & batch IPv6 in OCI-Start",
            text: "OCI-Start lets you rotate public IPv4 (even filtering by preferred CIDR ranges), batch-add IPv6 addresses, and manage secondary VNICs from one screen."
          }
        }
      ]
    }
  },
  {
    id: "vnc-rescue-recovery",
    num: "10",
    stage: "ops",
    image: "../assets/guides/vnc-rescue-recovery.webp",
    readMin: 6,
    zh: {
      title: "SSH 连不上、防火墙锁死或系统炸了？VNC 控制台与挂载引导卷救砖指南",
      shortTitle: "VNC 控制台与救砖排错",
      summary: "改炸 `sshd_config`、防火墙把自己关外面、甚至 DD 重装卡住都不用慌：用官方控制台连接和引导卷挂载把机器拉回来。",
      note: "玩服务器久了谁都手滑过——改完防火墙规则回过神发现 SSH 断了，或者改内核/网络配置重启起不来。只要数据盘（Boot Volume）还在，OCI 几乎没有救不回来的机器。",
      tags: ["VNC 控制台", "挂载救砖", "引导卷"],
      sections: [
        {
          id: "method-console",
          heading: "办法一：先用控制台串行 / VNC 连接直接进去修（最轻量）",
          consolePath: ["计算", "实例", "控制台连接", "启动 Cloud Shell / 本地连接"],
          paragraphs: [
            "只要系统还能正常引导进登录界面（比如只是改坏了防火墙、`sshd` 或网卡 IP），完全不用拆盘，直接通过 OCI 官方的「控制台连接（Console Connection）」连进底层串口或 VNC："
          ],
          steps: [
            "进入「计算 → 实例」点进失联机器 → 左侧选「控制台连接（Console connection）」。",
            "如果页面上有「启动 Cloud Shell 连接（Launch Cloud Shell connection）」，点一下几秒就能在网页里直接看到串口登录画面；也可以点「创建本地连接」上传你的 SSH 公钥，复制官网给出的 SSH 代理命令在本地终端连接。",
            "连上后敲几下回车唤出登录提示。若忘记 root 密码，可以在控制台点一次「重启（Reboot）」，在 GRUB 引导倒计时按 `e` 进入单用户模式（`init=/bin/bash`）改回密码或直接删掉改错的防火墙规则。"
          ]
        },
        {
          id: "method-attach-volume",
          heading: "办法二：系统彻底起不来？拆引导卷挂到另一台机子救砖",
          paragraphs: [
            "如果连 GRUB 都炸了、或者重装系统失败想先抢救里面的重要文件，OCI 支持直接把故障机的 Boot Volume 拆下来，当成普通数据盘挂到同区域另一台正常机器上："
          ],
          steps: [
            "先把故障实例「停止（Stop）」；如果想彻底重开新机器但保数据，也可以在「终止（Terminate）」时**千万别勾选**“永久删除引导卷”。",
            "记下故障机的引导卷名称，进入另一台同可用性域（AD）的正常实例 → 左侧「附加的块存储卷（Attached block volumes）」→「附加块存储卷」→ 选刚才那个引导卷（建议选「半虚拟化 / Paravirtualized」，省去手工 iSCSI 命令）。",
            "登录这台正常机器，用 `lsblk` 找到刚挂进来的磁盘分区（通常是 `/dev/sdb1`），挂载到 `/mnt/rescue` 就能随便修配置文件或拷走数据。",
            "修完执行 `sudo umount /mnt/rescue`，回控制台卸载块存储卷，再挂回原实例（或基于该引导卷新建实例）启动即可。"
          ],
          code: {
            label: "在救援机上挂载并修复故障引导卷",
            content: `# 查看新挂载的块设备与分区
lsblk -f

# 挂载目标根分区（示例为 /dev/sdb1，请按 lsblk 实际结果替换）
sudo mkdir -p /mnt/rescue
sudo mount /dev/sdb1 /mnt/rescue

# 例如：检查或修复被改坏的 SSH / 网络配置
sudo ls -la /mnt/rescue/etc/ssh/

# 修复完成后务必安全卸载
sudo umount /mnt/rescue`
          }
        },
        {
          id: "after-reinstall",
          heading: "重装系统 / 救砖完成后的 3 个收尾检查",
          paragraphs: [
            "不管你是通过救援修好，还是重新 DD 了新系统，上线前顺手核对三件事："
          ],
          list: [
            "磁盘扩容：如果之前调整过引导卷容量，进入系统跑一下 `lsblk` / `df -h` 确认根分区已撑满，没撑满就用 `growpart` + `resize2fs` 扩一下。",
            "网络与 IPv6：确认公网 IPv4、DNS 解析以及 IPv6（如有）都能正常连通。",
            "控制台连接清理：救砖结束后，建议回到「控制台连接」把临时创建的连接删掉，顺手做好一次引导卷快照备份。"
          ],
          callout: {
            type: "tip",
            title: "OCI-Start 内置 VNC 控制台、一键救援与块存储快照",
            text: "在 OCI-Start 实例操作菜单里可以直接拉起 Web VNC 控制台、使用系统救援和一键 DD 重装，还能在「块存储与快照」页面定期给引导卷做快照——出事之前留个快照，比什么救砖都快。"
          }
        }
      ]
    },
    en: {
      title: "Locked Out of SSH or Broken Boot? VNC Console & Boot Volume Rescue Guide",
      shortTitle: "VNC Console & Rescue",
      summary: "Broke `sshd_config`, locked yourself out with iptables, or botched an OS reinstall? Recover via OCI Console Connections or by mounting the boot volume on a healthy VM.",
      note: "Everyone breaks a firewall rule or SSH config eventually. As long as your boot volume is intact, an OCI instance is almost always recoverable—no need to panic and wipe your data.",
      tags: ["VNC Console", "Boot Volume Rescue", "Recovery"],
      sections: [
        {
          id: "method-console",
          heading: "Option 1: Use an OCI Console Connection (Fastest for Firewall/SSH Lockouts)",
          consolePath: ["Compute", "Instances", "Console connection", "Launch Cloud Shell / Local"],
          paragraphs: [
            "If the OS still boots normally and only SSH or networking is broken, connect directly to the serial/VNC console without detaching disks:"
          ],
          steps: [
            "Open Compute → Instances → select the unreachable VM → Console connection.",
            "Click Launch Cloud Shell connection for instant browser serial access, or create a Local connection with your SSH public key and run the generated proxy command locally.",
            "Press Enter to wake the login prompt. If you need to reset a password or clear bad firewall rules, reboot the instance from the console and press `e` at GRUB to boot into single-user mode (`init=/bin/bash`)."
          ]
        },
        {
          id: "method-attach-volume",
          heading: "Option 2: Mount the Boot Volume on Another VM to Repair or Rescue Data",
          paragraphs: [
            "If the OS won't boot at all, detach the broken boot volume and attach it as a regular block disk to a healthy VM in the same Availability Domain:"
          ],
          steps: [
            "Stop the broken instance (or if terminating it, make sure Permanently delete the attached boot volume stays UNCHECKED).",
            "Open a healthy VM in the same AD → Attached block volumes → Attach block volume → pick the boot volume (choose Paravirtualized so it appears automatically without manual iSCSI commands).",
            "SSH into the healthy VM, locate the new partition with `lsblk`, and mount it under `/mnt/rescue` to edit broken configs or back up files.",
            "Run `sudo umount /mnt/rescue`, detach the volume in the console, and reattach it (or launch a new instance from that boot volume)."
          ],
          code: {
            label: "Mount and inspect a rescued boot volume",
            content: `# Identify the attached disk & partition
lsblk -f

# Mount the root partition (replace /dev/sdb1 with your actual partition)
sudo mkdir -p /mnt/rescue
sudo mount /dev/sdb1 /mnt/rescue

# Inspect or repair broken configs
sudo ls -la /mnt/rescue/etc/ssh/

# Always unmount cleanly before detaching in OCI
sudo umount /mnt/rescue`
          }
        },
        {
          id: "after-reinstall",
          heading: "Three Quick Checks After Recovery or Reinstall",
          paragraphs: [
            "Before putting the VM back into service:"
          ],
          list: [
            "Verify disk size (`df -h` / `lsblk`) and grow the root partition if you resized the boot volume.",
            "Test public IPv4, DNS resolution, and IPv6 connectivity.",
            "Delete temporary console connections and take a boot volume snapshot so future rollbacks take one click."
          ],
          callout: {
            type: "tip",
            title: "VNC, Rescue & Snapshots inside OCI-Start",
            text: "OCI-Start integrates Web VNC console access, one-click rescue/DD workflows, and Block Storage snapshots so you can recover quickly—and snapshot before risky changes."
          }
        }
      ]
    }
  }
);
