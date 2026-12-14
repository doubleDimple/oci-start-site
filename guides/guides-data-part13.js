/* OCI-Start guides 38–41 */
window.OCI_GUIDES = window.OCI_GUIDES || [];

window.OCI_GUIDES.push(
  {
    id: "domain-to-public-ip",
    num: "38",
    published: "2026-12-14",
    stage: "network",
    readMin: 7,
    cover: "record",
    docs: [
      { zh: "查明域名由哪些名称服务器托管", en: "Check public DNS delegation", url: "https://docs.oracle.com/en-us/iaas/Content/DNS/Concepts/gettingstarted_topic-Delegating_Your_Zone.htm" },
      { zh: "给 DNS 区域添加记录", en: "Add a DNS record", url: "https://docs.oracle.com/en-us/iaas/Content/DNS/Tasks/record-add.htm" },
      { zh: "修改和发布现有记录", en: "Edit and publish records", url: "https://docs.oracle.com/en-us/iaas/Content/DNS/Tasks/record-edit.htm" }
    ],
    zh: {
      title: "甲骨文服务器有了公网 IP，怎么绑定自己的域名？",
      shortTitle: "域名指向公网 IP",
      summary: "给 www 加一条 A 记录。先找真正负责应答的 DNS 服务商，再用指定 IP 的请求和正常访问做对照，找出域名为什么还在显示旧站。",
      note: "你把网站地址发给朋友，总不能让他记住一串数字。浏览器也有个通讯录，叫 DNS。你输入 www.example.com，它去问「这个名字现在该找哪个地址？」找到地址以后，网站还得认得来访者喊的这个名字。我们把这两件事分开验证。",
      tags: ["域名解析", "A 记录", "公网 IP"],
      sections: [
        {
          id: "origin",
          heading: "先让网站认得新域名",
          consolePath: ["计算", "实例", "实例详情", "主 VNIC"],
          paragraphs: [
            "在 `web-01` 上找公网 IPv4。本文用保留给文档的 `192.0.2.20` 和 `www.example.com` 举例，命令、截图里的域名和 IP 都要换成你自己的。假定是直连公网的普通网站，没有 CDN、代理或负载均衡。",
            "先让站点配置接受这个域名，例如 Nginx 里对应站点的 `server_name`。用外部电脑的终端测试下面这条命令。`--resolve` 只给这次访问指定 IP，仍带着完整域名去敲门，公众的解析暂时不动。"
          ],
          code: {
            label: "在装有 curl 的电脑上预览站点",
            content: "curl -i --resolve www.example.com:80:192.0.2.20 http://www.example.com/"
          },
          callout: {
            type: "tip",
            title: "先核对页面内容",
            text: "看到预期站名或页面内容再继续。出现默认欢迎页就回去检查站点配置。连接超时先查[公网 IP](./public-ip-ipv6.html)和[80 端口](./vcn-firewall-ports.html)。若返回跳转，读清 Location 指向哪里。"
          }
        },
        {
          id: "authority",
          heading: "买域名的地方一定管解析吗？",
          paragraphs: [
            "域名注册商负责登记，权威名称服务器负责对外回答。打开注册商的 Nameservers 设置，或在装有 dig 的终端运行下方命令。把返回的整组 NS 和托管平台给这个域名分配的 NS 对照，末尾的点可以忽略。",
            "如果域名一直托管在其他服务商，就在那里添加 A 记录。下面的 Oracle 路径适用于已委派给 OCI 公网 DNS 的区域。服务器放在甲骨文，域名依然可以放在原来的服务商。"
          ],
          shot: {
            file: "dns-nameservers.png",
            caption: "这里列出 OCI 分配给示例区域的名称服务器。要和自己域名的实际 NS 对照。"
          },
          code: {
            label: "查询根域名的名称服务器",
            content: "dig +short NS example.com"
          },
          callout: {
            type: "warn",
            title: "此次只加一条记录",
            text: "无需为此改 NS。贸然切换整套名称服务器可能让原来的收信记录、域名验证和其他子域名一起失效。"
          }
        },
        {
          id: "record",
          heading: "给 www 填一条 A 记录",
          consolePath: ["网络", "DNS 管理", "区域", "公共区域", "记录"],
          paragraphs: [
            "打开你的 `example.com` 区域，选 `Manage records`。先搜 `www`，有现成的 A 记录就记下旧值，确认用途后编辑。若已有指向其他服务的 CNAME，先核对原业务，不要直接叠加 A 记录。"
          ],
          steps: [
            "空白的新名字选 `Add record`。若名称框右边已带 `.example.com`，左边只填 `www`。最终预览应当只有一个完整域名。",
            "Type 选 `A`，Address 填公网 IPv4。地址栏只填数字和点，去掉 `http://`、端口和路径。AAAA 留给实际可用的 IPv6。",
            "TTL 是允许缓存答案的秒数。示例选 `300`，即五分钟。旧答案如果原本允许缓存一小时，刚调低 TTL 也无法追回已经发出去的答案。"
          ],
          shot: {
            file: "dns-add.png",
            caption: "图中 Name 留空，演示根域名，TTL 是 3600。本文要给 www 加记录，名称栏填 www，TTL 示例用 300。"
          }
        },
        {
          id: "publish",
          heading: "点完添加，还有一次发布",
          paragraphs: [
            "在 OCI 控制台点 `Publish changes`，核对待发布差异只有这一次修改，再点 `Confirm publish changes`。根域名 `example.com` 和 `www.example.com` 是两个名字，这次只处理后者。",
            "执行下方四行。第一行把 `ns1.example.net` 换成上一步查到的一台权威 NS。它先答对、本地还答旧 IP，就等旧缓存到期。若两处都错，回去看区域、主机名和发布结果。"
          ],
          shot: {
            file: "dns-publish.png",
            caption: "在左下角发布待处理的记录。先读变更清单，避免连同其他人的修改一起发布。"
          },
          code: {
            label: "比较权威答案、本地答案和网页内容",
            content: "dig @ns1.example.net www.example.com A +short\ndig +short A www.example.com\ndig +short AAAA www.example.com\ncurl -i http://www.example.com/"
          },
          callout: {
            type: "tip",
            title: "一台手机正常，另一台总进旧站",
            text: "查第三行是否还指向旧的 IPv6，再看是否留下多条 A 记录。第四行拿掉了强制指定 IP，能打开目标网页后就可继续[配置 HTTPS](./https-auto-renew.html)。"
          }
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 打开现有的 DNS 区域",
          paragraphs: [
            "进入「OCI 云服务扩展 → OCI DNS 解析」，选托管这个公网区域的租户。找到根域名这一行，点「解析记录」。如果权威 NS 在其他平台，继续在那个平台操作。"
          ],
          shot: {
            file: "oci-domain-zh.png",
            caption: "左边核对 example.com，右边点解析记录。已存在的区域无需再创建。"
          }
        },
        {
          id: "panel-add",
          heading: "只在没有 www 时填写新增表单",
          paragraphs: [
            "若刚才已在控制台发布，跳到[核对结果](#panel-check)。第一次添加时点「添加记录」，把主机记录的默认 `@` 换成 `www`。这里的 `@` 代表根域名。选 A、TTL 填 300，记录值填机器的公网 IPv4。"
          ],
          shot: {
            file: "oci-add-zh.png",
            caption: "这是提交前的表单。上框只填 www，下框换成自己的公网地址。"
          }
        },
        {
          id: "panel-check",
          heading: "最后一行读成一句完整的话",
          paragraphs: [
            "「有人来问 `www.example.com` 的 IPv4，就回答 `192.0.2.20`，可以记住 300 秒。」读顺了，再从外网做一次正常访问。以后换机换 IP，记得回来更新这一行，或提前规划[预留公网 IP](./reserved-public-ip.html)。"
          ],
          shot: {
            file: "oci-records-zh.png",
            caption: "结果行的完整域名、类型、TTL 和记录值都要对上。上方的 NS 在这套演示数据中也是占位值。"
          }
        }
      ]
    },
    en: {
      title: "Point a domain to an Oracle Cloud VM’s public IP",
      shortTitle: "Point a domain to a VM",
      summary: "Create an A record for www at the authoritative DNS provider. Compare a request pinned to the new IP with a normal one to diagnose an old site.",
      note: "You would probably give a friend a name to remember instead of a string of numbers. DNS is the browser’s directory. “Where does www.example.com live?” gets it to an address. The web server must also recognize the name the browser asks for. Test each part separately.",
      tags: ["DNS", "A record", "Public IP"],
      sections: [
        {
          id: "origin",
          heading: "Test the new hostname against your server",
          consolePath: ["Compute", "Instances", "Instance details", "Primary VNIC"],
          paragraphs: [
            "Find the public IPv4 address on `web-01`. `192.0.2.20` and `www.example.com` are reserved examples. Replace both throughout. This walkthrough is for a public origin with no CDN, proxy or load balancer.",
            "Configure the site to accept the hostname, for example in the correct Nginx `server_name`. From another computer run the command below. `--resolve` pins this single request to an IP while preserving the hostname. Public DNS stays untouched."
          ],
          code: {
            label: "Preview the site from a computer with curl",
            content: "curl -i --resolve www.example.com:80:192.0.2.20 http://www.example.com/"
          },
          callout: {
            type: "tip",
            title: "Check the actual page",
            text: "Look for your site’s content. For a default welcome page, check the virtual host. For timeouts, verify the [public IP](./public-ip-ipv6.html) and [port 80](./vcn-firewall-ports.html). For redirects, inspect Location."
          }
        },
        {
          id: "authority",
          heading: "Who actually answers DNS queries?",
          paragraphs: [
            "The registrar maintains the registration. Authoritative nameservers answer DNS queries. Check Nameservers at the registrar or run the command below with dig. Compare the full set with the nameservers assigned by your DNS provider. Ignore a trailing dot.",
            "For a domain hosted elsewhere, add the A record there. The Oracle steps below apply to a public zone already delegated to OCI DNS. Your VM and DNS can use different providers."
          ],
          shot: {
            file: "dns-nameservers.png",
            caption: "Compare the nameservers assigned to your OCI zone with the actual delegation for your domain."
          },
          code: {
            label: "Find nameservers for the registered domain",
            content: "dig +short NS example.com"
          },
          callout: {
            type: "warn",
            title: "Limit this change to one record",
            text: "Leave the NS delegation alone. An unplanned DNS migration can break mail delivery, verification records and other subdomains."
          }
        },
        {
          id: "record",
          heading: "Add one A record for www",
          consolePath: ["Networking", "DNS Management", "Zones", "Public zones", "Records"],
          paragraphs: [
            "Open your `example.com` zone and select `Manage records`. Look up `www`. If an A record already exists, save its old value and check its purpose before editing. Resolve any existing CNAME and its dependencies first."
          ],
          steps: [
            "For an unused name, select `Add record`. If the form appends `.example.com`, enter only `www`. Check the final name for a duplicated suffix.",
            "Choose `A` and put the public IPv4 in Address. Omit `http://`, ports and paths. Use AAAA only for working IPv6.",
            "TTL is the number of seconds a resolver may cache an answer. Here `300` means five minutes. Lowering it now cannot shorten an old answer already cached for an hour."
          ],
          shot: {
            file: "dns-add.png",
            caption: "The lab leaves Name blank for the zone apex and uses 3600. Enter www and use 300 for this example."
          }
        },
        {
          id: "publish",
          heading: "Publish and verify the change",
          paragraphs: [
            "In OCI select `Publish changes`, review the pending changes and select `Confirm publish changes` only when the intended change is the only one pending. The apex `example.com` and `www.example.com` are separate names.",
            "Run the four checks below. Replace `ns1.example.net` with an actual authoritative server. If it is correct but your local resolver is stale, allow the old TTL to expire. If both are wrong, review the zone, name and publication."
          ],
          shot: {
            file: "dns-publish.png",
            caption: "Publish the staged records at the lower left. Review the pending list for unrelated changes first."
          },
          code: {
            label: "Compare authoritative DNS, local DNS and the page",
            content: "dig @ns1.example.net www.example.com A +short\ndig +short A www.example.com\ndig +short AAAA www.example.com\ncurl -i http://www.example.com/"
          },
          callout: {
            type: "tip",
            title: "One device keeps showing the old site",
            text: "Check for stale IPv6 in the third result and for multiple A records. The last request uses normal DNS. When the expected site answers, continue to [HTTPS](./https-auto-renew.html)."
          }
        },
        {
          id: "oci-start",
          heading: "Open the existing zone in OCI-Start",
          paragraphs: [
            "Under OCI cloud services, open OCI DNS for the tenancy hosting the public zone. Find the registered domain and select Records. If the authoritative servers belong elsewhere, continue at that provider."
          ],
          shot: {
            file: "oci-domain-en.png",
            caption: "Find example.com and select Records on the right. Reuse the existing zone."
          }
        },
        {
          id: "panel-add",
          heading: "Fill in the form for a new name",
          paragraphs: [
            "If you published in the Console, go to [verification](#panel-check). For a new record, select Add Record and change the default `@`, which means the zone apex, to `www`. Choose A, set TTL to 300 and enter the public IPv4."
          ],
          shot: {
            file: "oci-add-en.png",
            caption: "Before submitting, enter www above and your own public address below."
          }
        },
        {
          id: "panel-check",
          heading: "Read the finished record back",
          paragraphs: [
            "“When someone asks for the IPv4 of `www.example.com`, reply `192.0.2.20` and allow caching for 300 seconds.” Test it from another network. Update this record if the VM address changes or plan for a [reserved public IP](./reserved-public-ip.html)."
          ],
          shot: {
            file: "oci-records-en.png",
            caption: "Verify the full name, type, TTL and value. The nameservers above are placeholders in the demo too."
          }
        }
      ]
    }
  },
  {
    id: "https-auto-renew",
    num: "39",
    published: "2026-12-14",
    stage: "network",
    readMin: 9,
    cover: "ports",
    docsLabel: {
      zh: "官方文档",
      en: "Official documentation"
    },
    docs: [
      { zh: "Oracle 网络安全规则", en: "OCI network security rules", url: "https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/securityrules.htm" },
      { zh: "Let's Encrypt 域名验证方式", en: "Let’s Encrypt challenge types", url: "https://letsencrypt.org/docs/challenge-types/" },
      { zh: "Let's Encrypt 的 IPv6 验证", en: "IPv6 validation", url: "https://letsencrypt.org/docs/ipv6-support/" },
      { zh: "Ubuntu 安装 Certbot", en: "Install Certbot on Ubuntu", url: "https://snapcraft.io/install/certbot/ubuntu" },
      { zh: "Certbot 的 Nginx 插件和续期测试", en: "Certbot Nginx plugin and renewal tests", url: "https://eff-certbot.readthedocs.io/en/stable/using.html" },
      { zh: "Nginx 如何匹配域名", en: "How Nginx selects a virtual host", url: "https://nginx.org/en/docs/http/request_processing.html" }
    ],
    zh: {
      title: "如何给甲骨文上的网站申请免费 HTTPS 证书并设置自动续期？",
      shortTitle: "网站 HTTPS 与自动续期",
      summary: "先让浏览器能访问 80 和 443，再给 Ubuntu 上的 Nginx 申请证书，演练一次续期。已经用面板管理站点和 Cloudflare DNS 的读者也有对应操作。",
      note: "浏览器第一次见到你的网站，会先问「你怎么证明自己就是这个域名？」网站递出证书，浏览器核对签发方、名字和有效期。还有个容易忘的细节，证书有到期日。今天能打开网页，和下次能自动换上新证书，得分两次验收。",
      tags: ["HTTPS", "Let's Encrypt", "自动续期"],
      sections: [
        {
          id: "path",
          heading: "先选谁负责续期",
          paragraphs: [
            "如果你按[域名解析教程](./domain-to-public-ip.html)把域名直接指向实例，服务器是 Ubuntu 22.04 或 24.04、宿主机运行 Nginx，能用 sudo 和 snap，走下面的 Certbot 流程。DNS 继续留在原服务商即可。",
            "另一条路适合已经用面板托管 Nginx、域名由 Cloudflare 权威 DNS 托管的站点。先看[网络入口](#ports)，再跳到[面板签发](#oci-start)。同一个站点只选一个续期工具，避免两个程序轮流改配置。",
            "如果 443 在负载均衡器或 CDN 上终止，先查那里使用的证书。本篇演示浏览器直连 Nginx 的网站。文中的 `www.example.com` 必须换成你控制的完整域名。"
          ]
        },
        {
          id: "ports",
          heading: "在控制台核对 80 和 443",
          consolePath: ["计算", "实例", "主 VNIC", "子网", "安全"],
          paragraphs: [
            "顺着实例主网卡找到关联的网络安全组或子网安全列表。HTTP-01 验证员会按域名走公网 `80` 端口，取一段临时校验内容。证书装好后，访客要从 `443` 进来。"
          ],
          steps: [
            "对面向所有人的 IPv4 网站，检查有状态入站规则，来源 `0.0.0.0/0`，协议 TCP，源端口不限，目标端口分别为 80、443。仅添加缺少的规则，注意安全列表还会影响同子网的其他机器。",
            "核对系统防火墙。域名有 AAAA 记录时，IPv6 也要能到正确的站点。若走 DNS-01，签发本身无需开放 80，但公开 HTTPS 仍需 443。"
          ],
          shot: {
            file: "https-ingress.png",
            caption: "443 填在右侧目标端口。左侧源端口留空。图中是另一个实验的安全列表，先确认自己的网卡实际使用哪一组规则。"
          }
        },
        {
          id: "preflight",
          heading: "先打开普通网页，再申请证书",
          paragraphs: [
            "从外部电脑访问 `http://www.example.com/`，看见自己的页面再继续。若返回了另一个站点，先修正 Nginx 的 `server_name`。HTTP 验证需要从公网访问 `/.well-known/acme-challenge/` 下的临时文件，登录墙或错误的转发可能挡住它。",
            "登录服务器，先执行下面两行。第一行应显示配置检查成功。第二行查看是否已有 Certbot。若有输出，核实安装来源和原来的续期任务，保留原有管理方式。"
          ],
          shot: {
            file: "vcn-firewall-ports-ingress.png",
            caption: "HTTP-01 验证要走目标端口 80。图中是面向公网的网站规则，其他服务端口保持原来的限制。"
          },
          code: {
            label: "在 Ubuntu 主机上检查当前环境",
            content: "sudo nginx -t\ncommand -v certbot"
          }
        },
        {
          id: "issue",
          heading: "全新环境下，用 Nginx 插件签发",
          paragraphs: [
            "下面假设没有其他证书工具管理此站。插件会修改 Nginx 配置，先把配置目录备份到只有管理员能访问的位置。命令里的时间戳用于区分每次备份。逐行执行，遇到错误先停下来。",
            "把域名换好，再按提示填常用邮箱、阅读并确认服务条款。这里只申请 `www`。还想覆盖根域名时，先让根域名也能正确访问，再给同一条签发命令追加 `-d example.com`。"
          ],
          code: {
            label: "备份、安装、签发并重新检查配置",
            content: "sudo cp -a /etc/nginx \"/root/nginx-$(date +%Y%m%d-%H%M%S)\"\nsudo snap install certbot --classic\nsudo /snap/bin/certbot --nginx -d www.example.com\nsudo nginx -t"
          },
          callout: {
            type: "warn",
            title: "报 unauthorized 时先查访问路径",
            text: "逐一核对 A、AAAA、80 端口和报错里的挑战路径。不要靠连续提交生产签发来测试。证书私钥只留在受保护的位置，求助时别把密钥文件贴出去。"
          }
        },
        {
          id: "test",
          heading: "现在就演练续期，别等到期那天",
          paragraphs: [
            "在新浏览器窗口打开 `https://www.example.com/`。确认地址栏没有证书警告，查看证书覆盖的域名、到期日，再点一次登录。样式或图片丢失时，检查页面是否还引用了 HTTP 资源。",
            "回服务器查看证书清单、执行模拟续期，最后找名称含 `certbot` 且有下次执行时间的计时器。`--dry-run` 用测试环境验证续期流程，不会替换线上证书。若模拟成功却没有排程，继续检查 snap 的服务和定时器。"
          ],
          code: {
            label: "检查域名、续期测试和系统定时器",
            content: "sudo /snap/bin/certbot certificates\nsudo /snap/bin/certbot renew --dry-run\nsystemctl list-timers --all '*certbot*'"
          },
          callout: {
            type: "tip",
            title: "HTTP-01 还要回来敲门",
            text: "继续用 HTTP-01 自动续期就保留 80 的验证通路。再给公网证书设到期提醒，换 IP、改 DNS 或改反向代理后重做测试。"
          }
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 用 Cloudflare 做 DNS 验证",
          paragraphs: [
            "这是独立的第二种做法。当前 NG 管理标为 Beta。先核对域名的权威 DNS 确实由 Cloudflare 托管，已接入的账号能读取对应区域并修改验证所需的 DNS 记录。凭据尽量只授权目标区域。",
            "DNS-01 会在域名下临时写一条 TXT 记录。验证方来查这段约定的文字，确认申请者能控制域名。如果上一节的域名仍在 OCI DNS，这个 Cloudflare 流程写不到权威区域，请沿用上面的 Certbot 路线。"
          ],
          steps: [
            "打开「NG 管理 → SSL 证书 → 申请证书」，选 Let's Encrypt。输入完整域名后按回车，让它成为一个域名标签。",
            "填通知邮箱，核对「自动续期」，确认后点「立即签发」。等待任务结束，再回证书列表。"
          ],
          shot: {
            file: "oci-cert-zh.png",
            caption: "先看完整域名是否已变成标签，再看自动续期开关。这里没有输入真实密钥。"
          }
        },
        {
          id: "panel-site",
          heading: "证书有效，站点用上了吗？",
          paragraphs: [
            "在「站点管理」里编辑对应站点，启用 HTTPS，选覆盖该域名的有效证书，预览配置并通过语法检查后再应用。回证书列表看「关联站点」。这列为空时，先检查绑定关系。",
            "当前面板会为开启自动续期、剩余不足 30 天的 Let's Encrypt 证书安排续期。仍要保持后台和 DNS 授权有效。续期后从外网核对实际证书的新到期日，确认访客拿到了新的那一张。"
          ],
          shot: {
            file: "oci-issued-zh.png",
            caption: "域名、有效状态、自动续期和关联站点要一起看。图中的日期和剩余天数仅供演示。"
          }
        }
      ]
    },
    en: {
      title: "Set up free HTTPS and automatic renewal on an Oracle Cloud website",
      shortTitle: "HTTPS and renewal",
      summary: "Check ports 80 and 443, issue a certificate for Nginx on Ubuntu and test renewal. A separate panel workflow covers sites using Cloudflare DNS.",
      note: "On the first HTTPS connection a browser asks, “Can you prove you are this host?” It checks the certificate chain, name and validity dates. A working page today and a successful renewal later are two different things to verify.",
      tags: ["HTTPS", "Let's Encrypt", "Auto-renewal"],
      sections: [
        {
          id: "path",
          heading: "Choose one renewal manager",
          paragraphs: [
            "Use the Certbot steps for a [domain pointing directly to the VM](./domain-to-public-ip.html), Ubuntu 22.04 or 24.04, host-installed Nginx, sudo and snap. Keep your existing DNS provider.",
            "If the panel already manages Nginx and Cloudflare hosts your authoritative DNS, review [network access](#ports) and jump to [panel issuance](#oci-start). Use one renewal manager per site so two tools do not overwrite each other’s configuration.",
            "If TLS terminates at a load balancer or CDN, check the certificate there. This example covers direct connections to Nginx. Replace `www.example.com` with the exact hostname you control."
          ]
        },
        {
          id: "ports",
          heading: "Check ports 80 and 443 in the Console",
          consolePath: ["Compute", "Instances", "Primary VNIC", "Subnet", "Security"],
          paragraphs: [
            "Follow the primary network interface to the relevant network security group or subnet security list. HTTP-01 validation retrieves a temporary challenge over public port `80`. Visitors then use port `443` for HTTPS."
          ],
          steps: [
            "For a public IPv4 site, check stateful ingress from `0.0.0.0/0` over TCP, any source port, with destination ports 80 and 443 in separate rules. Add missing rules only. Subnet security lists can affect other VMs.",
            "Check the host firewall too. If an AAAA record exists, IPv6 must reach the right site. DNS-01 itself does not need port 80. Public HTTPS still needs 443."
          ],
          shot: {
            file: "https-ingress.png",
            caption: "Put 443 on the destination side and leave the source port unrestricted. Check which rules apply to your VM before changing anything."
          }
        },
        {
          id: "preflight",
          heading: "Verify plain HTTP before requesting a certificate",
          paragraphs: [
            "Visit `http://www.example.com/` externally. If another site answers, fix the Nginx `server_name` first. HTTP validation needs public access to a temporary file under `/.well-known/acme-challenge/`. Authentication gates and misrouted proxies can block it.",
            "Sign in to the VM. The first command should report a successful configuration test. The second checks for an existing Certbot. If it prints a path, review that installation and its renewal job before proceeding."
          ],
          shot: {
            file: "vcn-firewall-ports-ingress.png",
            caption: "HTTP-01 uses destination port 80. This rule is for a public site. Keep the existing restrictions on other ports."
          },
          code: {
            label: "Check the Ubuntu host",
            content: "sudo nginx -t\ncommand -v certbot"
          }
        },
        {
          id: "issue",
          heading: "Issue through the Nginx plugin on a fresh setup",
          paragraphs: [
            "These commands assume the site has no other certificate manager. The plugin changes Nginx configuration. First copy the configuration to a protected location with a timestamp. Run one command at a time and stop on any error.",
            "Substitute your hostname, follow the prompts for contact details and review the terms. This request covers only `www`. To include the apex, verify it first and add `-d example.com` to the same request."
          ],
          code: {
            label: "Back up, install, issue and recheck",
            content: "sudo cp -a /etc/nginx \"/root/nginx-$(date +%Y%m%d-%H%M%S)\"\nsudo snap install certbot --classic\nsudo /snap/bin/certbot --nginx -d www.example.com\nsudo nginx -t"
          },
          callout: {
            type: "warn",
            title: "For unauthorized, check reachability first",
            text: "Check A, AAAA, port 80 and the challenge path in the error. Avoid repeated live requests while troubleshooting. Keep the private key protected and out of support messages."
          }
        },
        {
          id: "test",
          heading: "Rehearse renewal now",
          paragraphs: [
            "Open `https://www.example.com/` in a fresh browser window. Check for warnings, verify the hostname and expiry, and test sign-in. Missing styles or images can point to HTTP assets on an HTTPS page.",
            "On the server, list certificates, simulate renewal and look for a `certbot` timer with a next run. `--dry-run` uses staging without replacing the live certificate. If it works but no schedule appears, inspect the snap services and timers."
          ],
          code: {
            label: "Check domains, simulate renewal and inspect timers",
            content: "sudo /snap/bin/certbot certificates\nsudo /snap/bin/certbot renew --dry-run\nsystemctl list-timers --all '*certbot*'"
          },
          callout: {
            type: "tip",
            title: "HTTP-01 will return",
            text: "Keep the HTTP challenge reachable on port 80 for future renewals. Monitor public certificate expiry and repeat the test after IP, DNS or proxy changes."
          }
        },
        {
          id: "oci-start",
          heading: "Use Cloudflare DNS validation in OCI-Start",
          paragraphs: [
            "This is a separate option in the beta Nginx manager. Verify Cloudflare actually hosts authoritative DNS and the connected account can read the zone and edit challenge records. Scope credentials to that zone wherever possible.",
            "DNS-01 creates a temporary TXT record. The validator reads its agreed value to check domain control. If your zone is still authoritative in OCI DNS, this Cloudflare flow cannot update it. Use the Certbot path above."
          ],
          steps: [
            "Open Nginx management → SSL certificates → Issue certificate and choose Let’s Encrypt. Enter the full hostname and press Enter to turn it into a domain tag.",
            "Enter the contact email, check Auto-renew and submit. Wait for issuance to complete, then reopen the certificate list."
          ],
          shot: {
            file: "oci-cert-en.png",
            caption: "Check the hostname tag and the auto-renew switch. The demonstration uses no real credentials."
          }
        },
        {
          id: "panel-site",
          heading: "Is the site serving the new certificate?",
          paragraphs: [
            "Edit the site in site management, enable HTTPS and select the valid certificate covering this hostname. Preview and test the configuration, apply it, then check Used by in the certificate list. An empty association deserves a closer look.",
            "This panel schedules renewal for opted-in Let’s Encrypt certificates with fewer than 30 days left. Keep the service running and DNS authorization valid. After renewal check the new expiry from outside to verify visitors receive the new certificate."
          ],
          shot: {
            file: "oci-issued-en.png",
            caption: "Check domain, validity, auto-renewal and the associated site together. Dates and remaining days are illustrative."
          }
        }
      ]
    }
  },
  {
    id: "temporary-download-link",
    num: "40",
    published: "2026-12-14",
    stage: "storage",
    readMin: 6,
    cover: "permission",
    docs: [
      { zh: "预验证请求的权限和限制", en: "Pre-authenticated request permissions and limits", url: "https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/usingpreauthenticatedrequests.htm" },
      { zh: "创建指定对象的预验证请求", en: "Create a pre-authenticated request for an object", url: "https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/usingpreauthenticatedrequests_topic-To_create_a_preauthenticated_request_for_all_objects_in_a_bucket.htm" },
      { zh: "删除预验证请求", en: "Delete a pre-authenticated request", url: "https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/usingpreauthenticatedrequests_topic-To_delete_a_preauthenticated_request.htm" }
    ],
    zh: {
      title: "甲骨文对象存储怎么生成临时下载链接？",
      shortTitle: "私有文件的临时下载链接",
      summary: "私有桶里有两个文件，只让朋友在一小时内读取其中一个。跟着确认范围、复制地址、无痕测试，再提前撤销一次。",
      note: "朋友要下载一个文件，你不用把整个仓库的钥匙给他。你可以给值班员留一张字条，写上「拿到这个地址的人，可以在规定时间内取走这一个文件。」Oracle 把这种授权叫预验证请求，英文是 Pre-Authenticated Request，简称 PAR。值班员认的是地址，别人转发它也一样能用。",
      tags: ["对象存储", "临时链接", "PAR"],
      sections: [
        {
          id: "object",
          heading: "先拿一个无敏感内容的小文件练习",
          consolePath: ["存储", "对象存储", "存储桶", "对象"],
          paragraphs: [
            "登录控制台，选好区域和区间。打开私有桶 `lab-files`。如果还没有桶，先按[私有桶教程](./private-bucket.html)上传一份只写了测试文字的 `sample-file.txt`。旁边另有一份 `notes.txt`，这次不分享它。"
          ],
          steps: [
            "在 Objects 里核对完整对象名。`reports/sample-file.txt` 和 `sample-file.txt` 是两个对象，大小写也要对上。",
            "点目标文件行末的操作菜单，选 `Create pre-authenticated request`。若入口不可用，请管理员核对管理 PAR 和读取目标对象的权限，保留桶的私有设置。"
          ],
          shot: {
            file: "par-menu.png",
            caption: "红框标出的是单个文件的菜单。官方示例文件名和本文不同，按自己的完整对象名操作。"
          }
        },
        {
          id: "permission",
          heading: "三处选对，链接才只读这一份",
          paragraphs: [
            "给请求起一个自己认得的名字，例如 `sample-read-1h`。名字方便以后查找，真正控制授权的是下面三项。"
          ],
          steps: [
            "**目标选 Object。** 确认下面显示 `sample-file.txt`。Bucket 会扩大到整个桶，Objects with prefix 会按名字开头匹配一批对象。",
            "**访问类型选 Permit object reads。** 对方只需要下载，别选含 writes 的选项。核对完后续也要避免用同名对象替换成敏感内容。",
            "**过期时间选未来的 UTC 时间。** 假设北京时间 15:20 创建，计划 16:20 到期，控制台就填当天 08:20 UTC。跨天时先对好日期再提交。"
          ],
          shot: {
            file: "par-object.png",
            caption: "看图中 ② 单个对象、③ 完整文件名、④ 只读、⑤ UTC 截止时间。日期请按创建当天重新计算。"
          },
          callout: {
            type: "warn",
            title: "一小时内可以反复用",
            text: "这条链接没有收件人身份校验，也没有「下载一次就作废」的承诺。涉及个人资料、凭据或内部备份时，换用需要登录并能核实身份的交付方式。"
          }
        },
        {
          id: "test",
          heading: "关掉窗口前，先复制完整地址",
          paragraphs: [
            "创建成功的窗口只展示一次完整链接。立刻复制到安全位置，另记桶名、对象名、请求名和截止时间。下一次进列表能找到请求记录，却无法从记录取回原来的完整 URL。"
          ],
          steps: [
            "打开未登录 Oracle 的无痕窗口，粘贴原样的完整链接。文本可能直接显示在浏览器里，对照文件内容或下载后核对大小。",
            "确认桶仍是私有，授权目标只有这个文件。通过私密渠道发给收件人，写明时区和截止时间。聊天预览、截图和日志里也可能留下链接，别把它贴进公开工单。"
          ]
        },
        {
          id: "revoke",
          heading: "发错了人，怎么让旧链接失效？",
          paragraphs: [
            "回到桶详情的 `Pre-authenticated requests`，按请求名、目标和过期时间找到刚才那条。打开行尾菜单，选 `Delete pre-authenticated request`，确认删的是授权。原文件留在桶里。",
            "关闭所有无痕窗口，再用全新的无痕会话访问旧链接。新的请求应无法读取，登录控制台仍能看到原文件。已经被下载到别人电脑上的副本无法远程收回。"
          ],
          list: [
            "**时间填错或没保存链接。** 现有 PAR 无法直接编辑。先撤销旧请求，按正确范围重新生成。",
            "**还没到期就打不开。** 检查消息是否截断链接、对象是否还在、创建者是否仍有读取权限。只发脱敏的报错给管理员。"
          ]
        },
        {
          id: "oci-start",
          heading: "从 OCI-Start 的文件行点分享",
          paragraphs: [
            "打开「OCI 对象存储」，选租户，点左侧的 `lab-files`。等右边文件加载出来，找到 `sample-file.txt`。把鼠标停在链条图标上，确认是分享操作。旁边的下载箭头只会把文件下载给你自己。"
          ],
          shot: {
            file: "oci-bucket-zh.png",
            caption: "左侧的桶保留「私有」，右侧只操作 sample-file.txt 这一行。"
          }
        },
        {
          id: "panel-share",
          heading: "确认弹窗里的文件名和一小时",
          paragraphs: [
            "这个版本的「创建分享链接」会给所选对象生成一小时只读授权。核对桶名和文件名再创建。需要十五分钟等其他时长时，用[控制台的过期时间](#permission)精确指定。两边操作选一遍即可。",
            "生成后马上复制，按上面的方式验证。若出现超时、结果不确定，先回桶里查刚才新增的 PAR，避免重复创建。提前结束分享也从[桶的授权列表](#revoke)处理。"
          ],
          shot: {
            file: "oci-share-zh.png",
            caption: "截图停在创建之前。弹窗会说明一小时和持有链接即可读取，生成的完整地址请自己妥善保存。"
          }
        }
      ]
    },
    en: {
      title: "Create an expiring download link for a private object in OCI",
      shortTitle: "Temporary download links",
      summary: "Share one file from a private bucket for an hour. Verify the scope, copy the URL, test without signing in and revoke the link early.",
      note: "A friend needs one file. Leave a note with the attendant, “Anyone with this address may collect this file until closing time.” Oracle calls this a pre-authenticated request, or PAR. The attendant checks the URL. A forwarded copy works too.",
      tags: ["Object Storage", "Expiring links", "PAR"],
      sections: [
        {
          id: "object",
          heading: "Start with a harmless test file",
          consolePath: ["Storage", "Object Storage", "Buckets", "Objects"],
          paragraphs: [
            "Select the region and compartment in the Console. Open private bucket `lab-files`. If needed, [create a private bucket](./private-bucket.html) and upload `sample-file.txt` containing harmless text. A second object, `notes.txt`, should stay private."
          ],
          steps: [
            "Check the complete case-sensitive name in Objects. `reports/sample-file.txt` and `sample-file.txt` refer to different objects.",
            "Open the object’s action menu and select `Create pre-authenticated request`. If unavailable, check permission to manage PARs and read the object. Keep the bucket private."
          ],
          shot: {
            file: "par-menu.png",
            caption: "Open the menu for one object. The lab uses a different filename. Match your full object name."
          }
        },
        {
          id: "permission",
          heading: "Limit access to a single file",
          paragraphs: [
            "Choose a recognizable request name such as `sample-read-1h`. It helps you find the request later. Three settings determine what it grants."
          ],
          steps: [
            "**Choose Object.** Confirm `sample-file.txt` below it. Bucket covers the entire bucket. Objects with prefix can match many keys.",
            "**Select Permit object reads.** Downloading needs no write access. Avoid replacing the same key with sensitive content while the link is live.",
            "**Choose a future expiry in UTC.** For a link created at 15:20 in Beijing and expiring at 16:20, set 08:20 UTC that day. Check the date near midnight."
          ],
          shot: {
            file: "par-object.png",
            caption: "Check 2 for Object, 3 for the key, 4 for reads and 5 for UTC expiry. Calculate a fresh date and time."
          },
          callout: {
            type: "warn",
            title: "An hour allows repeated downloads",
            text: "The link verifies no recipient identity and can be reused. Use an authenticated delivery channel for personal information, credentials and internal backups."
          }
        },
        {
          id: "test",
          heading: "Copy the full URL before closing",
          paragraphs: [
            "The creation dialog shows the full URL once. Copy it somewhere secure and record the bucket, object, request name and expiry separately. The listing retains the request record but cannot retrieve that full URL for you."
          ],
          steps: [
            "Paste the intact URL into a private window signed out of Oracle. Text may display inline. Compare its contents or download it and check the size.",
            "Verify the bucket remains private and the target is a single file. Deliver privately with an expiry and time zone. Previews, screenshots and logs may retain URLs. Keep them out of public tickets."
          ]
        },
        {
          id: "revoke",
          heading: "Revoke a link sent to the wrong person",
          paragraphs: [
            "Open `Pre-authenticated requests` on the bucket. Identify the grant by name, target and expiry. Choose `Delete pre-authenticated request` from that row. Confirm the request is selected. The object stays in the bucket.",
            "Close private windows and try the original URL in a new private session. A fresh fetch should fail while the object remains visible to you in the Console. Previously downloaded copies cannot be recalled."
          ],
          list: [
            "**Wrong expiry or lost URL.** A PAR cannot be edited. Revoke the old grant and create a correctly scoped one.",
            "**Broken before expiry.** Check for a truncated URL, a missing object or lost permissions for the creator. Share only redacted errors with the administrator."
          ]
        },
        {
          id: "oci-start",
          heading: "Share from the object row in OCI-Start",
          paragraphs: [
            "Open OCI Object Storage, choose the tenancy and select `lab-files` on the left. Locate `sample-file.txt`. Hover over the chain icon to verify Share. The nearby download arrow retrieves a copy for you."
          ],
          shot: {
            file: "oci-bucket-en.png",
            caption: "Keep the bucket private and select the chain icon on the sample-file.txt row."
          }
        },
        {
          id: "panel-share",
          heading: "Confirm the file and one-hour lifetime",
          paragraphs: [
            "This version creates a one-hour read link for the selected object. Confirm both names before submitting. For a different lifetime, such as fifteen minutes, use the [Console expiry](#permission) instead. Create the grant through one interface only.",
            "Copy and test the result promptly. If creation times out, check the bucket’s PAR list before trying again to avoid duplicate grants. Use the [same list to revoke early](#revoke)."
          ],
          shot: {
            file: "oci-share-en.png",
            caption: "The dialog shows the one-hour lifetime and bearer access before creation. Keep the resulting URL private."
          }
        }
      ]
    }
  },
  {
    id: "instance-event-email",
    num: "41",
    published: "2026-12-14",
    stage: "ops",
    readMin: 8,
    cover: "rule",
    docs: [
      { zh: "创建通知主题", en: "Create a notification topic", url: "https://docs.oracle.com/en-us/iaas/Content/Notification/Tasks/create-topic.htm" },
      { zh: "订阅和确认邮箱", en: "Create and confirm an email subscription", url: "https://docs.oracle.com/en-us/iaas/Content/Notification/Tasks/create-subscription-basic.htm" },
      { zh: "向主题发送消息", en: "Publish a message to a topic", url: "https://docs.oracle.com/en-us/iaas/Content/Notification/Tasks/publishingmessages.htm" },
      { zh: "创建事件规则并选择动作", en: "Create an Events rule and action", url: "https://docs.oracle.com/en-us/iaas/Content/Events/Task/create-events-rule.htm" },
      { zh: "计算实例的事件类型", en: "Compute event types", url: "https://docs.oracle.com/en-us/iaas/Content/Events/Reference/eventsproducers.htm" },
      { zh: "事件与通知操作示例", en: "Events and Notifications walkthrough", url: "https://docs.oracle.com/en-us/iaas/Content/Events/Concepts/eventsgetstarted.htm" }
    ],
    zh: {
      title: "如何设置甲骨文实例开机、关机、删除邮件通知？",
      shortTitle: "实例变动邮件通知",
      summary: "创建通知主题、确认邮箱，再把计算实例的动作和终止事件接进来。先发测试消息，再验证真实事件，排查为什么只收到第一封。",
      note: "「我明明收到过确认邮件，怎么机器关了却没消息？」这里有三个分工。Events 负责挑出要报告的事件，Topic 像一份收件名单，Subscription 把你的邮箱登记到名单里。确认邮件只办完了登记。还得告诉 Events，哪种消息应该送到这份名单。",
      tags: ["邮件通知", "Events", "ONS"],
      sections: [
        {
          id: "topic",
          heading: "在实例所在区域建一个通知主题",
          consolePath: ["可观测性和管理", "通知", "主题"],
          paragraphs: [
            "假设测试机在东京。先从实例详情抄下区域、区间和 OCID，再把控制台切到东京。本文把主题和规则放在同一区域，便于核对。其他区域的实例要另外检查当地规则。"
          ],
          steps: [
            "搜索 `Notifications`，打开 Topics，选好区间，点 `Create topic`。名称用 `vm-changes`。如已重名，改成自己认得的名称，后面保持一致。",
            "创建后点进主题，记录 Topic OCID。多个管理员协作时，把接收人和用途写进内部值班记录，描述里别放敏感信息。"
          ],
          shot: {
            file: "ons-topic.png",
            caption: "在 Topics 页创建主题。若菜单位置不同，直接搜 Notifications。"
          }
        },
        {
          id: "email",
          heading: "让收件人亲自确认订阅",
          paragraphs: [
            "在 `vm-changes` 详情页点 `Create subscription`，协议选 `Email`。示例用 `ops@example.com`，你需要填能打开、经授权接收运维通知的邮箱。"
          ],
          steps: [
            "创建后先看到 `Pending`。收件人打开 OCI 发来的确认邮件，核对主题和订阅请求，再点确认链接。",
            "回控制台刷新，等订阅变成 `Active`。一直等不到，先查邮箱拼写、垃圾邮件和企业邮箱隔离区。确认链接有效期为三天，过期后重新请求确认。"
          ],
          shot: {
            file: "ons-subscription.png",
            caption: "从主题详情创建订阅。官方图中的 Test-Topic 对应本文的 vm-changes。"
          }
        },
        {
          id: "delivery",
          heading: "先发一封不需要关机的测试邮件",
          paragraphs: [
            "选一个只含测试收件人的主题，先检查有没有其他会自动执行操作的订阅。在主题操作菜单中选 `Publish message`，标题写 `vm-changes mail test`，内容写当前时间。收件箱能找到这段文字，才说明主题到邮箱这一段能通。",
            "这封测试信绕过了事件规则。它能到，下一步再去设置「谁负责投递实例消息」。"
          ],
          shot: {
            file: "ons-active.png",
            caption: "检查的是 Email 订阅本身的 ACTIVE 状态。只看到主题 Active 还不够。"
          }
        },
        {
          id: "rule",
          heading: "开机和新建实例，选的事件不同",
          consolePath: ["可观测性和管理", "事件服务", "规则", "创建规则"],
          paragraphs: [
            "搜索 `Events Service`，选能覆盖测试机的区间，新建规则 `vm-changes-mail`。条件选择 `Event Type`，服务选 `Compute`。先用结束事件，免得开始和结束各收到一封。"
          ],
          steps: [
            "**已有实例开机、关机**选 `Instance Action End`，事件名尾部是 `instanceaction.end`。它也可能包含重启等动作，收到邮件要看详情。",
            "**删除实例**选 `Terminate Instance End`，尾部是 `terminateinstance.end`。若还关心创建新机器，再加 `Launch Instance End`。不同控制台版本的词序可能不同。",
            "在 Actions 里选 `Notifications`，核对主题所在区间并选 `vm-changes`。检查规则预览和启用状态，保存。只想看一台时，按可用的资源 ID 属性或标签缩小范围，再验证匹配结果。"
          ],
          shot: {
            file: "vm-events-rule.png",
            caption: "上框选事件，下框选通知主题。旧版实验勾的是新建和终止的开始、结束，原机开关还要选 Instance Action End。"
          }
        },
        {
          id: "verify",
          heading: "收到哪一封，能证明哪一步？",
          paragraphs: [
            "等下一次已安排的非生产实例操作，或用已有事件样例验证规则。记录动作时间，核对邮件里的事件类型、资源编号和区域。样例匹配只能验证条件，实际投递仍要等一次真实事件。"
          ],
          comparison: {
            textColumns: true,
            caption: "按最后一次成功的位置排查",
            headings: [
              "收到的内容",
              "已经确认",
              "接下来查什么"
            ],
            rows: [
              [
                "只有订阅确认信",
                "地址能收到确认请求",
                "订阅是否 Active，手动消息能否到达"
              ],
              [
                "能收到手动测试信",
                "主题能投给邮箱",
                "规则区域、区间、事件类型、启用状态和目标主题"
              ],
              [
                "收到 Instance Action End",
                "一条动作事件命中规则",
                "用实例 OCID 和时间查审计里的具体参数"
              ]
            ]
          },
          callout: {
            type: "warn",
            title: "别用删除实例来测试",
            text: "也别为了收邮件关掉正在提供服务的 A1，它可能暂时[无法再次开机](./arm-start-capacity.html)。云端事件覆盖特定操作，网站进程自己退出仍需要独立的可用性监控。"
          }
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 检查 ONS 主题和邮箱",
          paragraphs: [
            "进入「OCI 安全与事件 → ONS 通知主题」。ONS 是这里对通知服务的简称。选对账号和区域，找到 `vm-changes`。如果前面已经创建，就复用它，别再给同一邮箱加第二份订阅。",
            "第一次在面板操作时，新建主题、点「新增订阅」、选 EMAIL，完成邮箱确认后再刷新。看到 `EMAIL · ACTIVE`，可以用「发测试消息」验证投递。"
          ],
          shot: {
            file: "oci-notify-zh.png",
            caption: "左边是 vm-changes，右边是示例订阅和生效状态。发送前检查所有订阅目标。"
          }
        },
        {
          id: "panel-rule",
          heading: "打开实例事件模板，读一遍匹配条件",
          paragraphs: [
            "若控制台已经建好规则，跳过创建。否则切到「Events 云事件规则」，点「实例异常停机 / 终止 / 抢占中断」。名称改为 `vm-changes-mail`，绑定 `vm-changes`，检查「创建后立即启用」。",
            "模板还包括抢占中断。只要动作和终止两类时，可选自定义条件，核对下面两项。模板和自定义条件选一种即可。保存前检查规则所在区间和通知范围。"
          ],
          shot: {
            file: "oci-rule-zh.png",
            caption: "上框是模板的匹配条件，下框是接收通知的 Topic。请检查默认选中的主题名称。"
          },
          code: {
            label: "自定义条件示例，包含开关、重启等动作及终止",
            content: "{\n  \"eventType\": [\n    \"com.oraclecloud.computeapi.instanceaction.end\",\n    \"com.oraclecloud.computeapi.terminateinstance.end\"\n  ]\n}"
          }
        },
        {
          id: "panel-check",
          heading: "保存后看目标和状态",
          paragraphs: [
            "列表里找到 `vm-changes-mail`，确认目标指向 `vm-changes`、状态已启用。截图使用内置模板，条件有三项。自己用上面的自定义条件时会看到两项。",
            "下次邮件来了，按时间和实例编号去[审计日志查动作](./instance-stop-audit.html)，再判断是预定维护还是意外操作。"
          ],
          shot: {
            file: "oci-events-zh.png",
            caption: "一行里从左到右看规则名、事件条件、目标主题和启用状态。"
          }
        }
      ]
    },
    en: {
      title: "Get email for Oracle Cloud instance starts, stops and terminations",
      shortTitle: "Instance event emails",
      summary: "Connect a confirmed email subscription to Compute events. Test delivery, verify a real event and troubleshoot missing notifications.",
      note: "“I got the confirmation email. Why was there no message when the VM stopped?” Events selects what to report. A topic is a mailing list, and a subscription adds your address. Confirmation completes enrollment. You still have to tell Events which messages to send there.",
      tags: ["Email alerts", "Events", "Notifications"],
      sections: [
        {
          id: "topic",
          heading: "Create a topic in the VM’s region",
          consolePath: ["Observability & Management", "Notifications", "Topics"],
          paragraphs: [
            "Suppose the test VM is in Tokyo. Copy its region, compartment and OCID, then select Tokyo in the Console. Keep the topic and rule in the same region for this example. Review other regions separately."
          ],
          steps: [
            "Search for `Notifications`, open Topics, choose the compartment and select `Create topic`. Use `vm-changes` or another unique name and use it consistently.",
            "Open the created topic and record its OCID. Keep recipient and ownership details in your operations notes. Leave sensitive information out of descriptions."
          ],
          shot: {
            file: "ons-topic.png",
            caption: "Create the topic on the Topics page. Search for Notifications if the navigation differs."
          }
        },
        {
          id: "email",
          heading: "Have the recipient confirm the subscription",
          paragraphs: [
            "On `vm-changes` select `Create subscription` and choose `Email`. Replace `ops@example.com` with a reachable mailbox authorized to receive operations alerts."
          ],
          steps: [
            "The subscription starts in `Pending`. The recipient should verify the expected topic and subscription request in the OCI email before confirming.",
            "Refresh until the subscription shows `Active`. Check the spelling, spam folder and corporate quarantine if needed. Confirmation links last three days. Request another after expiry."
          ],
          shot: {
            file: "ons-subscription.png",
            caption: "Create a subscription from the topic. Test-Topic in the lab corresponds to vm-changes here."
          }
        },
        {
          id: "delivery",
          heading: "Test delivery without touching a VM",
          paragraphs: [
            "Use a topic with test recipients only. Check for subscriptions that could trigger automation before publishing. Choose `Publish message` from the topic actions. Use `vm-changes mail test` and the current time. Finding that exact text verifies the path from topic to inbox.",
            "A manual publication bypasses the event rule. Once it arrives, configure the rule that feeds instance changes into the topic."
          ],
          shot: {
            file: "ons-active.png",
            caption: "Check ACTIVE on the email subscription itself. An active topic alone does not prove enrollment."
          }
        },
        {
          id: "rule",
          heading: "Choose power actions separately from launches",
          consolePath: ["Observability & Management", "Events Service", "Rules", "Create rule"],
          paragraphs: [
            "Search for `Events Service` and select the compartment containing the test VM. Create `vm-changes-mail`. Choose `Event Type` and `Compute`. Start with end events to avoid a separate message when each operation begins."
          ],
          steps: [
            "For **starts and stops of existing VMs**, select `Instance Action End`, ending in `instanceaction.end`. It can cover resets and other actions, so inspect the event.",
            "For **termination**, select `Terminate Instance End`, ending in `terminateinstance.end`. Add `Launch Instance End` if you also care about new VMs. Console wording can vary.",
            "Under Actions select `Notifications`, the topic compartment and `vm-changes`. Review the rule and enable it. For a single VM, narrow the filter by a supported resource ID attribute or tag and verify the match."
          ],
          shot: {
            file: "vm-events-rule.png",
            caption: "Select events above and the topic below. The lab shows launch and termination begin/end pairs. Include Instance Action End for existing VMs."
          }
        },
        {
          id: "verify",
          heading: "Know what each message proves",
          paragraphs: [
            "Wait for a planned non-production action or validate the rule with a sample event. Record the time. Compare type, resource ID and region in the email. A sample tests filtering. A real event verifies delivery end to end."
          ],
          comparison: {
            textColumns: true,
            caption: "Trace the last successful step",
            headings: [
              "Received",
              "Confirmed",
              "Next check"
            ],
            rows: [
              [
                "Confirmation only",
                "The mailbox can receive the invitation.",
                "Check Active and publish a test message."
              ],
              [
                "Manual test",
                "The topic reaches the inbox.",
                "Verify rule region, compartment, types, status and topic."
              ],
              [
                "Instance Action End",
                "An action matched the rule.",
                "Use the VM ID and timestamp to inspect Audit parameters."
              ]
            ]
          },
          callout: {
            type: "warn",
            title: "Never terminate a VM for a test",
            text: "Avoid stopping a live A1 for a test. It may [fail to restart](./arm-start-capacity.html). Cloud events cover specific operations. Monitor application availability separately."
          }
        },
        {
          id: "oci-start",
          heading: "Inspect an ONS topic in OCI-Start",
          paragraphs: [
            "Open OCI Security and Events → ONS topics. ONS refers to the notification service. Select the account and region, then locate `vm-changes`. Reuse an existing topic and avoid subscribing the same mailbox twice.",
            "When starting in the panel, create the topic and add an EMAIL subscription. Confirm by email and refresh. Look for `EMAIL · ACTIVE` and use Send test message to verify delivery."
          ],
          shot: {
            file: "oci-notify-en.png",
            caption: "Check vm-changes and the active example subscriber. Review every target before sending a test."
          }
        },
        {
          id: "panel-rule",
          heading: "Read the conditions in the instance template",
          paragraphs: [
            "Skip creation if the rule already exists. Otherwise open Events and choose Instance Stop / Terminate / Preemption. Name the rule `vm-changes-mail`, select `vm-changes` and check that it will be enabled on creation.",
            "The template also covers preemption. To keep only actions and termination, use the custom condition below. Choose either the template or a custom rule. Confirm scope and notification recipients before saving."
          ],
          shot: {
            file: "oci-rule-en.png",
            caption: "Review the template condition and selected topic. Verify the preselected destination."
          },
          code: {
            label: "Custom condition for instance actions and termination",
            content: "{\n  \"eventType\": [\n    \"com.oraclecloud.computeapi.instanceaction.end\",\n    \"com.oraclecloud.computeapi.terminateinstance.end\"\n  ]\n}"
          }
        },
        {
          id: "panel-check",
          heading: "Check the destination and enabled state",
          paragraphs: [
            "Find `vm-changes-mail` and verify it targets `vm-changes` and is enabled. The screenshot uses the built-in template with three entries. The custom condition above has two.",
            "When the next email arrives, use the time and instance ID to [check the action in Audit](./instance-stop-audit.html) before deciding whether it was scheduled maintenance."
          ],
          shot: {
            file: "oci-events-en.png",
            caption: "Read across the row for rule name, event conditions, destination topic and enabled status."
          }
        }
      ]
    }
  }
);
