/* OCI-Start Guides Data — Part 1 (Articles 01–05, original author-voice bilingual content) */
window.OCI_GUIDES = window.OCI_GUIDES || [];

window.OCI_GUIDES.push(
  {
    id: "concepts-free-tier",
    num: "01",
    stage: "basics",
    image: "../assets/guides/concepts-free-tier.webp",
    readMin: 5,
    zh: {
      title: "刚拿到甲骨文号别乱点：核心概念、账号类型与免费额度怎么算",
      shortTitle: "核心概念与免费额度",
      summary: "把租户、区间、可用性域、OCID 和永久免费额度一次讲透，避免刚上手就把 200GB 启动盘一口气分完。",
      note: "我自己刚开始用 OCI 的时候，也被控制台里满屏的 Tenancy、Compartment、OCID 绕晕过。其实日常用得上的概念就五六个，花 5 分钟理顺，后面不管看文档还是用 OCI-Start 都不会抓瞎。",
      tags: ["Free Tier", "200GB 额度", "基础概念"],
      sections: [
        {
          id: "core-terms",
          heading: "控制台里最常碰到的 5 个词",
          paragraphs: [
            "甲骨文云（OCI）的命名和阿里云、AWS 稍微有点不一样，别被吓住，对照下面这几个意思就行："
          ],
          list: [
            "Tenancy（租户）：就是你的整个账号根容器。登录官网第一页填的 Cloud Account Name 就是它。",
            "Compartment（区间）：可以理解成租户里面的文件夹，用来把实例、网络、存储分组隔开。个人用户基本全程放在默认的 root 区间就够了。",
            "Region 与 Availability Domain（区域 / AD）：Region 是大区（比如东京、新加坡、圣何塞），AD 是大区里的物理机房（AD-1 / AD-2 / AD-3）。抢 ARM 经常要切换不同 AD 试试。",
            "Shape（实例规格）：机器的 CPU 和内存配置，最常见的是免费 AMD（VM.Standard.E2.1.Micro）和免费 ARM（VM.Standard.A1.Flex）。",
            "OCID：OCI 里所有资源的唯一身份证号，长得像 ocid1.tenancy.oc1..xxxx。后面配 API 密钥时，租户 OCID 和用户 OCID 都靠它认人。"
          ]
        },
        {
          id: "account-types",
          heading: "免费号、试用号、升级号（PAYG）有什么区别",
          paragraphs: [
            "很多人分不清自己手里是什么状态，尤其刚注册前 30 天界面上会显示赠金余额，以为 30 天后机器就没了。其实按阶段看很简单："
          ],
          list: [
            "30 天试用期（Free Trial）：自带 300 美元试用赠金，可以开付费规格体验，也可以顺手开永久免费机型。注意：别拿赠金开一堆付费盘和公网负载均衡忘了关，试用期一结束这些付费资源会被停掉。",
            "永久免费账号（Always Free）：30 天赠金到期后自动转成这个状态，只要资源都在 Always Free 额度内，机器可以一直跑，不会扣费。缺点是热门区域 ARM 经常提示 Out of capacity（库存不足）。",
            "按量付费升级号（PAYG）：绑卡升级后解除免费号的配额限制，开 ARM 成功率高很多，也能用官方支持和更多云服务。只要你开的资源依然严格卡在免费额度里，账单照样是 0 元。"
          ],
          callout: {
            type: "warn",
            title: "升级 PAYG 后最容易踩的坑",
            text: "升级号不是“随便开都不收费”。超出的引导卷容量、付费机型、超过每月 10TB 的出站流量都会真实扣款。建议升级完第一时间去「预算」里设一个 1 美元预警，心里踏实。"
          }
        },
        {
          id: "quota-math",
          heading: "永久免费额度怎么分最划算（别一把把 200GB 用光）",
          paragraphs: [
            "官方给每个账号的 Always Free 计算和存储核心额度是：2 台 1/8 OCPU + 1GB 内存的 AMD 机器、总共 4 OCPU + 24GB 内存的 ARM 额度（可拆成 1~4 台），以及总共 200GB 的块存储/引导卷额度。",
            "注意！每开一台机器，系统盘（Boot Volume）默认最小就是 47GB（通常写 50GB）。算笔账就知道为什么好多人开到第三台就报错："
          ],
          list: [
            "稳妥 4 机方案（刚好吃满 200GB）：2 台 AMD（各 50GB）+ 2 台 ARM（各 2C12G + 50GB）= 4 台机器，磁盘总计 200GB，一点不浪费。",
            "大内存 3 机方案：2 台 AMD（各 50GB）+ 1 台满血 ARM（4C24G + 100GB）= 3 台机器，总共 200GB，适合跑 Docker 或大内存服务。",
            "千万别干的事：第一台 ARM 顺手把引导卷拉到 200GB，后面你想再补两台 AMD 会直接提示磁盘超免费额度。"
          ]
        },
        {
          id: "oci-start-tip",
          heading: "在 OCI-Start 里怎么一眼看清账号状态",
          paragraphs: [
            "如果你手里不止一个租户，每次去官网切账号看配额、查账单会很折腾。"
          ],
          callout: {
            type: "tip",
            title: "用 OCI-Start 更省事",
            text: "把租户导入 OCI-Start 后，在「租户管理」里点批量测活，面板会自动识别免费号 / 试用号 / PAYG 升级号；在「云体检与预算」里还能直接配月度 0 元/低额度预算告警和出站流量超限自动关机。"
          }
        }
      ]
    },
    en: {
      title: "Before Clicking Around in OCI: Core Terms, Account Tiers, and Free Tier Math",
      shortTitle: "Core Concepts & Free Tier",
      summary: "Get Tenancy, Compartments, ADs, OCIDs, and Always Free limits straight in 5 minutes—and avoid burning your entire 200GB disk budget on one VM.",
      note: "When I first opened the Oracle Cloud console, terms like Tenancy, Compartment, and OCID felt unnecessarily cryptic. In practice, you only need five or six concepts for day-to-day work. Nail these down once and everything else clicks.",
      tags: ["Free Tier", "200GB Quota", "Fundamentals"],
      sections: [
        {
          id: "core-terms",
          heading: "The 5 Console Terms You Actually Need",
          paragraphs: [
            "Oracle Cloud uses slightly different vocabulary from AWS or GCP. Here is the plain-English cheat sheet:"
          ],
          list: [
            "Tenancy: The root account container—the Cloud Account Name you type on the first sign-in screen.",
            "Compartment: Think of it as a folder inside your tenancy for grouping VMs, networks, and disks. For personal setups, keeping everything in the default root compartment is totally fine.",
            "Region & Availability Domain (AD): A Region is a geographic location (Tokyo, Singapore, San Jose, etc.); AD-1/AD-2/AD-3 are isolated data centers inside it. When ARM stock is tight, trying another AD often works.",
            "Shape: The CPU/RAM profile. The Always Free staples are AMD (VM.Standard.E2.1.Micro) and flexible ARM (VM.Standard.A1.Flex).",
            "OCID: Every OCI object's unique ID (looks like ocid1.tenancy.oc1..xxxx). You will copy Tenancy and User OCIDs when wiring up API keys."
          ]
        },
        {
          id: "account-types",
          heading: "Free Trial vs. Always Free vs. PAYG",
          paragraphs: [
            "People often see trial credits during the first 30 days and worry their servers will vanish afterward. Here is what each state really means:"
          ],
          list: [
            "30-Day Free Trial: Comes with $300 in trial credits to test paid services alongside Always Free shapes. Just clean up any paid volumes or load balancers before day 30 so nothing stalls.",
            "Always Free: Once trial credits expire, your account settles here. Anything inside Always Free limits runs indefinitely at $0, though popular regions frequently report Out of capacity for ARM.",
            "Pay-As-You-Go (PAYG): Upgrading removes Free Tier throttling and makes ARM provisioning dramatically easier. As long as your usage stays inside Always Free caps, your monthly bill is still $0."
          ],
          callout: {
            type: "warn",
            title: "Watch out after upgrading to PAYG",
            text: "PAYG lifts safety rails too. Extra boot volume GBs, paid shapes, or egress above 10 TB/month are billed for real. Set a $1 budget alert immediately after upgrading so there are no surprises."
          }
        },
        {
          id: "quota-math",
          heading: "Splitting Always Free Quotas Without Painting Yourself Into a Corner",
          paragraphs: [
            "Always Free gives you 2 AMD micro VMs (1/8 OCPU, 1GB RAM each), a shared pool of 4 OCPU + 24GB RAM for ARM (split across 1–4 VMs), and 200GB total block/boot volume storage.",
            "Here is the trap: every VM's boot volume starts at ~47GB (usually rounded to 50GB). Do the math before clicking Create:"
          ],
          list: [
            "Balanced 4-VM split (200GB exact): 2× AMD (50GB each) + 2× ARM (2C/12G, 50GB each) = 4 machines using all 200GB cleanly.",
            "Heavy-duty 3-VM split: 2× AMD (50GB each) + 1× full ARM (4C/24G, 100GB) = great for Docker stacks or memory-hungry workloads.",
            "What not to do: Giving your first ARM instance all 200GB—you will hit the free storage ceiling the moment you try to launch a second VM."
          ]
        },
        {
          id: "oci-start-tip",
          heading: "Checking Account Status Across Tenancies",
          paragraphs: [
            "Logging in and out of the web console just to check tiers and quotas gets old fast."
          ],
          callout: {
            type: "tip",
            title: "Faster in OCI-Start",
            text: "Import your tenancies into OCI-Start and run batch health checks to spot Free Tier, Trial, and PAYG accounts at a glance—and turn on budget alerts plus automatic traffic-cap shutdowns from one screen."
          }
        }
      ]
    }
  },
  {
    id: "region-speed-test",
    num: "02",
    stage: "basics",
    image: "../assets/guides/region-speed-test.webp",
    readMin: 4,
    zh: {
      title: "主区域怎么挑？别盲跟风，先测延迟再看订阅规则",
      shortTitle: "区域选择与延迟测速",
      summary: "Home Region 选定后不能改，本文讲清楚选区时的线路、库存和免费额度权衡，以及怎么提前实测各区延迟。",
      note: "选区是注册甲骨文唯一“不可逆”的决定——Home Region 定了就改不了。很多人听别人说某个区好就闭眼选，结果自己本地宽带绕路延迟 300ms，或者热门区常年没货。",
      tags: ["Home Region", "区域测速", "区域订阅"],
      sections: [
        {
          id: "home-region-rule",
          heading: "先搞明白：主区域（Home Region）和订阅区域的关系",
          paragraphs: [
            "你注册账号时选的那个区域就是 Home Region。所有 IAM 用户、权限策略都在主区域管理，而 Always Free 的免费计算资源也只绑定在主区域生效。",
            "升级 PAYG 后虽然可以订阅其他商业区域（Region Subscription），但在非主区域开出来的机器是按量计费的，不走永久免费额度。所以哪怕以后打算升级，主区域也一定要认真挑。"
          ],
          callout: {
            type: "warn",
            title: "别随便点订阅一堆新区域",
            text: "在 OCI 控制台的「区域管理」里，订阅一个新区域操作是不可撤销的（无法退订）。没实际跨区部署需求的话，保持默认主区域最干净。"
          }
        },
        {
          id: "how-to-choose",
          heading: "挑区域看这 3 个维度，不要只看网上的“神区”",
          paragraphs: [
            "不同运营商（电信 / 联通 / 移动）和不同地区访问同一个 OCI 机房，体验差别可能非常大："
          ],
          list: [
            "看你自己的实测延迟与丢包：日本（东京 / 大阪）、韩国（春川 / 首尔）、新加坡物理距离近，但晚高峰部分线路可能拥堵；美西（圣何塞 / 凤凰城）跨洋延迟高一点，但很多时候更稳、机器库存也更宽松。",
            "看 ARM 库存压力：越多人扎堆的热门区（尤其是新加坡、东京、春川），免费号抢 ARM 的排队时间越长；相对冷门的欧美或中东/南美区库存宽裕，但要先测清楚你的业务能不能接受那个延迟。",
            "看是否需要多 AD：部分大型区域（如凤凰城、阿什本、法兰克福、伦敦）有 3 个可用性域（AD-1~3），调度和抢机时的回旋余地比单 AD 区域更大。"
          ]
        },
        {
          id: "speed-test-steps",
          heading: "怎么在开机器前就把延迟摸清楚",
          paragraphs: [
            "不用到处找来路不明的测速 IP，OCI 每个商业区域都有公开的对象存储端点，直接在浏览器发探测请求就能看到大致 RTT 排序。",
            "测试的时候建议挑两个时间点：工作日白天测一次，晚上 20:00–23:00 再测一次，晚高峰不炸线的区域才是真稳。"
          ],
          callout: {
            type: "tip",
            title: "用 OCI-Start 直接浏览器测 45+ 区域",
            text: "在 OCI-Start 左侧打开「区域延迟测试」，不用配任何密钥就能一键并发测遍全球 45+ 个 OCI 商业区域；已经开了机器的话，还能在「VPS 监控」里挂探针持续盯电信 / 联通 / 移动三网丢包。"
          }
        }
      ]
    },
    en: {
      title: "Picking an OCI Home Region: Measure First, Follow Hype Last",
      shortTitle: "Regions & Latency Testing",
      summary: "Your Home Region is permanent and anchors your Always Free compute quota. Here is how to balance latency, ARM stock, and AD count before committing.",
      note: "Choosing your Home Region is the one truly irreversible choice when opening an OCI account. Too many people pick whatever region is trending online, only to discover their ISP routes around the globe or ARM stock stays dry for weeks.",
      tags: ["Home Region", "Latency Test", "Subscriptions"],
      sections: [
        {
          id: "home-region-rule",
          heading: "Home Region vs. Subscribed Regions",
          paragraphs: [
            "Your Home Region holds your IAM identities and policies—and crucially, Always Free compute resources only count inside your Home Region.",
            "PAYG accounts can subscribe to extra commercial regions, but resources launched outside your Home Region are billed normally. That makes getting the Home Region right worth a few minutes upfront."
          ],
          callout: {
            type: "warn",
            title: "Region subscriptions cannot be undone",
            text: "Once you subscribe a tenancy to an extra region in the console, OCI does not let you unsubscribe. Only add regions you actually intend to deploy into."
          }
        },
        {
          id: "how-to-choose",
          heading: "Three Things That Actually Matter",
          paragraphs: [
            "Ignore blanket rankings—routing varies dramatically by ISP and location:"
          ],
          list: [
            "Your own latency & packet loss: Nearby APAC regions (Tokyo, Osaka, Seoul, Singapore) offer low RTT, while US West (San Jose, Phoenix) or Europe (Frankfurt, London) can be steadier during peak hours depending on your carrier.",
            "ARM capacity pressure: The most crowded free-tier regions see the fiercest A1.Flex contention. Less hyped regions often provision faster if the latency fits your use case.",
            "Multi-AD availability: Major regions like Phoenix, Ashburn, Frankfurt, and London have 3 Availability Domains (AD-1 through AD-3), giving you three separate pools to try when capacity is tight."
          ]
        },
        {
          id: "speed-test-steps",
          heading: "Test Both Daytime and Peak Evening Hours",
          paragraphs: [
            "Every commercial OCI region exposes public Object Storage endpoints, so you can gauge round-trip times straight from your browser before launching anything.",
            "Run a pass during the day and another during local evening peak hours—a region that stays flat at 9 PM beats one that looks fast only at noon."
          ],
          callout: {
            type: "tip",
            title: "Built right into OCI-Start",
            text: "Open the Region Latency Test in OCI-Start to benchmark 45+ OCI commercial regions directly from your browser, and use the built-in probe monitor to track ongoing packet loss once your instances are live."
          }
        }
      ]
    }
  },
  {
    id: "iam-password-policy",
    num: "03",
    stage: "security",
    image: "../assets/guides/iam-password-policy.webp",
    readMin: 6,
    zh: {
      title: "IAM 管理员接管与 120 天密码过期：新号到手先做这两件事",
      shortTitle: "IAM 管理员与密码策略",
      summary: "手把手在身份域里新建备用管理员、调掉烦人的 120 天密码过期限制，顺带解决删不掉/停用不了旧用户的问题。",
      note: "很多人账号放着吃灰三四个月，某天突然想登控制台发现密码过期了，或者单靠一个管理员账号操作心里没底。先把管理员体系和密码策略理顺，以后省掉一半麻烦。",
      tags: ["Identity Domain", "密码永不过期", "管理员权限"],
      sections: [
        {
          id: "create-admin",
          heading: "第一步：在默认域里新建自己的管理员用户",
          consolePath: ["OCI 控制台", "身份与安全", "域", "Default", "用户", "创建用户"],
          paragraphs: [
            "新版 OCI 已经全面切到 Identity Domain（身份域）架构，路径很固定，按上面这条路径点进去就行："
          ],
          steps: [
            "填写用户名和你的常用邮箱（勾选“使用电子邮件地址作为用户名”会更直观）。",
            "在同一个页面下方把该用户勾选加入「Administrators（管理员）」组，提交创建。",
            "去邮箱点开激活链接，设置强密码并绑定好 MFA（下一篇细讲），然后用新账号退出重登一次，确认能正常进控制台且拥有管理权限。"
          ],
          callout: {
            type: "warn",
            title: "一定要先拿新号登进去验证，再动旧账号",
            text: "千万别刚建完新用户还没激活登录，就把原来的管理员给停用了——把自己锁在门外就尴尬了。"
          }
        },
        {
          id: "disable-old-user",
          heading: "为什么有时候停用/删除旧用户会失败？",
          paragraphs: [
            "遇到“无法停用”或“无法删除”按钮灰掉，八成是踩了下面两个限制之一："
          ],
          list: [
            "你当前正登录着这个用户本身：OCI 不允许自己删自己，必须先退出，用新建的管理员账号登录进来再操作。",
            "该用户还是唯一的 Administrators 成员，或者仍绑定着正在生效的 API 密钥/云服务：先确认新管理员已经在 Administrators 组里，再把旧用户下的 API 密钥、授权令牌清干净，先「停用（Deactivate）」观察两天没问题再「删除（Delete）」。"
          ]
        },
        {
          id: "password-120",
          heading: "第二步：改掉 120 天强制密码过期策略",
          consolePath: ["身份与安全", "域", "Default", "安全", "密码策略", "Standard Password Policy"],
          paragraphs: [
            "OCI 默认域里的密码策略默认设了有效期（常见 120 天），一到日子登录就会逼着你改密，甚至因为原邮箱收不到重置信导致卡住。调成不过期非常快："
          ],
          steps: [
            "进入 身份与安全 → 域 → Default 域 → 左侧点「安全（Security）」→「密码策略（Password policies）」。",
            "点进「标准密码策略（Standard Password Policy）」→ 点右上角「编辑（Edit）」。",
            "找到「密码到期时间（Password expires after）」一项，直接留空或设为 0（永不过期），保存生效。"
          ],
          callout: {
            type: "tip",
            title: "在 OCI-Start 面板里也能管 IAM 与密码策略",
            text: "导入拥有身份管理权限的租户后，在 OCI-Start 的「用户与安全」页面可以直接查看域用户、调整密码策略以及管理邮箱 MFA，不用每次都在官网多层菜单里翻找。"
          }
        }
      ]
    },
    en: {
      title: "IAM Admin Setup & Fixing the 120-Day Password Expiry Trap",
      shortTitle: "IAM Admins & Password Policy",
      summary: "Create a backup admin in your Identity Domain, disable the annoying 120-day forced password rotation, and understand why old users sometimes refuse to deactivate.",
      note: "Leave an OCI account untouched for four months and you may come back to an expired password prompt. Spending five minutes on your Identity Domain admins and password policy right away prevents painful lockouts later.",
      tags: ["Identity Domain", "No Expiry", "IAM Admin"],
      sections: [
        {
          id: "create-admin",
          heading: "Step 1: Create Your Own Admin User in the Default Domain",
          consolePath: ["OCI Console", "Identity & Security", "Domains", "Default", "Users", "Create user"],
          paragraphs: [
            "Modern OCI tenancies use Identity Domains. Follow the console path above:"
          ],
          steps: [
            "Enter your name and email address (using email as username keeps logins clean).",
            "Scroll to Groups on the same creation form, check Administrators, and create the user.",
            "Open the activation email, set a strong password, enroll MFA, and sign in with the new admin account in an incognito window to confirm full console access."
          ],
          callout: {
            type: "warn",
            title: "Verify the new admin before touching the old one",
            text: "Never deactivate or remove the original admin until you have actually signed in with the new user and confirmed it can open Identity & Security settings."
          }
        },
        {
          id: "disable-old-user",
          heading: "Why Deactivating or Deleting an Old User Sometimes Fails",
          paragraphs: [
            "If the Deactivate or Delete action fails or appears disabled, it is almost always one of two safeguards:"
          ],
          list: [
            "You are signed in as that same user: OCI blocks self-deletion. Sign out and sign back in with your new admin first.",
            "The user is still the sole active administrator or still owns active API keys/tokens: verify your new user is in the Administrators group, clear old API keys on the legacy user, deactivate first, and delete once you confirm nothing depends on it."
          ]
        },
        {
          id: "password-120",
          heading: "Step 2: Turn Off the 120-Day Password Expiration",
          consolePath: ["Identity & Security", "Domains", "Default", "Security", "Password policies", "Standard Password Policy"],
          paragraphs: [
            "By default, OCI's Standard Password Policy forces a password reset every 120 days. Turning expiration off takes less than a minute:"
          ],
          steps: [
            "Go to Identity & Security → Domains → Default → Security → Password policies.",
            "Open Standard Password Policy and click Edit.",
            "Clear or set Password expires after to 0 (never expires), then save."
          ],
          callout: {
            type: "tip",
            title: "Manage IAM & policies inside OCI-Start",
            text: "Once your tenant is connected, OCI-Start's Identity & Security view lets you inspect domain users, tweak password policies, and configure email MFA without hunting through nested console menus."
          }
        }
      ]
    }
  },
  {
    id: "mfa-bypass-code",
    num: "04",
    stage: "security",
    image: "../assets/guides/mfa-bypass-code.webp",
    readMin: 6,
    zh: {
      title: "MFA 两步验证防锁号指南：TOTP、邮箱验证与绕过码三保险",
      shortTitle: "MFA 与绕过码防锁号",
      summary: "千万别一烦就把 MFA 关了！教你同时配上移动 App、电子邮件验证和备用绕过码，换手机或丢设备也能稳稳进控制台。",
      note: "我见过太多人因为换手机没迁移验证器，直接把甲骨文账号锁死了；也见过嫌麻烦想直接关 MFA 结果被策略拦住。正确姿势不是关闭验证，而是提前备好“三保险”。",
      tags: ["TOTP", "邮箱 MFA", "绕过码"],
      sections: [
        {
          id: "why-not-disable",
          heading: "先说结论：不建议彻底关闭 MFA",
          paragraphs: [
            "现在 OCI 默认域的登录策略基本都强制开启两步验证，而且哪怕能改策略关掉，账号裸奔风险也太高。真正好用的做法是同时配好两套验证手段 + 一组离线绕过码，平时顺手，出事有退路。"
          ]
        },
        {
          id: "totp-app",
          heading: "第一道保险：用通用验证器绑定移动 App（别只绑一个设备）",
          paragraphs: [
            "OCI 提示扫二维码时，很多人以为只能装 Oracle Mobile Authenticator，其实完全不用！任何标准 TOTP 验证器（如 Bitwarden、1Password、Ente Auth、2FAS 或自托管 Vaultwarden）都能直接扫。"
          ],
          steps: [
            "点击控制台右上角头像 → 我的概要信息（My profile）→ 左侧「安全性（Security）」→「两步验证（2-Step Verification）」。",
            "点「启用 / 添加验证方法」→ 选择「移动应用程序（Mobile App）」。",
            "扫二维码的同时，把页面上的密钥明文（Secret Key）顺手抄一份存进你的密码管理器或 OCI-Start 的「MFA 备份」，以后换手机一秒恢复。"
          ]
        },
        {
          id: "email-mfa",
          heading: "第二道保险：开启“电子邮件”作为备用验证方式",
          consolePath: ["身份与安全", "域", "Default", "安全", "MFA", "启用电子邮件"],
          paragraphs: [
            "默认情况下，身份域的 MFA 列表里可能没勾选 Email，所以你个人页看不到邮箱验证选项。先在域设置里打开开关："
          ],
          steps: [
            "进入 身份与安全 → 域 → Default 域 → 左侧「安全（Security）」→「MFA」。",
            "勾选启用「电子邮件（Email）」验证因子并保存。",
            "回到右上角「我的概要信息」→「安全性」→ 添加验证方法，现在就能把你的安全邮箱绑进 MFA 列表了。以后手机不在身边，直接收邮件验证码也能登。"
          ]
        },
        {
          id: "bypass-code",
          heading: "第三道保险：生成绕过码（Bypass Code）当救命底牌",
          paragraphs: [
            "如果连验证器带邮箱同时出状况，绕过码就是最后一张门票。控制台里可以在用户详情页直接签发："
          ],
          steps: [
            "进入 身份与安全 → 域 → Default 域 →「用户」→ 点进你自己的用户详情。",
            "打开「安全（Security）」标签 → 找到「绕过码（Bypass code）」→ 点击「生成（Generate）」。",
            "可以自定义使用次数（例如 3~5 次）和有效期（留空或调长，按域策略上限设置），生成后立即复制到离线加密笔记里保管，用完随时可以重新生成。"
          ],
          callout: {
            type: "tip",
            title: "用 OCI-Start 顺手备份 TOTP 密钥",
            text: "OCI-Start 内置了「MFA 备份」模块，可以统一存放各个云账号的 TOTP 密钥并实时生成 6 位动态码，配合「数据保险库加密」和「加密迁移」，换服务器也不怕丢。"
          }
        }
      ]
    },
    en: {
      title: "Bulletproof OCI MFA: TOTP App, Email Backup, and Bypass Codes",
      shortTitle: "MFA & Bypass Codes",
      summary: "Don't try to strip MFA off your account—set up a three-layer safety net (standard TOTP app, email factor, and bypass codes) so a lost phone never locks you out.",
      note: "Too many people get locked out of OCI when they wipe a phone without exporting their authenticator. The fix isn't turning MFA off—it's setting up a clean backup path before you ever need it.",
      tags: ["TOTP", "Email MFA", "Bypass Code"],
      sections: [
        {
          id: "why-not-disable",
          heading: "Don't Turn MFA Off—Make It Resilient Instead",
          paragraphs: [
            "OCI's default Identity Domain sign-on policies enforce MFA by default, and running a cloud root account without it is asking for trouble. Pair a portable TOTP secret with Email MFA and a stored bypass code so everyday login stays fast while recovery stays painless."
          ]
        },
        {
          id: "totp-app",
          heading: "Layer 1: Standard TOTP App (With Exportable Secret)",
          paragraphs: [
            "You do not have to use Oracle's proprietary authenticator app—standard TOTP apps like Bitwarden, 1Password, 2FAS, or Ente Auth work seamlessly."
          ],
          steps: [
            "Click your profile avatar (top right) → My profile → Security → 2-Step Verification.",
            "Click Enable / Add and choose Mobile App.",
            "Scan the QR code AND save the raw secret key into your password manager (or OCI-Start's MFA Backup) so switching phones later takes seconds."
          ]
        },
        {
          id: "email-mfa",
          heading: "Layer 2: Enable Email as a Secondary MFA Factor",
          consolePath: ["Identity & Security", "Domains", "Default", "Security", "MFA", "Email"],
          paragraphs: [
            "Email verification is often hidden until you allow it at the domain level:"
          ],
          steps: [
            "Go to Identity & Security → Domains → Default → Security → MFA.",
            "Check Email as an allowed factor and save.",
            "Return to My profile → Security → 2-Step Verification and enroll your email address. Now you can verify via email whenever your phone isn't handy."
          ]
        },
        {
          id: "bypass-code",
          heading: "Layer 3: Generate an Offline Bypass Code",
          paragraphs: [
            "Think of a bypass code as your physical spare key if both phone and inbox are temporarily unavailable:"
          ],
          steps: [
            "Open Identity & Security → Domains → Default → Users and click your user record.",
            "Open the Security tab → Bypass code → Generate.",
            "Choose a small usage count and desired expiration window, then store the generated code offline in an encrypted vault."
          ],
          callout: {
            type: "tip",
            title: "Store TOTP secrets safely in OCI-Start",
            text: "OCI-Start includes an MFA Backup tool that generates live 6-digit TOTP codes locally, protected by Data Vault encryption and encrypted migration backups."
          }
        }
      ]
    }
  },
  {
    id: "api-key-least-privilege",
    num: "05",
    stage: "security",
    image: "../assets/guides/api-key-least-privilege.webp",
    readMin: 7,
    zh: {
      title: "创建 OCI API 密钥与最小权限控制：别把最高权限私钥到处放",
      shortTitle: "API 密钥与最小权限",
      summary: "从零生成并获取完整的 OCI API config 配置，再用 IAM 策略把 API 权限收紧到只管实例和网络，顺带排查最常见的 401 报错。",
      note: "平时用管理工具或抢机，大家都离不开 API 密钥。但直接把管理员账号的 API 私钥导出去风险其实不小——万一私钥泄露，别人能把你整个租户连人带号接管。正确做法是给 API 单独建受限用户。",
      tags: ["API Key", "最小权限", "IAM Policy"],
      sections: [
        {
          id: "generate-key",
          heading: "第一步：在控制台生成 API 密钥并拿齐配置段",
          consolePath: ["右上角头像", "用户设置", "API 密钥", "添加 API 密钥"],
          paragraphs: [
            "按上面的控制台路径点进去，也可以从「身份与安全 → 域 → 用户」点进对应账号再进左侧「API 密钥」："
          ],
          steps: [
            "选「生成 API 密钥对（Generate API key pair）」，点「下载私有密钥（Download private key）」把 `.pem` 文件存好（页面关了就再也下不到）。",
            "点「添加（Add）」，弹窗会直接给你一段完整的配置文件预览，把整段复制出来保存好。",
            "核对这 5 个关键字段一个都不能少：`user`、`fingerprint`、`tenancy`、`region`，以及刚才下载的私钥全文。"
          ],
          code: {
            label: "OCI API Config 示例（复制整段即可导入 OCI-Start）",
            content: `[DEFAULT]
user=ocid1.user.oc1..aaaaaaaa...
fingerprint=aa:bb:cc:dd:ee:ff:00:11:22:33:44:55:66:77:88:99
tenancy=ocid1.tenancy.oc1..aaaaaaaa...
region=ap-tokyo-1
key_file=~/.oci/oci_api_key.pem`
          }
        },
        {
          id: "least-privilege",
          heading: "第二步：为什么建议用“最小权限专用 API 用户”？",
          paragraphs: [
            "管理员的 API 密钥可以改密码、删用户、建新管理员；而日常抢机、启停实例、换 IP、看账单其实根本不需要动 IAM。收紧权限只需要 3 步："
          ],
          steps: [
            "在 Default 域里新建一个普通用户（比如 `oci-ops-api`），不要把它拉进 Administrators 组。",
            "新建一个组（比如 `oci-ops-group`），把这个专用用户加进去。",
            "去「身份与安全 → 策略（Policies）」在 root 区间新建一条 Policy，只授予这个组操作实例、网络、卷和只读监控的语句，绝不授予 `manage users` 或 `manage groups`。"
          ],
          code: {
            label: "示例 IAM 最小权限策略（按需删减）",
            content: `Allow group oci-ops-group to manage instance-family in tenancy
Allow group oci-ops-group to manage virtual-network-family in tenancy
Allow group oci-ops-group to manage volume-family in tenancy
Allow group oci-ops-group to read metrics in tenancy
Allow group oci-ops-group to read usage-reports in tenancy`
          },
          callout: {
            type: "tip",
            title: "懒得手动写策略？OCI-Start 支持一键创建受限 API 用户",
            text: "在 OCI-Start 的「租户导入」和「租户管理」里，内置了“创建最小权限专用 API 用户”功能：你用管理员配置导入后，勾选需要的业务模块权限，面板会自动帮你建组、写 Policy、换上新私钥，同时你可以回官网把管理员那把旧 API 密钥直接删掉。"
          }
        },
        {
          id: "fix-401",
          heading: "导入后一直报 401 / 没权限？先查这两点",
          paragraphs: [
            "90% 的鉴权失败不是代码问题，而是下面两个小坑："
          ],
          list: [
            "密钥对不匹配或私钥不完整：检查 `.pem` 开头结尾的 `-----BEGIN PRIVATE KEY-----` / `-----END PRIVATE KEY-----` 有没有漏复制，以及控制台里的 `fingerprint` 和导入配置是否一致。",
            "部署服务器系统时间漂移：OCI 每次 API 请求都要校验时间戳，服务器时间差超过几分钟就会直接 401 NotAuthenticated。在服务器上跑 `timedatectl status` 看一下，不同步就开启 `timedatectl set-ntp true`。"
          ]
        }
      ]
    },
    en: {
      title: "Creating OCI API Keys & Least-Privilege Policies (Stop Handing Out Root Keys)",
      shortTitle: "API Keys & Least Privilege",
      summary: "Generate an OCI API key pair, grab the exact config block, lock API access down to compute/networking with an IAM policy, and fix the two most common 401 errors.",
      note: "Any automation tool needs an OCI API key—but exporting an Administrator API key means anyone who steals that file owns your whole tenancy. Scoping a dedicated least-privilege API user takes five minutes and eliminates that blast radius.",
      tags: ["API Key", "Least Privilege", "IAM Policy"],
      sections: [
        {
          id: "generate-key",
          heading: "Step 1: Generate an API Key Pair in the Console",
          consolePath: ["Profile Avatar", "User settings", "API keys", "Add API key"],
          paragraphs: [
            "Follow the path above (or go through Identity & Security → Domains → Users → select your user → API keys):"
          ],
          steps: [
            "Choose Generate API key pair and click Download private key to save the `.pem` file (you cannot download it again later).",
            "Click Add. Copy the entire Configuration file preview shown in the dialog.",
            "Double-check that you have all five essentials: `user`, `fingerprint`, `tenancy`, `region`, and the full private key text."
          ],
          code: {
            label: "Sample OCI API Config Block",
            content: `[DEFAULT]
user=ocid1.user.oc1..aaaaaaaa...
fingerprint=aa:bb:cc:dd:ee:ff:00:11:22:33:44:55:66:77:88:99
tenancy=ocid1.tenancy.oc1..aaaaaaaa...
region=ap-tokyo-1
key_file=~/.oci/oci_api_key.pem`
          }
        },
        {
          id: "least-privilege",
          heading: "Step 2: Scope a Dedicated Least-Privilege API User",
          paragraphs: [
            "An admin API key can reset passwords and create new admins; everyday instance management, IP swaps, and metrics never need IAM write access. Lock it down in three steps:"
          ],
          steps: [
            "Create a standard user in the Default domain (for example `oci-ops-api`) and keep it OUT of the Administrators group.",
            "Create a group (such as `oci-ops-group`) and add that user to it.",
            "Under Identity & Security → Policies (in the root compartment), attach statements only for compute, networking, volumes, and read-only telemetry—never `manage users` or `manage groups`."
          ],
          code: {
            label: "Sample Scoped IAM Policy",
            content: `Allow group oci-ops-group to manage instance-family in tenancy
Allow group oci-ops-group to manage virtual-network-family in tenancy
Allow group oci-ops-group to manage volume-family in tenancy
Allow group oci-ops-group to read metrics in tenancy
Allow group oci-ops-group to read usage-reports in tenancy`
          },
          callout: {
            type: "tip",
            title: "One-click scoped API user in OCI-Start",
            text: "OCI-Start can create a dedicated least-privilege API user, group, and IAM policy for you automatically during or after tenant import—then you can safely delete the administrator's API key in the OCI console."
          }
        },
        {
          id: "fix-401",
          heading: "Stuck on 401 / Unauthorized After Importing?",
          paragraphs: [
            "Nine times out of ten, it is one of these two culprits:"
          ],
          list: [
            "Mismatched or truncated key: Make sure both `-----BEGIN PRIVATE KEY-----` and `-----END PRIVATE KEY-----` lines are intact and that the `fingerprint` matches the public key uploaded in OCI.",
            "Server clock skew: OCI signs every request with a timestamp. If your host clock drifts by more than a few minutes, OCI rejects every call with 401. Check `timedatectl status` and enable NTP (`timedatectl set-ntp true`)."
          ]
        }
      ]
    }
  }
);
