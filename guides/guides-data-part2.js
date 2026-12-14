/* OCI-Start guides 07–11 */
window.OCI_GUIDES = window.OCI_GUIDES || [];

window.OCI_GUIDES.push(
  {
    id: "domain-security-alerts",
    num: "07",
    published: "2026-12-13",
    stage: "security",
    readMin: 3,
    docs: [
      { zh: "电子邮件通知", en: "About Email Notifications", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/notifications/about-notifications-concepts.htm" },
      { zh: "选择通知事件", en: "Selecting Notifications", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/notifications/select-notifications.htm" },
      { zh: "通知投递状态报告", en: "Notification Delivery Status Report", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/reports/notifications.htm" }
    ],
    zh: {
      title: "OCI 改了密码却没收到邮件？检查身份域通知",
      shortTitle: "身份域邮件通知",
      summary: "核对密码变更、账号锁定和陌生设备登录提醒。用投递报告查邮件发给了谁、有没有送达。",
      note: "用户自己改密码，通知会发给这个用户。管理员不会自动收到一份副本。排查前先记下操作时间、用户邮箱和登录时选择的身份域，方便后面查记录。",
      tags: ["邮件提醒", "身份域", "投递报告"],
      sections: [
        {
          id: "where-to-enable",
          heading: "先看域内是否允许发信",
          consolePath: ["身份与安全", "域", "目标身份域", "通知"],
          paragraphs: [
            "请身份域管理员或安全管理员打开对应的域。在顶部标签里找「通知」（Notifications），窄屏下可能需要向右滚动。这里有两处值得先看。"
          ],
          list: [
            "「常规通知」里的全域通知开关应为 Enabled。核对发件地址和验证状态。沿用已验证的默认地址即可。",
            "「收件人」里的 Limited recipients list 用于测试。若它仍处于开启状态，邮件会受测试名单限制。确认测试结束后再取消限制并保存。"
          ],
          shot: {
            file: "domain-security-alerts-domains.png",
            caption: "在左栏选 Identity & Security，再点 Identity 下的 Domains。打开目标用户所在的身份域，进入 Notifications。"
          }
        },
        {
          id: "key-events",
          heading: "在最终用户通知里选对事件",
          paragraphs: [
            "点「编辑通知」，展开「最终用户通知」（End user notifications）。如果看到的是旧版页面，在 Configure 标签下展开同名分组。"
          ],
          list: [
            "用户知道旧密码，主动改密，检查 Password change。用户走找回流程，检查发送重置链接的 Password recovery 和重置成功后的 Password reset。",
            "想在主邮箱被更改时收到提醒，检查 Primary email update。这类通知会发到原来的主邮箱。",
            "需要关注陌生设备或登录失败导致的锁定时，查找 New device sign in 和 User account locked。"
          ],
          steps: [
            "保留其他业务需要的选项，打开所需事件，点「保存更改」并确认。",
            "让一个测试用户正常修改自己的密码，记下时间。用该用户的邮箱查收一次改密通知。"
          ],
          shot: {
            file: "domain-security-alerts-edit.jpg",
            caption: "图中 Notifications 页的全域开关为 Enabled，Limited recipients list 为 No。点左侧的 Edit notifications，再展开 End user notifications 查找具体事件。"
          }
        },
        {
          id: "audit-and-panel",
          heading: "用投递报告定位问题",
          consolePath: ["目标身份域", "报告", "通知投递状态", "查看报告"],
          paragraphs: [
            "请有报告权限的管理员进入「报告」（Reporting），找到 Notification Delivery Status，点 View report。按收件地址筛选最近 14 天的记录，对照时间和描述。"
          ],
          list: [
            "查不到记录时，重新核对域、事件类型和实际收件人。通过公司单点登录改的密码，还要查公司身份服务的通知。",
            "状态为 Delivered 时，核对收件地址，再去垃圾邮件、归档和企业邮件隔离区查找。",
            "如果收到自己没有触发的改密通知，直接从平时使用的控制台入口登录，联系管理员按通知时间查 Audit Log 并尽快保护账号。"
          ]
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 对照审计记录和测试名单",
          consolePath: ["OCI-Start", "OCI 租户管理", "审计日志"],
          paragraphs: [
            "从租户的「…」菜单打开「审计日志」，按 UTC 日期查询。对照邮件时间，检查记录里的用户名、来源 IP 和事件类型。要核实邮件是否送达，仍需查看控制台的投递报告。",
            "如果怀疑通知被限制在测试名单内，有域安全管理权限的管理员可从同一菜单进入「用户管理 → 通知收件人」核对地址。"
          ],
          callout: {
            type: "warn",
            title: "更改收件人会开启测试模式",
            text: "当前版本在保存收件人变更时会启用身份域的测试模式，可能影响其他用户收信。仅排查时只查看名单。测试完成后，回到 OCI 控制台取消 Limited recipients list 并保存。"
          }
        }
      ]
    },
    en: {
      title: "Missing a password change email from OCI?",
      shortTitle: "Identity domain email",
      summary: "Check alerts for password changes, account locks and unfamiliar devices. Use the delivery report to trace a missing message.",
      note: "When a user changes a password, the email goes to that user. Administrators don’t automatically get a copy. Record the time, the user’s email address and the identity domain they used to sign in.",
      tags: ["Email alerts", "Identity domains", "Delivery status"],
      sections: [
        {
          id: "where-to-enable",
          heading: "Check whether the domain can send email",
          consolePath: ["Identity & Security", "Domains", "Your domain", "Notifications"],
          paragraphs: [
            "Ask an identity domain administrator or security administrator to open the domain. Find the Notifications tab, scrolling right on narrow screens, and check two settings."
          ],
          list: [
            "Under General notifications, look for Enabled on the domain-wide switch. Check the sender address and verification status. You can keep the verified default sender.",
            "Under Recipients, check Limited recipients list. When enabled, it restricts delivery to test recipients. Once testing is complete, clear the option and save."
          ],
          shot: {
            file: "domain-security-alerts-domains.png",
            caption: "Choose Identity & Security in the left menu, then Domains under Identity. Open the domain that contains the user and select Notifications."
          }
        },
        {
          id: "key-events",
          heading: "Choose the matching end-user event",
          paragraphs: [
            "Select Edit notifications and expand End user notifications. In the older layout, expand the same group on the Configure tab."
          ],
          list: [
            "For a user who knows their password and changes it, check Password change. For a forgotten password, Password recovery sends the reset link and Password reset confirms completion.",
            "To alert a user when their primary address changes, check Primary email update. The message goes to the previous primary address.",
            "For unfamiliar sign-ins and lockouts after failed attempts, look for New device sign in and User account locked."
          ],
          steps: [
            "Enable the events you need, leaving unrelated settings intact. Select Save changes and confirm.",
            "Have a test user change their password normally. Note the time and check that user’s inbox for the confirmation."
          ],
          shot: {
            file: "domain-security-alerts-edit.jpg",
            caption: "The Notifications tab shows Enabled for all users and No for Limited recipients list. Select Edit notifications on the left, then expand End user notifications to find the event."
          }
        },
        {
          id: "audit-and-panel",
          heading: "Trace the email in the delivery report",
          consolePath: ["Your domain", "Reporting", "Notification Delivery Status", "View report"],
          paragraphs: [
            "Ask an administrator with reporting access to open Notification Delivery Status under Reporting. Filter the last 14 days by recipient address, then match the time and description."
          ],
          list: [
            "If the event is missing, check the domain, event type and intended recipient. For a password changed through corporate single sign-on, check with your identity provider.",
            "If the status is Delivered, verify the destination address, then check spam, archived mail and any corporate quarantine.",
            "If you receive a password change alert you didn’t initiate, open the Console through your usual sign-in page. Contact your administrator to check the Audit Log around that time and secure the account."
          ]
        },
        {
          id: "oci-start",
          heading: "Cross-check audit events and test recipients in OCI-Start",
          consolePath: ["OCI-Start", "OCI Tenants", "Audit logs"],
          paragraphs: [
            "Select Audit logs from the tenant’s … menu and search by UTC date. Match the time of the message to the username, source IP and event type. Use the Console delivery report to verify email delivery.",
            "If you suspect a restricted test list, an administrator with domain security permissions can open User management → Recipients from the same tenant menu to review the addresses."
          ],
          callout: {
            type: "warn",
            title: "Changing recipients enables test mode",
            text: "Saving changes to this list enables test mode in the identity domain and may interrupt delivery to other users. For diagnosis, just inspect the list. After testing, clear Limited recipients list in the OCI Console and save."
          }
        }
      ]
    }
  },
  {
    id: "instance-init-checklist",
    num: "08",
    published: "2026-12-13",
    stage: "ops",
    readMin: 4,
    docs: [
      { zh: "管理 Linux 实例密钥对", en: "Managing Key Pairs on Linux Instances", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/managingkeypairs.htm" },
      { zh: "连接 Linux 实例", en: "Connecting to a Linux Instance", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/connect-to-linux-instance.htm" }
    ],
    zh: {
      title: "新建 Linux 实例后，第一次 SSH 怎么连？",
      shortTitle: "第一次 SSH 登录",
      summary: "在创建页保存 SSH 私钥，从主网卡找到公网地址。用一条命令登录，分清连接超时和密钥被拒。",
      note: "开机页上有两个下载按钮。以后每次从电脑登录，要用的是「下载私钥」保存的文件。只有公钥，或只有调用 OCI API 的 PEM 文件，都没法完成这次登录。",
      tags: ["SSH", "Oracle Linux", "Ubuntu"],
      sections: [
        {
          id: "before-create",
          heading: "创建实例时，把私钥留在自己电脑上",
          consolePath: ["计算", "实例", "创建实例", "添加 SSH 密钥"],
          paragraphs: [
            "选好镜像和规格后，记下镜像名称。想直接从家里连，实例要在公共子网里，主网卡要有公网 IP。私有子网里的机器可以走堡垒机或 VPN。"
          ],
          list: [
            "**第一次配密钥**就选「为我生成密钥对」，点 Download private key。确认文件已下载，再提交创建。OCI 不保留这把私钥，关掉页面后无法补下。",
            "**已经有 SSH 密钥**就选上传或粘贴公钥。比如本机有一对 `id_ed25519` 和 `id_ed25519.pub`，只把带 `.pub` 的那份交给控制台。"
          ],
          shot: {
            file: "instance-init-checklist-networking-keys.png",
            caption: "在 Networking 页下方找到 Add SSH keys。选中箭头所指的 Generate a key pair for me，再点红框里的 Download private key 保存私钥。"
          }
        },
        {
          id: "public-address",
          heading: "确认你要连的是哪个地址",
          consolePath: ["计算", "实例", "实例名称", "网络", "主 VNIC"],
          paragraphs: [
            "等状态变为 Running，在 Networking 页复制 **Public IPv4 address**。下面一行的 10 开头地址只在有私网路由时才用得上。公网一栏为空时，先确认子网允许分配公网 IP。",
            "检查该子网的互联网网关路由，再确认安全列表或网络安全组允许你的公网出口 IP 访问 TCP 22。若只给自己用，来源可限定为这个地址加 `/32`。"
          ],
          shot: {
            file: "instance-init-checklist-ip.png",
            caption: "主网卡同时列出了公网和私网地址。图中的 10.0.0.107 是私网地址。"
          }
        },
        {
          id: "first-ssh",
          heading: "在本机终端发起连接",
          paragraphs: [
            "以下命令适用于 macOS 和 Linux。把文件路径和示例地址换成自己的。Oracle Linux 用 `opc`，Ubuntu 用 `ubuntu`。首次连接时，通过可信渠道核对主机指纹，确认后再接受。"
          ],
          code: {
            label: "在自己的电脑上执行，以 Oracle Linux 为例",
            content: `chmod 400 ~/Downloads/my-vm.key
ssh -o IdentitiesOnly=yes -i ~/Downloads/my-vm.key opc@192.0.2.10`
          },
          list: [
            "**Connection timed out** 通常说明连接还没到登录这一步。检查 IP、路由、22 端口规则和系统防火墙。",
            "**Permission denied (publickey)** 说明 SSH 服务已经回应。先对照镜像检查用户名，再确认 `-i` 指向配套私钥。"
          ]
        },
        {
          id: "system-checks",
          heading: "登录后先认一下机器，再做更新",
          paragraphs: [
            "执行下面几条只读命令。核对登录用户和系统版本，确认时间已同步，再看根分区还剩多少空间。"
          ],
          code: {
            label: "在实例里执行",
            content: `whoami
cat /etc/os-release
timedatectl status
df -h /`
          },
          callout: {
            type: "tip",
            title: "先保留这条连接",
            text: "Ubuntu 可用 `sudo apt update && sudo apt upgrade`，Oracle Linux 8 及以上可用 `sudo dnf upgrade`。更新前看清软件包清单。如果还改了 SSH 或防火墙设置，另开一个终端验证能登录，再退出原会话。"
          }
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 里查地址、开终端",
          paragraphs: [
            "租户接入后，在「OCI 实例列表」按租户和区域查找这台机器，点公网 IPv4 就能复制地址。实例只允许密钥登录时，继续在本机用上面的 SSH 命令。",
            "已有密码登录权限的账号，可以在实例操作里选「SSH 连接」，核对主机、用户名和端口，输入系统登录密码。连接成功后，打开「文件传输」即可上传、下载文件。私钥内容不能填进密码框。"
          ]
        }
      ]
    },
    en: {
      title: "Your first SSH login to an OCI Linux instance",
      shortTitle: "First SSH login",
      summary: "Save the private key, find the public address and connect. The error message tells you whether to check networking or authentication.",
      note: "The launch form has two download buttons. Keep the file from Download private key for SSH. A public key alone or the PEM used to sign OCI API calls won’t get you into this VM.",
      tags: ["SSH", "Oracle Linux", "Ubuntu"],
      sections: [
        {
          id: "before-create",
          heading: "Save the private key before you launch",
          consolePath: ["Compute", "Instances", "Create instance", "Add SSH keys"],
          paragraphs: [
            "Note which image you select. To connect directly from home you need a public subnet and a public IP on the primary network interface. Use a bastion or VPN for a private subnet."
          ],
          list: [
            "**New key pair** — Select Generate a key pair for me and click Download private key. Check that the file arrived before creating the VM. OCI doesn’t retain a copy for later download.",
            "**Existing key pair** — Upload or paste the public key. If you have `id_ed25519` and `id_ed25519.pub`, only the file ending in `.pub` goes to OCI."
          ],
          shot: {
            file: "instance-init-checklist-networking-keys.png",
            caption: "Under Networking, find Add SSH keys. Choose Generate a key pair for me at the arrow, then select the highlighted Download private key button."
          }
        },
        {
          id: "public-address",
          heading: "Find the address you can reach from home",
          consolePath: ["Compute", "Instances", "Your instance", "Networking", "Primary VNIC"],
          paragraphs: [
            "Wait for Running, then copy **Public IPv4 address**. The address beginning with 10 on the next line requires private routing. If the public field is empty, check whether the subnet permits public IPs.",
            "Check for a route to the internet gateway. A security list or network security group must allow TCP port 22 from your public IP. For individual access, use your address followed by `/32`."
          ],
          shot: {
            file: "instance-init-checklist-ip.png",
            caption: "The primary VNIC lists both addresses. Here 10.0.0.107 is the private one."
          }
        },
        {
          id: "first-ssh",
          heading: "Connect from your own terminal",
          paragraphs: [
            "On macOS or Linux, substitute your private key path and public IP. Use `opc` for Oracle Linux and `ubuntu` for Ubuntu. On first contact, verify the host fingerprint through a trusted channel before accepting it."
          ],
          code: {
            label: "On your computer, for an Oracle Linux VM",
            content: `chmod 400 ~/Downloads/my-vm.key
ssh -o IdentitiesOnly=yes -i ~/Downloads/my-vm.key opc@192.0.2.10`
          },
          list: [
            "**Connection timed out** usually means authentication hasn’t started. Check the IP, route, port 22 rules and host firewall.",
            "**Permission denied (publickey)** means the SSH server responded. Check the image’s username and confirm that `-i` points to the matching private key."
          ]
        },
        {
          id: "system-checks",
          heading: "Check the host before updating packages",
          paragraphs: [
            "These read-only commands show the current user, distribution, clock sync status and free space on the root filesystem."
          ],
          code: {
            label: "On the VM",
            content: `whoami
cat /etc/os-release
timedatectl status
df -h /`
          },
          callout: {
            type: "tip",
            title: "Keep your first session open",
            text: "Review the proposed updates with `sudo apt update && sudo apt upgrade` on Ubuntu or `sudo dnf upgrade` on Oracle Linux 8 and later. After changing SSH or firewall settings, verify a second login before closing the original session."
          }
        },
        {
          id: "oci-start",
          heading: "Find the IP and open a terminal in OCI-Start",
          paragraphs: [
            "After importing the tenancy, open OCI Instances, filter by tenant and region and click the public IPv4 to copy it. On a key-only VM, keep using the local SSH command above.",
            "If the account already supports password login, choose SSH connection from the instance actions. Check the host, username and port, then enter the OS password. Once connected, open the file transfer panel for uploads and downloads. Keep private keys out of the password field."
          ]
        }
      ]
    }
  },
  {
    id: "vcn-firewall-ports",
    num: "09",
    published: "2026-12-13",
    stage: "ops",
    readMin: 5,
    docs: [
      { zh: "安全列表", en: "Security Lists", url: "https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/securitylists.htm" },
      { zh: "安全规则", en: "Security Rules", url: "https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/securityrules.htm" }
    ],
    zh: {
      title: "网站在实例里能打开，公网却超时，怎么查？",
      shortTitle: "安全列表与端口放行",
      summary: "以 HTTP 的 80 端口为例，查清服务监听在哪个地址、子网用了哪张安全列表，以及系统防火墙是否允许访问。",
      note: "能 SSH 登录，只能说明 22 端口可达。排查网站时，用同一个端口做两次测试，一次在实例里，一次在自己的电脑上。两次的结果往往能省掉好几轮改规则。",
      tags: ["安全列表", "TCP 80", "firewalld"],
      sections: [
        {
          id: "two-layers",
          heading: "在实例内确认 80 端口有人接",
          paragraphs: [
            "假设这台 Linux 实例直接对外提供 HTTP 服务，没有前置负载均衡器。先在 SSH 终端执行下面两条命令。"
          ],
          code: {
            label: "查看监听地址和本机 HTTP 响应",
            content: `sudo ss -lntp 'sport = :80'
curl -I --connect-timeout 5 http://127.0.0.1/`
          },
          list: [
            "查不到监听记录，先检查 Web 服务是否启动、端口是否写对。",
            "只看到 `127.0.0.1:80`，服务仅接受本机请求。公开站点应监听网卡的私网地址或 `0.0.0.0:80`。如果只监听私网地址，测试命令里也要换成它。",
            "能收到 HTTP 状态码说明该地址有服务响应。即便是 404，也可以先把端口连通和网站内容分开查。"
          ]
        },
        {
          id: "find-list",
          heading: "从实例找到实际生效的安全列表",
          consolePath: ["计算", "实例", "实例名称", "网络", "主 VNIC", "子网", "安全"],
          paragraphs: [
            "在主网卡下确认公网 IPv4 地址和通往互联网网关的路由，再点子网名称。打开 Security 页，点列表中已关联的安全列表名称。一个子网可以关联多张表，名称不一定带 Default。",
            "安全列表的规则会影响关联子网里的所有网卡。如果只想给一台机器开端口，可将规则加到只绑定这张网卡的网络安全组（NSG）。两处的允许规则合并生效，已有的宽泛规则仍然有效。"
          ],
          shot: {
            file: "vcn-firewall-ports-subnet.png",
            caption: "在子网的 Security 页点击已有安全列表的蓝色名称。Add Security List 是给子网再关联一张表。"
          }
        },
        {
          id: "cloud-security-list",
          heading: "添加一条入站规则，80 填在目标端口",
          consolePath: ["安全列表", "入站规则", "添加入站规则"],
          steps: [
            "保持 Stateless 关闭，使用有状态规则。源类型选 CIDR。",
            "仅供自己测试，Source CIDR 填自己的公网出口地址加 `/32`。确实要公开 HTTP 网站时，才使用图里的 `0.0.0.0/0`。",
            "协议选 TCP，Source Port Range 留空，Destination Port Range 填 `80`，点 Add Ingress Rules 保存。[HTTPS](./https-auto-renew.html) 用 `443`，需要有对应的 TLS 服务监听。"
          ],
          shot: {
            file: "vcn-firewall-ports-ingress.png",
            caption: "公开 HTTP 站点的示例。浏览器会临时选择源端口，右侧的目标端口才是服务器的 80。"
          }
        },
        {
          id: "os-firewall",
          heading: "检查系统防火墙，再从外部试一次",
          paragraphs: [
            "在 Oracle Linux 上先用 `sudo firewall-cmd --get-active-zones` 找到网卡所在区域。下面只适用于该区域为 `public`、已运行 firewalld 且计划公开 HTTP 的主机。临时规则十分钟后自动失效。"
          ],
          code: {
            label: "在实例上临时允许 HTTP",
            content: `sudo firewall-cmd --zone=public --list-all
sudo firewall-cmd --zone=public --add-service=http --timeout=10m`
          },
          list: [
            "回到本机执行 `curl -I --connect-timeout 5 http://192.0.2.10/`，把地址换成实例的公网 IPv4。拿到响应后再试域名，单独排查 DNS 和虚拟主机配置。",
            "确认需要长期开放时，执行 `sudo firewall-cmd --permanent --zone=public --add-service=http`。永久配置在下次重载或重启后生效。重载前核对永久配置中保留了 SSH 访问。",
            "Ubuntu 可先用 `sudo iptables -S INPUT` 或 `sudo nft list ruleset` 查看当前规则。保留已有管理和存储访问规则，按实际规则顺序排查。"
          ]
        },
        {
          id: "oci-start",
          heading: "用 OCI-Start 复查云端路径",
          paragraphs: [
            "在「OCI 运维工具 → 网络路径诊断」选好租户和区域，填写源 IP 和目标网卡 OCID，协议选 TCP、目的端口填 80。运行诊断，查看哪一跳提示缺少路由或入站规则。路径可达时，仍要用浏览器或 curl 验证服务。",
            "需要调整规则时，从「租户区域列表」打开对应区域的「安全规则 → 入站规则」。确认对应目标子网后再添加规则。80 和 443 要分两条填，端口留空会放行全部端口。系统防火墙仍在实例内维护。"
          ]
        }
      ]
    },
    en: {
      title: "Why does my site work on the VM but time out in a browser?",
      shortTitle: "Security lists and web ports",
      summary: "Trace HTTP on port 80 from the listening process through the subnet’s security list and the host firewall.",
      note: "An SSH login proves that you can reach port 22. For a website, test the same HTTP port twice, once from the instance and once from your computer. The difference helps narrow the search.",
      tags: ["Security lists", "TCP 80", "firewalld"],
      sections: [
        {
          id: "two-layers",
          heading: "Check what is listening on port 80",
          paragraphs: [
            "This example uses a Linux VM serving HTTP directly, without a load balancer. Start in an SSH session."
          ],
          code: {
            label: "Check the listener and local HTTP response",
            content: `sudo ss -lntp 'sport = :80'
curl -I --connect-timeout 5 http://127.0.0.1/`
          },
          list: [
            "No listener? Check that the web server is running and configured for this port.",
            "Only `127.0.0.1:80`? The process accepts local traffic only. For a public site, bind to the private interface address or `0.0.0.0:80`. If bound only to the private IP, use that IP in the local test too.",
            "Any HTTP status confirms a response on that address. Even a 404 helps separate connectivity from content problems."
          ]
        },
        {
          id: "find-list",
          heading: "Follow the subnet link to the active security list",
          consolePath: ["Compute", "Instances", "Your instance", "Networking", "Primary VNIC", "Subnet", "Security"],
          paragraphs: [
            "Check the public IPv4 address and route to an internet gateway, then select the subnet name. On the Security tab, open an attached list. A subnet can have several lists and their names may vary.",
            "A security list applies to every VNIC in the associated subnets. To target just this VNIC, use a dedicated network security group (NSG). Allow rules from both sources apply together, so check for broader rules already in place."
          ],
          shot: {
            file: "vcn-firewall-ports-subnet.png",
            caption: "Select the linked list name under Security. Add Security List associates another list with this subnet."
          }
        },
        {
          id: "cloud-security-list",
          heading: "Add an ingress rule with destination port 80",
          consolePath: ["Security list", "Ingress rules", "Add ingress rules"],
          steps: [
            "Leave Stateless off to track responses. Choose CIDR as the source type.",
            "For a personal test use your public IP followed by `/32` in Source CIDR. Use the pictured `0.0.0.0/0` only for a publicly accessible HTTP site.",
            "Choose TCP. Leave Source Port Range empty, enter `80` in Destination Port Range and select Add Ingress Rules. [HTTPS](./https-auto-renew.html) requires a TLS listener and port `443`."
          ],
          shot: {
            file: "vcn-firewall-ports-ingress.png",
            caption: "A public HTTP example. The browser picks a temporary source port. The destination field on the right holds the server’s port 80."
          }
        },
        {
          id: "os-firewall",
          heading: "Check the host firewall and test from outside",
          paragraphs: [
            "On Oracle Linux, run `sudo firewall-cmd --get-active-zones` to identify the interface zone. The example assumes firewalld is running, the zone is `public` and HTTP should be public. This test rule expires after ten minutes."
          ],
          code: {
            label: "Temporarily allow HTTP on the VM",
            content: `sudo firewall-cmd --zone=public --list-all
sudo firewall-cmd --zone=public --add-service=http --timeout=10m`
          },
          list: [
            "On your computer run `curl -I --connect-timeout 5 http://192.0.2.10/` with your VM’s public IPv4. Once it responds, test the domain separately to check DNS and virtual host settings.",
            "To persist public HTTP, run `sudo firewall-cmd --permanent --zone=public --add-service=http`. It takes effect at the next reload or restart. Verify permanent SSH access before reloading.",
            "On Ubuntu, inspect `sudo iptables -S INPUT` or `sudo nft list ruleset`. Check the actual rule order and preserve existing management and storage access."
          ]
        },
        {
          id: "oci-start",
          heading: "Check the cloud path in OCI-Start",
          paragraphs: [
            "Open OCI Ops Tools → Network Path Analyzer. Select the tenant and region, enter the source IP and destination VNIC OCID, and test TCP destination port 80. Review the hops for missing routes or denied ingress. Even after a reachable result, test the service with a browser or curl.",
            "To adjust rules, open Security rules → Ingress rules for the relevant row under Tenant regions. Confirm the target subnet before adding rules. Enter 80 and 443 separately. A blank port field allows all ports. Manage the host firewall inside the VM."
          ]
        }
      ]
    }
  },
  {
    id: "public-ip-ipv6",
    num: "10",
    published: "2026-12-13",
    stage: "ops",
    readMin: 5,
    docs: [
      { zh: "删除临时公网 IP", en: "Deleting an Ephemeral Public IP From an Instance", url: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/deleting-ephemeral-public-ip-from-instance.htm" },
      { zh: "分配临时公网 IP", en: "Assigning an Ephemeral Public IP to an Existing Primary Private IP", url: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/assigning-ephemeral-public-existing-private-ip.htm" },
      { zh: "IPv6 地址", en: "IPv6 Addresses", url: "https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/ipv6.htm" }
    ],
    zh: {
      title: "给实例换临时公网 IPv4，或保留原地址加 IPv6",
      shortTitle: "公网 IPv4 与 IPv6",
      summary: "从主网卡编辑临时公网 IP。要让同一台机器支持双栈，还要检查 IPv6 前缀、路由和系统拿到的地址。",
      note: "如果只想开 IPv6，直接跳到第三节，原来的 IPv4 和 SSH 连接都可以保留。更换临时公网 IPv4 会中断依赖旧地址的连接，释放后也无法指定取回原地址。",
      tags: ["公网 IPv4", "IPv6", "VNIC"],
      sections: [
        {
          id: "rotate-ipv4",
          heading: "先确认旧地址是临时的还是保留的",
          consolePath: ["计算", "实例", "实例名称", "网络", "附加的 VNIC", "主 VNIC", "IP 管理"],
          paragraphs: [
            "打开 IP administration，在 IPv4 addresses 里找标有 Primary IP 的那行。看 **Public IP address** 后面的标记。Ephemeral 表示临时地址，Reserved 表示保留地址。要长期对外提供固定地址，可以单独考虑保留 IP。",
            "如果显示 Ephemeral，先列出需要更新的 DNS 记录、第三方白名单和 SSH 配置。确认能从控制台重新分配公网地址后，点行尾的三个点，选 Edit。"
          ],
          shot: {
            file: "public-ip-ipv6-edit.png",
            caption: "图中公网地址后标有 Ephemeral。打开主私网地址那一行的菜单，点 Edit。"
          }
        },
        {
          id: "replace-ephemeral",
          heading: "分两次保存，先释放再申请",
          steps: [
            "在 Public IP type 下选 No public IP。核对黄色提示框中的旧地址，确认可以断开后再点 Update。",
            "等公网地址显示为未分配，再次编辑同一行。选 Ephemeral public IP 并保存。原本就没有公网地址的公共子网实例，可以从这一步开始。",
            "回列表复制实际分到的地址。先用它直接登录，再更新 DNS 的 A 记录、白名单和客户端配置。"
          ],
          shot: {
            file: "public-ip-ipv6-release.png",
            caption: "No public IP 会释放旧的临时地址。再次编辑时选下一项 Ephemeral public IP。"
          }
        },
        {
          id: "enable-ipv6",
          heading: "给现有公共子网里的实例加 IPv6",
          paragraphs: [
            "这里以 Oracle 分配的公网 IPv6 前缀为例。先记下主网卡所在的 VCN 和子网，下面已有的配置可以跳过。子网一旦添加 IPv6 前缀，就必须至少保留一个。"
          ],
          steps: [
            "到「网络 → 虚拟云网络」打开这个 VCN。在 IP 管理的 CIDR 块/前缀中添加 Oracle 分配的 IPv6 前缀，等 VCN 更新完成。它的长度是 `/56`。",
            "点进对应的公共子网，在 IP 管理的 IPv6 前缀中选「添加 IPv6 前缀」。从上一步的地址段中划出未使用的 `/64`。",
            "检查子网实际使用的路由表。公网 IPv6 默认路由的目标是 `::/0`，下一跳选该 VCN 已启用的互联网网关。已有的 IPv4 默认路由仍要保留。",
            "检查 IPv6 安全规则。要做下面的 HTTPS 出站测试，允许有状态的 TCP 443 出站访问目标 IPv6 地址段。要对外提供服务，再按客户端网段、端口单独配置入站规则。",
            "回主 VNIC 的 IP 管理，在 IPv6 地址一栏选择分配地址。选刚才的子网前缀，让 OCI 自动分配，记下结果。"
          ]
        },
        {
          id: "verify-ipv6",
          heading: "在 Linux 里核对地址和默认路由",
          paragraphs: [
            "对照第一条命令输出和控制台里的完整地址。第二条应有默认路由，最后一条会强制通过 IPv6 请求网站。"
          ],
          code: {
            label: "在实例里验证 IPv6 出站连接",
            content: `ip -6 addr show scope global
ip -6 route show default
curl -6 -I --connect-timeout 5 https://www.cloudflare.com/`
          },
          callout: {
            type: "tip",
            title: "控制台有地址，系统里却没有",
            text: "检查对应网卡的 IPv6 与 DHCPv6 设置。只有 fe80 开头的链路本地地址时，还无法访问公网。出站成功后，另找一台支持 IPv6 的设备测试入站服务，确认可用再发布 AAAA 记录。"
          }
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 里按网卡管理地址",
          paragraphs: [
            "在「OCI 实例列表」找到目标实例，点「网络管理 → 刷新云端网卡」。按 VNIC 的 OCID 核对网卡，再点「更换公网 IP」或「管理 IPv6」。只想看现有地址时，打开 IPv6 列的数量即可。",
            "通过网卡菜单点「新增 IPv6」要提前安排停机。该操作尝试分配地址后会请求硬重启，即使分配失败也可能中断业务。先保存工作，操作后刷新网卡，并再次登录实例核对网络。"
          ]
        }
      ]
    },
    en: {
      title: "Replace an ephemeral public IPv4 or add IPv6 alongside it",
      shortTitle: "Public IPv4 and IPv6",
      summary: "Edit the primary VNIC’s public IP. For dual stack, check the IPv6 prefixes, routing and address inside Linux.",
      note: "To add IPv6, skip to section three and keep your existing IPv4 and SSH session. Releasing an ephemeral IPv4 drops connections using it. You can’t request that exact address back.",
      tags: ["Public IPv4", "IPv6", "VNIC"],
      sections: [
        {
          id: "rotate-ipv4",
          heading: "Check whether the public address is ephemeral",
          consolePath: ["Compute", "Instances", "Your instance", "Networking", "Attached VNICs", "Primary VNIC", "IP administration"],
          paragraphs: [
            "Under IPv4 addresses, locate the Primary IP row. The **Public IP address** column identifies the address as Ephemeral or Reserved. Consider a reserved IP if you need a stable endpoint.",
            "For an ephemeral address, first list the DNS records, external allowlists and SSH configuration entries that use it. Confirm that you can assign a public IP in the Console. Open the row menu and choose Edit."
          ],
          shot: {
            file: "public-ip-ipv6-edit.png",
            caption: "The public address is marked Ephemeral. Choose Edit on the row for the primary private IP."
          }
        },
        {
          id: "replace-ephemeral",
          heading: "Release the address, then request another",
          steps: [
            "Select No public IP under Public IP type. Check the old address in the caution box and select Update when the connection can drop.",
            "Wait for the public address to show as unassigned. Edit the same row again, choose Ephemeral public IP and save. Start here if the VM is in a public subnet and has no public IP.",
            "Copy the assigned IP and connect to it directly. Then update the DNS A record, allowlists and client settings."
          ],
          shot: {
            file: "public-ip-ipv6-release.png",
            caption: "No public IP releases the ephemeral address. On the second edit choose Ephemeral public IP just below it."
          }
        },
        {
          id: "enable-ipv6",
          heading: "Add IPv6 to an instance in an existing public subnet",
          paragraphs: [
            "This example uses a globally routable Oracle-allocated prefix. Note the primary VNIC’s VCN and subnet and skip any settings already in place. Once a subnet has an IPv6 prefix, it must retain at least one."
          ],
          steps: [
            "In Networking → Virtual cloud networks, open the VCN. Under IP administration → CIDR blocks/prefixes, add an Oracle-allocated IPv6 prefix. Wait for the VCN update to finish. The prefix length is `/56`.",
            "Open the public subnet and choose IP administration → IPv6 prefixes → Add IPv6 prefix. Allocate an unused `/64` from the VCN’s prefix.",
            "Check the subnet’s active route table. The default IPv6 route points `::/0` to the VCN’s enabled internet gateway. Keep the IPv4 default route.",
            "Check IPv6 security rules. The HTTPS test below needs stateful TCP egress to destination port 443 on the target IPv6 range. For inbound services, allow only the required client ranges and ports.",
            "On the primary VNIC, open IP administration → IPv6 addresses and assign an address. Select the subnet prefix, let OCI pick the address and record it."
          ]
        },
        {
          id: "verify-ipv6",
          heading: "Verify the address and route in Linux",
          paragraphs: [
            "Match the address from the first command to the one on the VNIC. The second should return a default route. The last forces an HTTPS request over IPv6."
          ],
          code: {
            label: "Test outbound IPv6 from the VM",
            content: `ip -6 addr show scope global
ip -6 route show default
curl -6 -I --connect-timeout 5 https://www.cloudflare.com/`
          },
          callout: {
            type: "tip",
            title: "OCI shows an address but Linux doesn’t",
            text: "Check IPv6 and DHCPv6 settings for the correct interface. A link-local address starting with fe80 alone can’t reach the internet. After verifying outbound traffic, test the inbound service from another IPv6 host before publishing an AAAA record."
          }
        },
        {
          id: "oci-start",
          heading: "Manage addresses per VNIC in OCI-Start",
          paragraphs: [
            "In OCI Instances, choose Network management → Refresh cloud interfaces. Match the VNIC OCID before choosing Change public IP or Manage IPv6. Click the IPv6 count to inspect addresses without changing them.",
            "Schedule downtime before using Add IPv6 in the VNIC menu. The service requests a hard reset after attempting allocation, even if allocation fails. Save your work first, then refresh the interfaces and reconnect to verify networking."
          ]
        }
      ]
    }
  },
  {
    id: "vnc-rescue-recovery",
    num: "11",
    published: "2026-12-13",
    stage: "ops",
    readMin: 6,
    docs: [
      { zh: "通过实例控制台排查故障", en: "Troubleshooting Instances Using Instance Console Connection", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/References/serialconsole.htm" },
      { zh: "克隆引导卷", en: "Cloning a Boot Volume", url: "https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/create-clone-bv-boot-volume.htm" },
      { zh: "附加块存储卷", en: "Attaching a Block Volume to an Instance", url: "https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/attach-compute-volume-attachment.htm" }
    ],
    zh: {
      title: "SSH 失联后，怎样看启动画面、从引导卷找回文件？",
      shortTitle: "串口、VNC 与引导卷恢复",
      summary: "从串口或 VNC 观察启动过程。系统无法启动时，克隆引导卷，挂到另一台 Linux 实例上读取文件。",
      note: "先记下 SSH 的报错。出现 Permission denied 时，主机已经回应，可以先查用户名和密钥。连接超时或刚改过启动配置，就从控制台看看机器停在了哪一步。",
      tags: ["串口", "VNC", "引导卷"],
      sections: [
        {
          id: "method-console",
          heading: "用 Cloud Shell 看最后一屏输出",
          consolePath: ["计算", "实例", "故障实例", "操作系统管理", "控制台连接"],
          paragraphs: [
            "在 OS Management 下找到 Console connection。旧界面把它放在左侧 Resources 里。点 Launch Cloud Shell connection，等终端连上后按一次回车。已有连接时，先确认其他人是否还在使用。"
          ],
          list: [
            "看到 `login:` 说明系统已经到了登录阶段。串口仍需要系统账号认证，默认只配置 SSH 密钥的镜像可能没有可用密码。先查公网地址、路由和 22 端口规则。",
            "看到挂载失败、找不到根分区或内核报错，记录最后几行和设备标识。若已配置本地登录，可核对系统日志和最近改动。",
            "需要图形画面时，结束串口会话，清理自己创建的临时连接。再选 Create local connection，上传专用的 RSA SSH 公钥，等待连接就绪。"
          ]
        },
        {
          id: "vnc-tunnel",
          heading: "通过本地隧道看 VNC 画面",
          steps: [
            "在连接的操作菜单中复制适合自己系统的 VNC 连接命令。检查其中每一处私钥路径，换成与刚才公钥配对的文件。",
            "在本地终端运行命令并核对服务端指纹。保持终端开着，用兼容的 VNC 客户端连接主机 `localhost`，端口 `5900`。无需给实例开放公网 5900。",
            "如果只是要确认启动状态，看到系统登录页即可退出。若系统无法启动且需要拿回文件，先保留原盘。"
          ]
        },
        {
          id: "method-attach-volume",
          heading: "保留原盘，先克隆引导卷",
          consolePath: ["存储", "块存储", "引导卷", "创建克隆"],
          paragraphs: [
            "选好同一区域、同一可用性域内可正常登录的 Linux 救援机。克隆卷会占用额外的块存储，先核对容量和费用。允许停机时，在故障实例上执行正常停止，等状态变成 Stopped。保留实例和原引导卷。"
          ],
          steps: [
            "从故障实例的存储页核对引导卷名称、OCID 和可用性域。到引导卷列表找到对应行，点 Create clone。给副本起个能和原卷区分的名字。",
            "等克隆卷状态变为 Available，记录它的 OCID。在救援机上先执行一次 `lsblk -f`，记下现有设备。"
          ],
          shot: {
            file: "vnc-rescue-recovery-clone-form.png",
            caption: "选中源引导卷并点 Create clone 后，给副本取一个容易识别的名字。图中副本叫 Web-Server-2，确认区间后再点右下角的 Create clone。"
          }
        },
        {
          id: "read-clone",
          heading: "把副本作为数据盘附加到救援机",
          consolePath: ["计算", "实例", "救援机", "存储", "附加的块存储卷", "附加块存储卷"],
          paragraphs: [
            "在卷选择器中找到引导卷副本，核对 OCID。救援虚拟机支持时，选 Paravirtualized（半虚拟化）和只读访问。等状态变为 Attached，再运行一次 `lsblk -f`，找出新增的磁盘和文件系统。"
          ],
          shot: {
            file: "vnc-rescue-recovery-attach.png",
            caption: "图里选中的是默认的读写模式。只读恢复时，在上排选 Paravirtualized，下排选右侧的 Read-only - shareable。"
          },
          callout: {
            type: "warn",
            title: "先确认分区类型",
            text: "看到 LVM2_member、加密卷或不认识的分区布局时，先按对应系统的恢复流程识别逻辑卷。不要格式化新出现的磁盘，也不要把救援机自己的根分区当成副本。"
          }
        },
        {
          id: "after-reinstall",
          heading: "只读挂载、核对文件，再安全分离",
          paragraphs: [
            "下面只适用于普通 ext4 分区。将示例路径换成刚才确认的副本根分区。`noload` 禁止回放日志，文件系统未正常卸载时可能看不到最新改动。"
          ],
          code: {
            label: "在救援机挂载 ext4 副本",
            content: `sudo mkdir -p /mnt/rescue
sudo mount -t ext4 -o ro,noload /dev/REPLACE_WITH_PARTITION /mnt/rescue
findmnt /mnt/rescue`
          },
          steps: [
            "确认 findmnt 的源设备与预期相同，选项里有 `ro`。再从 `/mnt/rescue/home` 或应用目录复制文件到独立位置。抽查文件内容和大小。",
            "退出挂载目录，运行 `sudo umount /mnt/rescue`。确认成功后再从控制台分离副本。关闭自己的临时控制台连接。",
            "在修复或新建的实例上验证 SSH 和应用数据。确认已有可用备份后，再决定是否清理克隆卷。"
          ]
        },
        {
          id: "oci-start",
          heading: "从 OCI-Start 里查看远程画面",
          paragraphs: [
            "在「OCI 实例列表」找到故障实例，操作菜单里的「串行控制台」会打开实例控制台页。点「创建控制台」前先确认没人正在使用，因为新连接会替换已有的云端控制台连接。",
            "点「创建并连接」，等浏览器显示 VNC 画面。只查启动报错时可勾选「仅查看」。点「断开」会关闭当前页面的通道，云端连接仍保留。用完后回 OCI 核对并清理临时连接。"
          ]
        }
      ]
    },
    en: {
      title: "When SSH fails, inspect the boot screen and recover files",
      shortTitle: "Serial console, VNC and recovery",
      summary: "Use the serial console or VNC to check startup. If Linux won’t boot, attach a clone of the boot volume to a second instance and retrieve files.",
      note: "Save the SSH error first. Permission denied means a server answered, so check the username and key. For timeouts or recent boot changes, inspect how far startup progressed.",
      tags: ["Serial console", "VNC", "Boot volume"],
      sections: [
        {
          id: "method-console",
          heading: "Read the last lines of serial output",
          consolePath: ["Compute", "Instances", "Affected instance", "OS Management", "Console connection"],
          paragraphs: [
            "Look under OS Management for Console connection. Older layouts list it under Resources. Select Launch Cloud Shell connection, wait for the terminal and press Enter. If a connection already exists, check who is using it first."
          ],
          list: [
            "A `login:` prompt means the OS reached the login stage. The serial console still requires OS credentials. A key-only image may have no usable password. Check the public IP, route and port 22 rules first.",
            "For mount failures, a missing root partition or a kernel error, record the last lines and device identifiers. If local login is configured, inspect the logs and recent changes.",
            "For a graphical view, exit the serial session and remove your temporary connection. Select Create local connection, upload a dedicated RSA SSH public key and wait for the connection to become active."
          ]
        },
        {
          id: "vnc-tunnel",
          heading: "View the screen over a local VNC tunnel",
          steps: [
            "Copy the VNC connection command for your OS from the connection’s actions menu. Check every private key path in the command and point it to the key matching the public key you supplied.",
            "Run it in a local terminal and verify the server fingerprint. Leave the tunnel open and connect a compatible VNC client to host `localhost` on port `5900`. Keep public port 5900 closed.",
            "If all you needed was proof of startup, exit at the login screen. If startup fails and you need files, preserve the original disk."
          ]
        },
        {
          id: "method-attach-volume",
          heading: "Clone the boot volume and keep the original",
          consolePath: ["Storage", "Block Storage", "Boot volumes", "Create clone"],
          paragraphs: [
            "Choose a working Linux rescue instance in the same region and availability domain. Check capacity and cost for the extra block storage. When downtime is acceptable, stop the affected VM gracefully and wait for Stopped. Keep the instance and its original boot volume."
          ],
          steps: [
            "Under Storage on the affected instance, verify the boot volume’s name, OCID and availability domain. Find that volume in Boot volumes, select Create clone and give the copy a distinct name.",
            "Wait for Available and record the clone’s OCID. Run `lsblk -f` on the rescue VM before attachment to identify existing devices."
          ],
          shot: {
            file: "vnc-rescue-recovery-clone-form.png",
            caption: "After selecting Create clone on the source boot volume, give the copy a distinct name. The example uses Web-Server-2. Check the compartment before choosing Create clone at the bottom right."
          }
        },
        {
          id: "read-clone",
          heading: "Attach the copy to the rescue VM as a data disk",
          consolePath: ["Compute", "Instances", "Rescue VM", "Storage", "Attached block volumes", "Attach block volume"],
          paragraphs: [
            "Find the cloned boot volume in the selector and verify its OCID. Where the VM supports it, choose Paravirtualized with read-only access. After the attachment shows Attached, run `lsblk -f` again and identify the new disk and filesystem."
          ],
          shot: {
            file: "vnc-rescue-recovery-attach.png",
            caption: "The screenshot shows the default read/write mode. For read-only recovery, choose Paravirtualized in the first row and Read-only - shareable in the second."
          },
          callout: {
            type: "warn",
            title: "Identify the partition first",
            text: "For LVM2_member, encryption or an unfamiliar layout, follow the OS recovery procedure to identify the right volume. Avoid formatting the new disk. Check that you have distinguished the clone from the rescue VM’s root filesystem."
          }
        },
        {
          id: "after-reinstall",
          heading: "Mount read-only, verify files and detach safely",
          paragraphs: [
            "This example applies only to a plain ext4 partition. Replace the path with the clone’s verified root partition. The `noload` option skips journal replay, so recent changes may be missing after an unclean shutdown."
          ],
          code: {
            label: "Mount the ext4 copy on the rescue VM",
            content: `sudo mkdir -p /mnt/rescue
sudo mount -t ext4 -o ro,noload /dev/REPLACE_WITH_PARTITION /mnt/rescue
findmnt /mnt/rescue`
          },
          steps: [
            "Confirm the source device in findmnt and check for `ro` in its options. Copy files from `/mnt/rescue/home` or the application directory to independent storage. Check file contents and sizes.",
            "Leave the mounted directory and run `sudo umount /mnt/rescue`. After a successful unmount, detach the copy in OCI. Close any temporary console connection you created.",
            "Verify SSH and application data on the repaired or replacement VM. Confirm you have a usable backup before deciding whether to remove the clone."
          ]
        },
        {
          id: "oci-start",
          heading: "View the remote screen in OCI-Start",
          paragraphs: [
            "In OCI Instances, choose Serial console from the affected VM’s actions to open the instance console. Before selecting Create console, check that nobody else is using the existing cloud connection. Creating a new one replaces it.",
            "Select Create and connect and wait for the browser to display VNC. Enable View only while checking boot errors. Disconnect closes the browser channel and leaves the cloud connection in place. Review and remove your temporary connection in OCI when finished."
          ]
        }
      ]
    }
  }
);
