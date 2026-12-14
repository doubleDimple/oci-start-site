/* OCI-Start guides 28–31 */
window.OCI_GUIDES = window.OCI_GUIDES || [];

window.OCI_GUIDES.push(
  {
    id: "amd-micro-bandwidth",
    num: "28",
    published: "2026-12-14",
    stage: "network",
    readMin: 5,
    docs: [
      { zh: "AMD Micro 的公网和内网带宽", en: "AMD Micro networking limits", url: "https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm" },
      { zh: "计算实例规格", en: "Compute shapes", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/References/computeshapes.htm" },
      { zh: "网卡收发指标", en: "VNIC traffic metrics", url: "https://docs.oracle.com/en-us/iaas/Content/Network/Reference/vnicmetrics.htm" }
    ],
    zh: {
      title: "甲骨文 AMD 免费机是 50 Mbps 还是 480 Mbps？",
      shortTitle: "AMD 免费机带宽实测方法",
      summary: "从家里下载只有每秒 5 MB，为什么同区域能快这么多？认准 E2.1.Micro，沿两条路径各测一次，再把传输时间换成网速。",
      note: "你在家里从服务器下载一个文件，朋友却拿同机房两台机器互传的成绩来比。两边都测了这台 AMD，数据走的路不同，先把起点、终点和单位写在一起。",
      tags: ["E2.1.Micro", "50 Mbps", "带宽测速"],
      sections: [
        {
          id: "shape",
          heading: "先找完整的规格名",
          consolePath: ["计算", "实例", "Shape"],
          paragraphs: [
            "切换到机器所在的区域和区间，看 Shape 一栏。本文只讨论 `VM.Standard.E2.1.Micro`。名称里有 AMD 的其他 Flex 机型、Ampere A1 都有自己的带宽规格。",
            "打开实例详情，在主网卡一栏把公网 IPv4 和私网 IPv4 分两行记下来。家里的电脑通常用公网地址。已有同一虚拟云网络（VCN）内的第二台机器时，才做私网对照。"
          ],
          shot: {
            file: "concepts-free-tier-instance-list.png",
            caption: "先核对红框中的区间，再看右边 Shape 列。这台机器的全名是 VM.Standard.E2.1.Micro。"
          }
        },
        {
          id: "paths",
          heading: "带宽上限要跟访问路径一起看",
          paragraphs: [
            "Oracle 的免费资源说明给出两组上限。互联网方向最高 50 Mbps，发往私有 IP、通过动态路由网关连接的本地端点，或同一 OCI 区域内端点的流量最高 480 Mbps。这里用最容易复现的两种连接做例子。",
            "大写 B 是字节，小写 b 是比特。1 字节等于 8 比特。下载工具用十进制 MB/s 显示时，把 Mbps 除以 8 就能对上单位。"
          ],
          comparison: {
            caption: "只换算单位，尚未扣除协议开销",
            headings: ["从 Micro 发到哪里", "带宽上限", "换成 MB/s"],
            rows: [
              ["家里的电脑，走公网", "50 Mbps", "6.25"],
              ["同区域另一台机器，走私网", "480 Mbps", "60"]
            ]
          }
        },
        {
          id: "sample",
          heading: "在自己电脑上收 32 MiB，记下用了几秒",
          paragraphs: [
            "先按[首次 SSH 登录](./instance-init-checklist.html)核对主机指纹并确认能连。然后退出远端，在自己电脑的 macOS 或 Linux 终端运行下面这条命令。把用户名、地址和私钥路径换成你的，Ubuntu 镜像通常用 `ubuntu`。",
            "引号内的 `dd` 在服务器生成固定长度的零字节，电脑把接收内容丢到 `/dev/null`。关闭 SSH 压缩是为了让这批重复数据实际经过网络。两边都不会留下测试文件。"
          ],
          code: {
            label: "在本机终端运行",
            content: "time ssh -T -o Compression=no -i ~/.ssh/oci.key opc@192.0.2.10 \\\n  'dd if=/dev/zero bs=1048576 count=32' > /dev/null"
          },
          callout: {
            type: "tip",
            title: "看哪一个时间？",
            text: "确认输出有 32+0 records out 或 33554432 bytes，且 SSH 正常退出。用外层 time 的 real 或 total，别取 user、sys 或远端 dd 报的速度。若中途输入口令、确认过指纹或连接断开，这次作废。"
          }
        },
        {
          id: "calculate",
          transferTime: true,
          heading: "如果用了 6 秒，算出来是多少？",
          paragraphs: [
            "这里每块是 1,048,576 字节，32 块合计 33,554,432 字节。假设 `real` 显示 `0m6.000s`，平均速度就是 `33,554,432 × 8 ÷ 6 ÷ 1,000,000 ≈ 44.74 Mbps`，约 5.59 MB/s。",
            "同一路径做三次，按耗时从短到长排，取中间那次。每次下载都会产生[出站流量](./monthly-egress.html)。这个结果包含连接、加密和传输耗时，适合比较你实际能收到多少数据。"
          ]
        },
        {
          id: "compare",
          heading: "想测内网，换的是接收端",
          paragraphs: [
            "用同区域、同 VCN 内已有合法 SSH 访问权限的另一台机器作接收端，目标填 Micro 的私网 IP。在接收端用它已有的凭证运行同样的命令。不要把个人私钥复制到另一台云主机。没有合适的接收端，就保留公网结果。",
            "公网慢、私网快，换个时间或本地网络再测公网。两边都慢，先看测速时两台机器的 CPU 和其他传输任务。小规格机器光是 SSH 加密也可能很忙。[区域延迟测速](./region-speed-test.html)回答的是「发出请求后，要等多久才有回音？」这里测的是「收完 32 MiB 要多久？」用延迟的毫秒数算不出下载速度。"
          ]
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 找到测速时的那一分钟",
          consolePath: ["OCI-Start", "Redwood", "云监控与告警"],
          paragraphs: ["选目标区域和实例，在测速时段查询 CPU 使用率。再选「VCN 网卡出流量」，对照刚才记下的时间。下载到电脑时，服务器这一侧应该有数据发出。", "网卡图可能把整分钟的数据合在一个点里，还包含其他程序的流量。估算这次下载速度用刚才的秒数，排查同一时间有没有其他任务再看图。"]
        }
      ]
    },
    en: {
      title: "Is OCI’s free AMD Micro bandwidth 50 or 480 Mbps?",
      shortTitle: "Test AMD Micro bandwidth",
      summary: "Compare a download at home with a private transfer in the same region. Identify E2.1.Micro and convert elapsed time into a useful speed estimate.",
      note: "A file transfer to your laptop and a transfer to another VM in the same region can produce very different numbers on the same AMD machine. Record the two endpoints and units before comparing them.",
      tags: ["E2.1.Micro", "50 Mbps", "Throughput"],
      sections: [
        {
          id: "shape",
          heading: "Read the complete shape name",
          consolePath: ["Compute", "Instances", "Shape"],
          paragraphs: [
            "Select the VM’s region and compartment and read Shape. These limits apply to `VM.Standard.E2.1.Micro`. Other AMD Flex shapes and Ampere A1 have their own specifications.",
            "Open the instance details and record the public and private IPv4 addresses of the primary network interface separately. Use the public address from home. Only run the private comparison if you already have another VM with access in the same virtual cloud network (VCN)."
          ],
          shot: {
            file: "concepts-free-tier-instance-list.png",
            caption: "Check the boxed compartment, then read the Shape column on the right. This VM is VM.Standard.E2.1.Micro."
          }
        },
        {
          id: "paths",
          heading: "Match the limit to the route",
          paragraphs: [
            "Oracle lists up to 50 Mbps over the internet and up to 480 Mbps for traffic to private IPs, on-premises endpoints through a dynamic routing gateway or endpoints within the same OCI region. Here are two routes you can compare.",
            "Uppercase B means bytes, lowercase b means bits. Each byte has eight bits. Divide Mbps by eight to compare it with a download tool reporting decimal MB/s."
          ],
          comparison: {
            caption: "Upper bounds before protocol overhead",
            headings: ["Destination from Micro", "Limit", "MB/s"],
            rows: [
              ["Home over the internet", "50 Mbps", "6.25"],
              ["Peer over a private IP in the region", "480 Mbps", "60"]
            ]
          }
        },
        {
          id: "sample",
          heading: "Receive 32 MiB on your computer and time it",
          paragraphs: [
            "Use the [first SSH guide](./instance-init-checklist.html) to verify the host fingerprint and connection. Exit the remote session. Run this in a local macOS or Linux terminal after replacing the key path, user and public address. Ubuntu images usually use `ubuntu`.",
            "The quoted `dd` runs on the server and produces a fixed stream of zero bytes. Your computer discards it in `/dev/null`. Disabling SSH compression keeps the repetitive data on the wire. Neither machine saves a test file."
          ],
          code: {
            label: "On your computer",
            content: "time ssh -T -o Compression=no -i ~/.ssh/oci.key opc@192.0.2.10 \\\n  'dd if=/dev/zero bs=1048576 count=32' > /dev/null"
          },
          callout: {
            type: "tip",
            title: "Which time matters?",
            text: "Check for 32+0 records out or 33554432 bytes and a clean SSH exit. Use real or total from the outer time command. Discard trials involving prompts, interruptions or failures. Ignore CPU time and the remote dd rate."
          }
        },
        {
          id: "calculate",
          transferTime: true,
          heading: "What does a six-second run mean?",
          paragraphs: [
            "Each block is 1,048,576 bytes, giving 33,554,432 bytes in 32 blocks. With `real` at `0m6.000s`, the average is `33,554,432 × 8 ÷ 6 ÷ 1,000,000 ≈ 44.74 Mbps` or 5.59 MB/s.",
            "Repeat three times on the same route and use the middle elapsed time. Each run generates [outbound traffic](./monthly-egress.html). This end-to-end result includes connection setup, encryption and transfer time."
          ]
        },
        {
          id: "compare",
          heading: "Change the receiving machine for the private test",
          paragraphs: [
            "Use a peer in the same region and VCN with existing authorized SSH access. Run the same command there against the Micro’s private IP using the peer’s own credentials. Keep your personal private key off the peer. Skip this comparison if no suitable peer exists.",
            "If only the public route is slow, repeat at another time or from another network. If both are slow, check CPU on both hosts and competing transfers. SSH encryption can occupy a small VM. [Region latency](./region-speed-test.html) measures how long you wait for a response. This test times the entire 32 MiB download."
          ]
        },
        {
          id: "oci-start",
          heading: "Locate the transfer in OCI-Start",
          consolePath: ["OCI-Start", "Redwood", "Monitoring & Alarms"],
          paragraphs: [
            "Select the target region and VM and query CPU utilization for the test period. Then choose VCN Egress for the same time window. A download to your laptop generates outgoing bytes on the server.",
            "A graph point can combine a minute of traffic from multiple applications. Use the measured seconds for this download and the graph to investigate competing activity."
          ]
        }
      ]
    }
  },
  {
    id: "email-mfa",
    num: "29",
    published: "2026-12-14",
    stage: "security",
    readMin: 5,
    docs: [
      { zh: "个人两步验证", en: "Manage your verification methods", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/mfa/manage-2-step-verification.htm" },
      { zh: "身份域的 MFA 设置", en: "Domain MFA settings", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/mfa/configure-multi-factor-authentication-settings.htm" },
      { zh: "邮箱验证码的收件人与有效期", en: "Email destination and passcode validity", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/mfa/configure-email-settings.htm" },
      { zh: "控制台登录的验证方式建议", en: "Console authentication recommendations", url: "https://docs.oracle.com/en-us/iaas/Content/Security/Reference/iam_security_topic-iam_mfa_with_identity_domains.htm" },
      { zh: "选择其他登录方法", en: "Choose an alternative login method", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/usersettings/sign-in-identity-domain-alternative-login-method.htm" }
    ],
    zh: {
      title: "OCI 填了恢复邮箱，为什么登录时选不到邮箱验证码？",
      shortTitle: "邮箱 MFA 与恢复邮箱",
      summary: "找回密码的邮件收得到，登录页面却只让点手机。分别检查个人资料、身份域允许的验证方式和这次登录实际用的规则。",
      note: "假设你用工作邮箱注册 OCI，另外留了一个私人邮箱找回密码。登录时如果允许用邮件做第二步验证，Oracle 把一次性验证码发到用户的主邮箱。先弄清要查哪个收件箱，能省下好几轮重发。",
      tags: ["邮箱 MFA", "OTP", "登录规则"],
      sections: [
        {
          id: "profile",
          heading: "同一页有两处邮箱，先看小标题",
          consolePath: ["头像", "用户设置", "我的概要信息", "安全性"],
          paragraphs: [
            "先看「我的概要信息」里登记的主邮箱。切到 Security，找到 **Recovery Options**（账号恢复）。这里的 Recovery Email 用于账号恢复。继续往下找到 **2-Step Verification**（两步验证），这里才列出登录时能登记的验证方式。",
            "如果第二栏里只有手机应用和安全密钥，先保留已经能用的方式。有权限就看下一节。没有权限的话，把身份域名称和缺少的选项告诉管理员。把恢复邮箱再填一遍也不会增加登录方式。"
          ],
          shot: {
            file: "email-mfa-profile.png",
            caption: "这份个人资料上方有 Recovery Email，下方只有 Mobile App 和 FIDO Authenticator。要找的 Email 应该出现在下方。"
          }
        },
        {
          id: "domain",
          heading: "管理员先看这个域是否允许 Email",
          consolePath: ["身份与安全", "域", "目标身份域", "身份验证"],
          paragraphs: [
            "由身份域管理员或安全管理员打开登录时选择的域。点 Authentication，再点 **Enable or Disable factors**。这里的 factor 就是用来证明本人身份的一种方式。先记录现有选择，尤其是仍在用的手机验证和安全密钥。",
            "组织允许使用邮件，而且域支持时，保留现有方式，勾选 Email，再保存并确认。回到 Authentication，在 Email 行点 Edit 可以看验证码长度和有效分钟数。下面的激活邮件、重置邮件各有自己的有效期。"
          ],
          shot: {
            file: "email-mfa-factors.png",
            caption: "Oracle 的设置示例中 Email 留空，红框标的是它的位置。当前控制台可能把选择项放在右侧面板。"
          },
          callout: {
            type: "warn",
            title: "不要为了多一个选项降低管理员登录要求",
            text: "邮箱一旦失守，重置邮件和验证码都可能被同一个人读到。Oracle 的控制台安全建议优先使用更强的方式。已有组织限制时保留限制，优先考虑 FIDO 安全密钥或另存绕过码。"
          }
        },
        {
          id: "rule",
          heading: "明明勾上了，登录页怎么还是没有？",
          paragraphs: [
            "域里启用，只说明这个域提供该方式。请管理员在「域策略 → 登录策略」找到适用于 OCI Console 的策略，检查实际匹配你所在组的规则。如果规则只允许指定因素，就要看那份名单。公司单点登录还要看公司身份提供方的要求。",
            "回到自己的 Security 页面，刷新「两步验证」。若 Email 旁显示 Configure，按页面提示验证主邮箱。若已经显示可用，直接去试登录。若页面提示已达到登记上限，请管理员先核对上限，保留当前唯一能用的方法。"
          ]
        },
        {
          id: "test",
          heading: "保留原窗口，在另一个窗口收一次码",
          steps: [
            "另开隐私窗口，输入相同云账号名，选同一个域。到了手机验证页，点 Show alternative login methods。",
            "如果列出 Email，选它，核对显示的地址后再收码。OTP 就是这次登录用的一次性验证码。只在自己刚打开的 Oracle 登录页填写。",
            "进入控制台后点头像确认登录身份。若收不到，核对垃圾箱、邮件隔离和[域内投递记录](./domain-security-alerts.html)。邮箱有延迟时别连续重发，过期后再申请一枚新码。"
          ],
          shot: {
            file: "mfa-bypass-code-alternative.png",
            caption: "从底部链接查看这次登录可用的选项。还没看到 Email 前，继续保留原验证设备。"
          }
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 核对邮箱验证的开关",
          consolePath: ["OCI-Start", "OCI 租户管理", "用户管理", "多因子认证"],
          paragraphs: [
            "有域安全管理权限时，点「刷新状态」，查看「邮箱验证」。这里的「启用邮箱验证」会影响租户中相关用户。只想给自己核对邮箱，去个人资料就够了，不需要点「重置 MFA」。",
            "即使面板显示已启用，也要按上一节完成一次独立登录。若手机已经丢失且没有其他方式，按[手机丢失后的处理步骤](./lost-mfa-phone.html)联系管理员或官方支持。"
          ]
        }
      ]
    },
    en: {
      title: "Why is email missing from my OCI sign-in options?",
      shortTitle: "Email MFA and recovery email",
      summary: "Password recovery messages arrive, yet the Console still asks for a phone. Check the user profile, domain factors and sign-on rule separately.",
      note: "Suppose your work address is the primary email on your OCI profile and a personal mailbox is registered for recovery. When email is allowed as a second factor, Oracle sends the one-time passcode to your primary address. Check that inbox first.",
      tags: ["Email MFA", "OTP", "Sign-on policy"],
      sections: [
        {
          id: "profile",
          heading: "Read the two headings under Security",
          consolePath: ["Profile menu", "User settings", "My profile", "Security"],
          paragraphs: [
            "Check the primary email in My profile. Open Security and find **Recovery Options**. Its Recovery Email is used to recover the account. Scroll to **2-Step Verification** to see the methods available for sign-in.",
            "If only the mobile app and a security key appear below, keep the working method. Review the next section with the domain administrator. Re-entering a recovery address won’t add a sign-in method."
          ],
          shot: {
            file: "email-mfa-profile.png",
            caption: "This profile has Recovery Email above and only Mobile App and FIDO Authenticator below. Look for Email in the lower section."
          }
        },
        {
          id: "domain",
          heading: "Check whether the domain offers Email",
          consolePath: ["Identity & Security", "Domains", "Your domain", "Authentication"],
          paragraphs: [
            "An identity domain administrator or security administrator should open the domain used for sign-in. Under Authentication choose **Enable or Disable factors**. A factor is a way to prove identity. Record existing choices, especially working mobile and security key methods.",
            "Where the organization permits email and the domain supports it, keep the other methods selected, enable Email, save and confirm. Under Authentication, use Edit on the Email row to review passcode length and validity in minutes. Activation and password reset messages have separate expiry settings."
          ],
          shot: {
            file: "email-mfa-factors.png",
            caption: "Oracle’s example leaves Email unchecked. The box locates it. Your Console may show the factors in a side panel."
          },
          callout: {
            type: "warn",
            title: "Preserve stronger sign-in requirements",
            text: "A compromised inbox can expose both password resets and passcodes. Oracle recommends stronger Console factors. Respect existing restrictions and consider a FIDO key or a separately stored bypass code."
          }
        },
        {
          id: "rule",
          heading: "The box is checked. Why is the choice missing?",
          paragraphs: [
            "Enabling a factor makes it available in the domain. Under Domain policies → Sign-on policies, have the administrator check the Console policy and the rule matching your group. A specified-factors rule can narrow the choices. Corporate SSO may apply its own requirements.",
            "Refresh 2-Step Verification under Security. If Email offers Configure, follow the prompts to verify the primary address. If already available, test it. For an enrollment limit, ask the administrator to review that limit while retaining your only working method."
          ]
        },
        {
          id: "test",
          heading: "Test one sign-in while keeping your session",
          steps: [
            "Open a private window, enter the same cloud account and select the same domain. At the mobile prompt select Show alternative login methods.",
            "If Email appears, select it, check the displayed address and request a code. OTP means one-time passcode. Enter it only on the Oracle page where you initiated the request.",
            "After sign-in confirm the profile identity. For missing mail check spam, quarantine and [domain delivery records](./domain-security-alerts.html). Allow for delays and request a fresh code if the previous one expired."
          ],
          shot: {
            file: "mfa-bypass-code-alternative.png",
            caption: "Open the bottom link to see methods available for this challenge. Keep the current device enrolled."
          }
        },
        {
          id: "oci-start",
          heading: "Review the email factor in OCI-Start",
          consolePath: ["OCI-Start", "OCI Tenants", "User management", "Multi-factor auth"],
          paragraphs: [
            "With domain security access, refresh the Email verification status. Enabling it here affects other users in the tenant. To check your own email address, open My profile and leave Reset MFA alone.",
            "Even when enabled, perform the independent sign-in test above. If your phone is already gone and no alternative works, follow [the lost phone guide](./lost-mfa-phone.html) for administrator and support options."
          ]
        }
      ]
    }
  },
  {
    id: "monthly-egress",
    num: "30",
    published: "2026-12-14",
    stage: "billing",
    readMin: 6,
    cover: "meter",
    docs: [
      { zh: "公网数据传输计费", en: "Internet data transfer pricing", url: "https://www.oracle.com/cloud/networking/virtual-cloud-network/pricing/" },
      { zh: "不同出发地的出站费率", en: "Outbound transfer by origin", url: "https://www.oracle.com/cloud/price-list/" },
      { zh: "成本分析与分组", en: "Cost Analysis", url: "https://docs.oracle.com/en-us/iaas/Content/Billing/Concepts/costanalysisoverview.htm" },
      { zh: "网卡字节指标", en: "VNIC metrics", url: "https://docs.oracle.com/en-us/iaas/Content/Network/Reference/vnicmetrics.htm" },
      { zh: "查询监控指标", en: "Metric queries", url: "https://docs.oracle.com/en-us/iaas/Content/Monitoring/Tasks/query-metric.htm" }
    ],
    zh: {
      title: "甲骨文每月 10 TB 免费流量怎么算？两台机器一起用怎么查？",
      shortTitle: "公网出站流量与预警",
      summary: "电脑上传备份、访客下载文件、两台云主机互传，哪一笔要算进去？查成本分析里的公网出站用量，再看是哪台机器传得多。",
      note: "你打开控制台，发现本月网络费用是 0。再看面板，出站流量已经有好几 TB。两个数字完全可能都对。先查这个月传出去了多少，再查这些数据里有多少按公网出站计费。",
      tags: ["10 TB", "出站流量", "流量预警"],
      sections: [
        {
          id: "direction",
          heading: "站在服务器这边看，谁在往外发？",
          paragraphs: [
            "从电脑把照片传到云主机，数据进了云端，叫入站（Ingress）。朋友从你的网站下载照片，服务器往互联网发数据，叫公网出站（Internet Egress）。如果网站前面有缓存，还要看这次请求实际由谁发回文件。"
          ],
          comparison: {
            textColumns: true,
            caption: "把这三次传输分开看",
            headings: ["场景", "云主机看到的方向", "核对哪一项"],
            rows: [
              ["电脑上传 20 GB 备份", "入站", "常规公网入站免费"],
              ["访客从源站下载 20 GB", "出站", "公网出站用量"],
              ["同一 VCN 内走私网复制 20 GB", "发送端也有出站", "单独辨认私网路径"]
            ]
          }
        },
        {
          id: "share",
          heading: "两台各用了 6 TB 和 3 TB，还剩多少？",
          paragraphs: [
            "Oracle 公布的常规公网出站免费档是每月前 **10 TB**。按同一租户、同一订阅、同一计价范围举例。假设没有其他公网出站，东京的 A 发了 6 TB，B 发了 3 TB，合计 9 TB，还剩约 1 TB。多建一台机器不会再送一份 10 TB。",
            "如果 B 接着又发 2 TB，合计 11 TB。只对超出示例免费档的约 1 TB 核对单价。实际计算时以账单单位、出发地和合同为准。跨区域复制、专线和其他服务产生的项目要分开核对。"
          ],
          callout: {
            type: "tip",
            title: "流量和带宽怎么换算？",
            text: "假设每天都以 5 MB/s 连续向公网发送 1 小时，按十进制估算，每天约 18 GB，30 天约 540 GB。要看实际传了多久，不能用机器的最高带宽代替实际速度。"
          }
        },
        {
          id: "meter",
          heading: "在成本分析里把 Cost 切到 Usage",
          consolePath: ["账单和成本管理", "成本管理", "成本分析"],
          steps: [
            "在正确的租户打开 Cost Analysis。日期选本月，记下 UTC 起止时间。粒度选 Daily，先取消预测和上次留下的区域、区间筛选。",
            "按 Service and Product Description 分组，点 Apply，找名称包含 `Outbound Data Transfer` 的公网传输项目。SKU 是账单上区分计价项目的编号，点开明细记下名称、出发地、编号和单位。",
            "用 Add filter 缩小到对应 SKU，Show 选 Usage，再点 Apply。若有多个相关项目，按相同单位逐项核对，避免把合计和明细重复相加。再切回 Cost 查金额。"
          ],
          shot: {
            file: "cost-analysis-report-settings.png",
            caption: "图里 Show 还停在 Cost。改成 Usage 后点 Apply，同一行的 UTC 日期范围也要核对。"
          },
          callout: {
            type: "warn",
            title: "没找到这一行，先别填零",
            text: "检查权限、订阅、筛选和数据更新时间。报表可能延迟，免费用量也未必单独列出。不能从 0 元或空报表精确反推剩余额度。"
          }
        },
        {
          id: "vnic",
          heading: "哪台机器传得多？按网卡查",
          consolePath: ["可观察性和管理", "监视", "指标资源管理器"],
          paragraphs: [
            "回到实例的 Networking，打开对应虚拟网卡（VNIC），复制网卡自身的 OCID。到同区域的 Metrics Explorer，选网卡所在区间，指标命名空间选 `oci_vcn`，指标选 `VnicToNetworkBytes`。命名空间就是这组监控数据的来源。",
            "按 `resourceId` 选网卡 OCID，统计方式选 Sum（求和）。先选一天的时间范围，比较各时段的出站量。如果一台机器挂了多张网卡，逐张去看。这项指标在丢包前统计发往网络的字节，里面也可能有私网流量。"
          ],
          shot: {
            file: "network-metrics-entry.jpg",
            caption: "在 Monitoring 下面打开 Metrics Explorer。查网卡时用网卡 OCID，别粘贴实例 OCID。"
          }
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 设置提醒，先试通知",
          consolePath: ["OCI-Start", "OCI 租户管理", "流量查询 / 流量预警"],
          steps: [
            "打开「流量查询」，勾选要核对的区域，时间选本月。先看出站，再在各实例趋势里找增长最快的那一天，对照备份、同步和下载记录。",
            "打开「流量预警」，启用统计与预警。比如想在面板累计到 8,000 GB 时检查一次，阈值填 `8000`，先保留自动关机关闭。保存后重新打开核对数字，并测试通知渠道。",
            "收到提醒后，用上面的报表核对公网项目。面板汇总的是查询返回的网卡数据，漏选区域、指标缺失或私网传输都会造成差异。"
          ],
          callout: {
            type: "warn",
            title: "自动关机的范围要看清楚",
            text: "自动关机需要实例电源权限，可能影响这个租户里的多台机器。统计和执行都有延迟，这个开关不能保证账单封顶。担心支出时，再配一份[金额预算预警](./budget-alerts.html)。"
          }
        }
      ]
    },
    en: {
      title: "How do two OCI instances share the monthly 10 TB allowance?",
      shortTitle: "Internet egress and alerts",
      summary: "Separate uploads, public downloads and private transfers. Find internet egress in Cost Analysis and use interface metrics to identify busy instances.",
      note: "The Console shows a network cost of zero while the panel already reports several TB outbound. Both can be correct. Check how much data left your machines, then look up the amount metered as internet egress.",
      tags: ["10 TB", "Egress", "Traffic alerts"],
      sections: [
        {
          id: "direction",
          heading: "Read the direction from the server’s side",
          paragraphs: [
            "Upload a photo from your laptop and data enters the cloud. That’s ingress. When a visitor downloads it from your VM, the server sends data to the internet. That’s internet egress. With a cache in front of the site, check which system actually served the file."
          ],
          comparison: {
            textColumns: true,
            caption: "Classify each transfer",
            headings: ["Activity", "Direction at the VM", "What to check"],
            rows: [
              ["Upload 20 GB from home", "Inbound", "Ordinary internet ingress is free"],
              ["Download 20 GB from the origin", "Outbound", "Internet egress usage"],
              ["Copy 20 GB privately in one VCN", "Outbound on the sender", "Identify private traffic separately"]
            ]
          }
        },
        {
          id: "share",
          heading: "What if the VMs sent 6 TB and 3 TB?",
          paragraphs: [
            "Oracle publishes a monthly **10 TB** allowance for ordinary internet egress. Take two Tokyo VMs in one tenancy under the same subscription and price tier. With no other internet egress, 6 TB plus 3 TB makes 9 TB, leaving about 1 TB. A third VM does not add another allowance.",
            "Another 2 TB from B brings the total to 11 TB. Check the applicable price for roughly 1 TB beyond the example tier. Match billing units, origin and subscription terms. Review cross-region copies, dedicated connections and other service charges separately."
          ],
          callout: {
            type: "tip",
            title: "Bandwidth versus data volume",
            text: "At 5 MB/s for one hour a day, a server sends about 18 GB per day or 540 GB over 30 days in decimal units. Use the actual transfer duration and speed."
          }
        },
        {
          id: "meter",
          heading: "Switch Cost to Usage in Cost Analysis",
          consolePath: ["Billing & Cost Management", "Cost Management", "Cost Analysis"],
          steps: [
            "Open Cost Analysis in the intended tenancy. Select this month and note the UTC dates. Choose Daily and clear forecasts and leftover region or compartment filters.",
            "Group by Service and Product Description and select Apply. Look for internet transfer rows such as `Outbound Data Transfer`. A SKU identifies a billing item. Record its description, origin, part number and unit.",
            "Use Add filter to isolate a relevant SKU. Set Show to Usage and apply. Repeat for related items in consistent units. Avoid adding a total to its own breakdown. Switch back to Cost for monetary charges."
          ],
          shot: {
            file: "cost-analysis-report-settings.png",
            caption: "Show currently reads Cost. Select Usage and apply the change. Check the UTC date fields on the same row."
          },
          callout: {
            type: "warn",
            title: "A missing row is inconclusive",
            text: "Check access, subscription, filters and reporting delay. Free usage may lack a separate row. A zero charge or blank report cannot establish the exact remaining allowance."
          }
        },
        {
          id: "vnic",
          heading: "Find the busiest network interface",
          consolePath: ["Observability & Management", "Monitoring", "Metrics Explorer"],
          paragraphs: [
            "Open the VM’s Networking page and copy the virtual network interface (VNIC) OCID. In Metrics Explorer in the same region, select its compartment, namespace `oci_vcn` and metric `VnicToNetworkBytes`. The namespace identifies the source of the metrics.",
            "Filter `resourceId` by the VNIC OCID. Select Sum and start with one day of intervals. Check each interface on multi-VNIC hosts. This metric counts bytes sent to the network before drops and may include private traffic."
          ],
          shot: {
            file: "network-metrics-entry.jpg",
            caption: "Open Metrics Explorer under Monitoring. Use the VNIC OCID for the interface query."
          }
        },
        {
          id: "oci-start",
          heading: "Set an alert in OCI-Start and verify delivery",
          consolePath: ["OCI-Start", "OCI Tenants", "Traffic usage / Traffic alerts"],
          steps: [
            "Open Traffic usage, select the regions and choose This month. Review outbound data and compare a busy day in each instance trend with backups, sync jobs and downloads.",
            "Open Traffic alerts and enable monthly statistics and alerts. For a manual review at 8,000 GB of panel traffic, enter `8000`. Leave automatic shutdown off initially. Save, reopen the settings and test the notification channel.",
            "At the alert, review the internet line items above. The panel aggregates returned VNIC metrics. Omitted regions, missing data and private transfers can all affect the comparison."
          ],
          callout: {
            type: "warn",
            title: "Review the shutdown scope",
            text: "Automatic shutdown needs power permissions and may affect multiple VMs in the tenant. Collection and actions take time, so a billing cap cannot be guaranteed. Add a [spending alert](./budget-alerts.html) as a separate check."
          }
        }
      ]
    }
  },
  {
    id: "mount-data-volume",
    num: "31",
    published: "2026-12-14",
    stage: "storage",
    readMin: 8,
    docs: [
      { zh: "附加块存储卷", en: "Attach a block volume", url: "https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/attach-compute-volume-attachment.htm" },
      { zh: "固定设备路径与 Linux 设备名", en: "Consistent device paths", url: "https://docs.oracle.com/en-us/iaas/Content/Block/References/consistentdevicepaths.htm" },
      { zh: "UUID 与自动挂载选项", en: "UUID and fstab options", url: "https://docs.oracle.com/en-us/iaas/Content/Block/References/fstaboptions.htm" }
    ],
    zh: {
      title: "OCI 数据盘显示 Attached，为什么 df 看不到？怎么挂载到 Linux？",
      shortTitle: "数据盘挂载与开机自动挂载",
      summary: "接着上次的 50 GB 新盘，认准设备，创建 ext4 文件系统，用 UUID 挂到 /srv/web-data。保存自动挂载配置后先在当前会话里验证。",
      note: "同一块新盘，控制台显示 Attached，意思是「我把盘接到这台机器上了」。问 lsblk，它说「我看见这块盘了」。再问 df，它只报已经挂载的文件系统。新盘还是空的，得先建文件系统，再把它挂到一个目录，df 才能报出可用空间。",
      tags: ["Linux", "fstab", "UUID"],
      sections: [
        {
          id: "attachment",
          heading: "先对上实例、卷和附加类型",
          consolePath: ["存储", "块存储卷", "web-data", "已附加的实例"],
          paragraphs: [
            "接着[第 16 篇附加数据盘](./attach-data-volume.html)。本例用一台支持 systemd 的 Ubuntu 或 Oracle Linux 测试机，`web-data` 是刚新建、未写过数据、只附加给这一台的**半虚拟化读写空盘**。以下用整块盘建一个 ext4 文件系统，不另分区。",
            "打开卷详情，核对卷 OCID、容量和实例名，记下附加时选的 Device path。看到 iSCSI、共享盘、备份还原盘、克隆盘或[别人的旧盘](./unattached-volumes.html)，到这里先停。已有数据要按原来的文件系统和布局处理。"
          ],
          shot: {
            file: "data-mount-attached.png",
            caption: "看 Attached instances 表的 State 和 Attachment type。官方图里是 iSCSI，正好示范为什么只看到 Attached 还不够。本文接下来要求 Paravirtualized。"
          }
        },
        {
          id: "identify",
          heading: "两块盘都是 50 GB，怎么分清？",
          paragraphs: [
            "登录刚才核对的实例，把输出与加盘前的清单比较。第一条找出根目录正在用的设备。第二条显示设备之间的关系。沿着挂着 `/` 的分区或逻辑卷往上看，整条链上的磁盘都要排除。",
            "系统支持固定路径时，第三条会显示类似 `/dev/oracleoci/oraclevdb` 指向哪个实际设备。用控制台中记录的路径核实。设备名可能因重启变化，不能凭字母顺序猜。"
          ],
          code: {
            label: "只读检查",
            content: "findmnt -no SOURCE,FSTYPE /\nlsblk -o NAME,SIZE,TYPE,FSTYPE,UUID,MOUNTPOINT\nls -l /dev/oracleoci/ 2>/dev/null"
          },
          callout: {
            type: "warn",
            title: "空白一栏不能证明里面没数据",
            text: "找不到固定路径、又没有接盘前的清单，或者同容量的设备仍然分不清，就停在这里。先查卷来源和附加记录。旧盘先备份，别用格式化来试。"
          }
        },
        {
          id: "signatures",
          heading: "把候选盘再单独查一次",
          paragraphs: [
            "在同一个终端中，把第一行引号内的占位符换成已核实的新盘完整路径。`disk` 是给这个路径起的临时变量名。下面三行只读取设备信息。`wipefs` 在这里不带擦除选项，只列出识别到的签名。"
          ],
          code: {
            label: "核对整盘、子设备和签名",
            content: "disk='/dev/REPLACE_WITH_VERIFIED_NEW_DISK'\nlsblk -o NAME,SIZE,TYPE,FSTYPE,UUID,MOUNTPOINT \"$disk\"\nsudo wipefs \"$disk\""
          },
          callout: {
            type: "warn",
            title: "可以继续的条件",
            text: "必须确认它是刚创建的空卷，只有一行 disk，没有分区、文件系统、挂载点、签名和报错。若出现 ext4、xfs、LVM2_member、gpt 等任何标记，停下。未发现签名也不能替代来源核对。"
          }
        },
        {
          id: "format",
          heading: "只对确认过的新空盘建一次文件系统",
          paragraphs: [
            "**格式化会破坏原有数据。** 再用 `echo \"$disk\"` 对一遍设备路径。满足上一节全部条件，且已有所需备份后，才在同一终端手动输入 `sudo mkfs.ext4 -L webdata \"$disk\"`。只执行一次。遇到已有文件系统、设备忙或其他异常提示，取消操作，别加参数强制执行。",
            "完成后执行下面的只读检查。TYPE 应该是 ext4。复制 UUID 等号后引号内的值。UUID 是这个文件系统自己的编号，重启后磁盘换了设备名，Linux 仍能凭它找到文件系统。"
          ],
          code: {
            label: "读取文件系统编号",
            content: "sudo blkid \"$disk\""
          }
        },
        {
          id: "fstab",
          heading: "把 UUID 和目录写到同一行",
          paragraphs: [
            "`/etc/fstab` 记录开机时哪些文件系统应该挂到哪里。本例使用全新的 `/srv/web-data`。先运行 `sudo mkdir /srv/web-data`。若提示目录已存在，先确认没有挂载、文件或应用在用，另选一个新的空目录更稳妥。挂载会暂时遮住目录里原来的文件。",
            "执行 `sudo cp -a /etc/fstab /etc/fstab.before-web-data` 留一份备份，若已有同名备份就改用新文件名。用 `sudoedit /etc/fstab` 打开原文件。确认 UUID 和目标目录都没被其他行用到，才在末尾加下面这一行，把占位符换成刚才的 UUID，不带引号。"
          ],
          code: {
            label: "配置文件中的一行，别粘到终端执行",
            content: "UUID=REPLACE_WITH_YOUR_UUID /srv/web-data ext4 defaults,_netdev,nofail 0 2"
          },
          callout: {
            type: "tip",
            title: "两个选项各管什么？",
            text: "_netdev 提醒系统按依赖网络的存储安排挂载顺序。nofail 允许系统在数据盘缺席时继续启动。此时目录仍可能存在，所以写入数据前还得查它实际挂在了哪里。"
          }
        },
        {
          id: "verify",
          heading: "先不重启，试着只挂这一块盘",
          paragraphs: [
            "保存后先验证配置，再让 systemd 重新读取。下面的 `&&` 让前一步出错时后续操作停下来。只给 mount 一个目录，正好能检验它能否按 fstab 找到正确的盘。"
          ],
          code: {
            label: "逐项核对输出",
            content: "sudo findmnt --verify --verbose &&\nsudo systemctl daemon-reload &&\nsudo mount /srv/web-data &&\nfindmnt --mountpoint /srv/web-data -o TARGET,SOURCE,FSTYPE,UUID &&\ndf -hT / /srv/web-data"
          },
          callout: {
            type: "warn",
            title: "有错误就先保持当前会话",
            text: "核对输出里的 UUID、ext4 和目录。df 应该分别列出 / 和 /srv/web-data，新空间在后一行，根目录的容量会保持原样。若报错，别重启或再格式化。对照备份修正或注释刚加的那一行，重新验证、重载，查明原因再继续。"
          }
        },
        {
          id: "test",
          heading: "能看到目录，还要确认文件写到了新盘",
          paragraphs: [
            "确认 UUID 一致后，用下面的命令在挂载点建一个临时空文件，然后看这个文件属于哪个文件系统。记下输出的文件名，测试完成只清理这个空文件。"
          ],
          code: {
            label: "验证写入位置",
            content: "findmnt --mountpoint /srv/web-data &&\nprobe=$(sudo mktemp /srv/web-data/check.XXXXXX) &&\necho \"$probe\" &&\nfindmnt -T \"$probe\" -o TARGET,SOURCE,FSTYPE,UUID"
          },
          callout: {
            type: "tip",
            title: "下次启动后再查一次",
            text: "在安排好的重启后，应用写入前再执行 findmnt --mountpoint /srv/web-data，确认目录挂在新盘上。普通用户写不了时，按实际服务账号给子目录授权，别把整块盘设为所有人可写。"
          }
        },
        {
          id: "oci-start",
          heading: "OCI-Start 显示已挂载，Linux 里还要看什么？",
          consolePath: ["OCI-Start（Redwood）", "块存储与快照", "独立数据盘"],
          paragraphs: ["选原来的租户和区域，点刷新，在 `web-data` 这一行核对关联实例。这里回答「盘接给了哪台机器」。登录这台机器后，`findmnt` 才能回答「哪个目录正在用这块盘」。", "云端已经附加，系统里却查不到目录时，回到上一节核对 UUID 和配置。别重复点挂载，也别先分离正在使用的卷。"]
        }
      ]
    },
    en: {
      title: "OCI says Attached. Why is the disk missing from df?",
      shortTitle: "Mount a data volume at boot",
      summary: "Continue with the new 50 GB disk. Verify its identity, create ext4, mount it at /srv/web-data by UUID and test the boot configuration in your current session.",
      note: "Attached describes the cloud connection. lsblk lists devices that Linux can see. df reports mounted file systems. A blank volume needs a file system and a directory where applications can reach it.",
      tags: ["Linux", "fstab", "UUID"],
      sections: [
        {
          id: "attachment",
          heading: "Match the instance, volume and attachment",
          consolePath: ["Storage", "Block Volumes", "web-data", "Attached instances"],
          paragraphs: [
            "Continue from [attaching the data volume](./attach-data-volume.html). Use a systemd-based Ubuntu or Oracle Linux test VM. Here `web-data` is a **new, unused, paravirtualized read/write volume** attached exclusively to this VM. This exercise uses one ext4 file system on the whole device without a partition table.",
            "Compare the volume OCID, size and VM, and note the Device path selected at attachment. Stop here for iSCSI, shared, restored, cloned or [previously used disks](./unattached-volumes.html). Existing data requires its original layout and file system."
          ],
          shot: {
            file: "data-mount-attached.png",
            caption: "Read State and Attachment type together. The lab shows iSCSI, illustrating why Attached alone is insufficient. Proceed only for Paravirtualized."
          }
        },
        {
          id: "identify",
          heading: "Tell two 50 GB disks apart",
          paragraphs: [
            "Sign in to the matched VM and compare the output with the inventory from before attachment. The first command finds the root file system. Trace it through partitions or logical volumes in the second command and exclude every disk backing it.",
            "Where supported, the last command shows which device a path such as `/dev/oracleoci/oraclevdb` points to. Match the path recorded in the Console. Device letters can change across boots."
          ],
          code: {
            label: "Read-only checks",
            content: "findmnt -no SOURCE,FSTYPE /\nlsblk -o NAME,SIZE,TYPE,FSTYPE,UUID,MOUNTPOINT\nls -l /dev/oracleoci/ 2>/dev/null"
          },
          callout: {
            type: "warn",
            title: "A blank field cannot prove a disk is empty",
            text: "Stop if you have neither a consistent path nor a before-and-after inventory, or if matching sizes leave any doubt. Check the volume history. Protect existing data before any changes."
          }
        },
        {
          id: "signatures",
          heading: "Inspect just the candidate device",
          paragraphs: [
            "In the same terminal replace the placeholder with the full verified device path. The shell variable `disk` keeps that path for this session. These commands inspect the device. With no erase options, `wipefs` lists recognized signatures."
          ],
          code: {
            label: "Inspect the disk, children and signatures",
            content: "disk='/dev/REPLACE_WITH_VERIFIED_NEW_DISK'\nlsblk -o NAME,SIZE,TYPE,FSTYPE,UUID,MOUNTPOINT \"$disk\"\nsudo wipefs \"$disk\""
          },
          callout: {
            type: "warn",
            title: "Proceed only after positive identification",
            text: "Confirm a newly created empty volume, a single disk row and no partitions, file system, mount point, signatures or command errors. Stop for ext4, xfs, LVM2_member, gpt or any other marker. No signature alone is insufficient."
          }
        },
        {
          id: "format",
          heading: "Create the file system once on the new blank disk",
          paragraphs: [
            "**Formatting destroys existing data.** Recheck the path with `echo \"$disk\"`. Only after every check above passes and needed backups exist, manually type `sudo mkfs.ext4 -L webdata \"$disk\"` in the same terminal. Run it once. Cancel on an existing file system, busy device or unexpected warning. Never force this step.",
            "After success, run the check below. Expect TYPE to be ext4. Copy the value in quotes after UUID. This file system identifier lets Linux find it even if the device name changes after a reboot."
          ],
          code: {
            label: "Read the file system UUID",
            content: "sudo blkid \"$disk\""
          }
        },
        {
          id: "fstab",
          heading: "Pair the UUID with an empty directory",
          paragraphs: [
            "`/etc/fstab` records which file systems to mount at startup. Run `sudo mkdir /srv/web-data` for a new directory. If it exists, check for mounts, files or applications and choose a fresh empty directory. Mounting hides any previous contents.",
            "Back up the file with `sudo cp -a /etc/fstab /etc/fstab.before-web-data`, choosing a different backup name if it exists. Open the original with `sudoedit /etc/fstab`. Check for duplicate UUIDs and mount points. Append one line, replacing the placeholder with your UUID without quotes."
          ],
          code: {
            label: "Add this line to /etc/fstab",
            content: "UUID=REPLACE_WITH_YOUR_UUID /srv/web-data ext4 defaults,_netdev,nofail 0 2"
          },
          callout: {
            type: "tip",
            title: "What do these options do?",
            text: "_netdev schedules the mount as network-dependent storage. nofail allows boot to continue with a missing data disk. The directory can still exist when the disk is absent, so verify the mount before writing."
          }
        },
        {
          id: "verify",
          heading: "Test this one mount before rebooting",
          paragraphs: [
            "Validate the file and ask systemd to reload. The `&&` chain stops on an error. Giving mount only the directory tests whether the fstab entry resolves to the right device."
          ],
          code: {
            label: "Check each result",
            content: "sudo findmnt --verify --verbose &&\nsudo systemctl daemon-reload &&\nsudo mount /srv/web-data &&\nfindmnt --mountpoint /srv/web-data -o TARGET,SOURCE,FSTYPE,UUID &&\ndf -hT / /srv/web-data"
          },
          callout: {
            type: "warn",
            title: "Stay signed in if validation fails",
            text: "Match the UUID, ext4 and mount point. In df, look for separate rows for / and /srv/web-data. The second row shows the new space. The root volume keeps its original size. On error, defer rebooting and do not reformat. Compare with the backup, fix or comment out the new line, validate and reload again before investigating further."
          }
        },
        {
          id: "test",
          heading: "Verify where a new file actually lands",
          paragraphs: [
            "Once the UUID matches, create one temporary file and identify its file system with the commands below. Keep the printed filename and remove only this test file after checking."
          ],
          code: {
            label: "Verify the destination",
            content: "findmnt --mountpoint /srv/web-data &&\nprobe=$(sudo mktemp /srv/web-data/check.XXXXXX) &&\necho \"$probe\" &&\nfindmnt -T \"$probe\" -o TARGET,SOURCE,FSTYPE,UUID"
          },
          callout: {
            type: "tip",
            title: "Check after the next scheduled reboot",
            text: "After the next scheduled reboot, run findmnt --mountpoint /srv/web-data before application writes. Grant the service account access to a dedicated subdirectory if required. Keep the whole disk private."
          }
        },
        {
          id: "oci-start",
          heading: "Check both sides of the attachment in OCI-Start",
          consolePath: ["OCI-Start (Redwood)", "Block Storage & Snapshots", "Block Volumes"],
          paragraphs: [
            "Refresh the same tenant and region and check the VM associated with `web-data`. The panel identifies the attached VM. Inside Linux, `findmnt` identifies the directory using that disk.",
            "If the attachment exists but the directory is missing in Linux, review the UUID and mount configuration. Avoid duplicate attachments and keep active volumes connected."
          ]
        }
      ]
    }
  }
);
