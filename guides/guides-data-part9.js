/* OCI-Start guides 25–27 */
window.OCI_GUIDES = window.OCI_GUIDES || [];

window.OCI_GUIDES.push(
  {
    id: "lost-mfa-phone",
    num: "25",
    published: "2026-12-14",
    stage: "security",
    readMin: 6,
    cover: "method",
    docs: [
      { zh: "其他登录方法", en: "Alternative login methods", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/usersettings/sign-in-identity-domain-alternative-login-method.htm" },
      { zh: "管理员为用户生成临时绕过码", en: "Generate a bypass code for a user", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/users/generate-bypass-codes-user-accounts.htm" },
      { zh: "登录困难与免费账号支持", en: "Sign-in help and Free Tier support", url: "https://docs.oracle.com/en-us/iaas/Content/GSG/Tasks/signinginIdentityDomain.htm" },
      { zh: "添加或重新登记手机", en: "Register a replacement device", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/mobileauthapp/registering_mobile_devices_with_oma.htm" },
      { zh: "联系 Oracle", en: "Contact Oracle", url: "https://www.oracle.com/corporate/contact/" }
    ],
    zh: {
      title: "手机丢了，没存 OCI 的 MFA 绕过码，怎么重新登录？",
      shortTitle: "手机丢失后的 MFA 恢复",
      summary: "密码通过了，推送却发到了丢失的手机。按有没有备用验证方式、有没有另一位管理员，找到自己能用的恢复入口。",
      note: "先保留电脑上还登录着的窗口。手机确实丢了，先通过设备厂商锁定它，联系运营商保护号码，检查主邮箱有没有陌生登录。有人可能接触到已解锁的手机时，尽快通知管理员处理旧设备和会话。",
      tags: ["MFA 丢失", "绕过码", "在线支持"],
      sections: [
        {
          id: "where",
          heading: "先看你卡在了哪一屏",
          paragraphs: [
            "在自己的电脑上另开隐私窗口，从[控制台](https://cloud.oracle.com/)登录。还没到手机验证就提示用户名或密码有误，先按[登录报错排查](./console-sign-in.html)处理。已经看见 Mobile App Verification，继续看下方。",
            "MFA 就是登录时再核实一次身份。密码是第一步，手机批准、动态码或已登记的安全密钥是第二步。即使重置了密码，验证请求通常还会发到原来那部手机。"
          ]
        },
        {
          id: "method",
          heading: "点验证框下面那行小字",
          paragraphs: [
            "点 **显示其他登录方法**（Show alternative login methods）。这里列出这次登录可以使用的方式。手机上的推送和动态码可能来自同一部手机，两行选项也可能一起失效。",
            "手里还有登记过的 FIDO 安全密钥，就插入并按浏览器提示验证。若提供 Email，先核对遮挡后的地址，确认邮箱安全再收码。只有原手机可选时，直接找管理员。"
          ],
          shot: {
            file: "lost-mfa-alternative.png",
            caption: "没有手机动态码时看 Verify 下方的 Show alternative login methods。备用方式要事先登记或由管理员协助提供。"
          }
        },
        {
          id: "admin",
          heading: "另一位管理员还能登录，请他核对这三项",
          consolePath: ["身份与安全", "域", "所在身份域", "用户管理", "用户"],
          paragraphs: [
            "把云账号名、身份域和用户名通过组织认可的渠道交给管理员。管理员应按既定流程核实本人身份，确认邮箱仍由本人控制。姓名相同也要逐项核对，尤其是一个人同时用了几个身份域时。"
          ],
          steps: [
            "管理员打开目标用户详情。对已登记 MFA 且域允许此方式的用户，在「更多操作」里选 **生成绕过码**（Generate bypass code）。",
            "设一个够本人当场登录的短有效期，使用次数选 Once。生成后按页面提示用 Email 发到核实过的地址。若邮箱也已失控，先处理邮箱安全，改走身份核验流程。",
            "本人回到其他登录方法，选「使用绕过码」，完成一次登录。若域不提供这项，或丢失的设备必须撤销，请管理员按流程重置验证因素并协助重新登记。"
          ],
          callout: {
            type: "warn",
            title: "临时码用过，旧设备还要单独处理",
            text: "临时码只帮你完成验证。管理员重置验证因素则会要求重新登记，可能影响账号的其他验证方式。两人先约好操作时间。"
          }
        },
        {
          id: "support",
          heading: "我是唯一的管理员，免费账号也能联系吗？",
          paragraphs: [
            "可以。Oracle 的登录帮助页给免费账号列出了 Live Chat。打开 [Oracle 联系页面](https://www.oracle.com/corporate/contact/)，在 Chat with Oracle Sales 下面找 Open a live chat。页面语言不同，入口文字可能有差别。"
          ],
          steps: [
            "在聊天窗口选 Get Support，再选 Cloud Infrastructure (OCI) including Free Trial，打开 Cloud Support Chat。填国家或地区和联系邮箱。",
            "说明「我是该租户唯一管理员，手机丢失，没有可用的第二种验证方式，需要协助重新登记 MFA」。准备好欢迎邮件中的云账号名、用户名、身份域、最后成功登录的时间和时区。",
            "按官方渠道完成核验并保存受理编号。无需把密码、私钥、二维码、恢复码或一次性验证码贴进聊天窗口。是否能重置以及需要哪些证明，由支持团队核验后决定。"
          ]
        },
        {
          id: "enroll",
          heading: "新手机能收到推送，再独立登录一次",
          paragraphs: ["按重置后的注册提示，或在「我的概要信息 → 安全性 → 两步验证」中登记新设备。另开一个新窗口从头登录一次，确认请求到了新手机。再核实丢失的设备已移除，旧会话已处理。", "最后[生成一份新的绕过码](./mfa-bypass-code.html)，离线保存在换手机后也能取到的地方。"],
          shot: {
            file: "lost-mfa-enrolled.png",
            caption: "Successfully Enrolled 表示登记完成。点 Done 后再用新设备登录一次。"
          }
        },
        {
          id: "oci-start",
          heading: "OCI-Start 里有 MFA 备份，什么时候能用？",
          consolePath: ["OCI-Start", "我的工具", "MFA 备份"],
          paragraphs: [
            "只有事先在自己信任的面板保存过对应的 TOTP 验证器，且登录页接受这种动态码，才可以按租户和用户名找到它，在官方登录页输入当前码。TOTP 是按时间变化的短码，跟手机推送是两种操作。",
            "仅导入过 API 配置时，面板里没有手机的验证信息。不要把管理员密钥交给别人代办。已更换验证器的，记得核对旧备份是否还适用。"
          ]
        }
      ]
    },
    en: {
      title: "Lost your phone and have no OCI bypass code?",
      shortTitle: "Lost phone and MFA recovery",
      summary: "The password works but the push goes to a lost phone. Choose a recovery route based on enrolled alternatives and access to another administrator.",
      note: "Keep any trusted Console session open. Lock the lost phone through the device provider, protect the number with the carrier and check your primary mailbox for unfamiliar sign-ins. If someone may have access to the unlocked phone, ask your administrator to address the old device and sessions immediately.",
      tags: ["Lost MFA", "Bypass code", "Live chat"],
      sections: [
        {
          id: "where",
          heading: "Identify the screen you reached",
          paragraphs: [
            "On a trusted computer open the [Console](https://cloud.oracle.com/) in a private window. For a username or password error follow [the sign-in checklist](./console-sign-in.html). Continue here if you reached Mobile App Verification.",
            "Multifactor authentication (MFA) asks for a second proof of identity after the password. This may be a push, a changing passcode or a registered security key. A password reset usually leaves the phone enrollment in place."
          ]
        },
        {
          id: "method",
          heading: "Open the link under the verification prompt",
          paragraphs: [
            "Select **Show alternative login methods**. The list reflects what you can use for this sign-in. Push and mobile passcodes can both depend on the same lost phone.",
            "If you have a registered FIDO key, use it and follow the browser prompt. If Email appears, verify the masked address and secure the mailbox before requesting a code. When all options depend on the lost device, contact an administrator."
          ],
          shot: {
            file: "lost-mfa-alternative.png",
            caption: "With no mobile passcode, follow Show alternative login methods below Verify. Alternatives require prior enrollment or administrator help."
          }
        },
        {
          id: "admin",
          heading: "Ask another administrator to check three details",
          consolePath: ["Identity & Security", "Domains", "Your domain", "User management", "Users"],
          paragraphs: [
            "Give the administrator the cloud account name, identity domain and username through an approved channel. They should verify your identity and access to the registered mailbox, especially when a name exists in several domains."
          ],
          steps: [
            "The administrator opens the matching user. For a user enrolled in MFA where the domain permits it, select More actions → **Generate bypass code**.",
            "Choose a short expiry that allows immediate sign-in and select Once. Generate the code and use Email to deliver it to the verified address. If the mailbox is compromised, secure it first and use the organization’s identity recovery process.",
            "Under alternative login methods select Use a bypass code and finish signing in. If unavailable or if the lost device needs revocation, have the administrator reset factors and supervise enrollment again."
          ],
          callout: {
            type: "warn",
            title: "Retire the old device too",
            text: "The temporary code completes a verification challenge. Resetting factors restarts enrollment and can affect other methods on the account. Coordinate the timing with the administrator."
          }
        },
        {
          id: "support",
          heading: "Get help as the only administrator, including on Free Tier",
          paragraphs: [
            "Yes. Oracle lists live chat for Free Tier sign-in and MFA issues. Open [Oracle Contacts](https://www.oracle.com/corporate/contact/) and find Open a live chat under Chat with Oracle Sales. Labels may vary by locale."
          ],
          steps: [
            "In chat select Get Support, Cloud Infrastructure (OCI) including Free Trial, then Cloud Support Chat. Enter your country or region and contact email.",
            "Explain that you are the only administrator, have lost the phone, have no working second factor and need help enrolling again. Have the cloud account name from the welcome email, domain, username and last successful sign-in time with time zone ready.",
            "Complete verification through the official channel and keep the case reference. Keep passwords, private keys, QR codes, recovery codes and one-time codes out of chat. Support determines the evidence and recovery options."
          ]
        },
        {
          id: "enroll",
          heading: "Prove the replacement works in a fresh session",
          paragraphs: [
            "Use the enrollment prompt after a reset or My profile → Security → 2-Step verification to register the new device. Sign in from scratch in another private session and confirm that the new phone receives the challenge. Verify removal of the lost device and review old sessions.",
            "Finally, [generate a fresh bypass code](./mfa-bypass-code.html) and keep it offline somewhere accessible without that phone."
          ],
          shot: {
            file: "lost-mfa-enrolled.png",
            caption: "Successfully Enrolled confirms registration. Select Done and try a new sign-in with the replacement device."
          }
        },
        {
          id: "oci-start",
          heading: "When an OCI-Start MFA backup can help",
          consolePath: ["OCI-Start", "Tools", "MFA backup"],
          paragraphs: [
            "This works only if you previously saved the matching time-based authenticator in your trusted panel and the sign-in page accepts its passcodes. Match tenant and username, then enter the current TOTP code on the official page. A time-based code works differently from a push approval.",
            "An API import alone contains no mobile enrollment. Keep administrator keys private. After changing authenticators check whether the old backup still corresponds to an active enrollment."
          ]
        }
      ]
    }
  },
  {
    id: "admin-handover",
    num: "26",
    published: "2026-12-14",
    stage: "security",
    readMin: 6,
    cover: "members",
    docs: [
      { zh: "默认身份域与管理员组", en: "The default domain and Administrators", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/domains/the_default_domain.htm" },
      { zh: "新建用户", en: "Create a user", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/users/create-user-accounts.htm" },
      { zh: "为组添加成员", en: "Add members to a group", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/groups/add-users-to-groups.htm" },
      { zh: "从组中移除成员", en: "Remove members from a group", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/groups/remove-users-from-groups.htm" },
      { zh: "身份域管理员角色", en: "Identity domain administrators", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/securing/iam-identity-adding-admin.htm" }
    ],
    zh: {
      title: "OCI 怎么新增管理员？旧管理员什么时候可以移出？",
      shortTitle: "新增管理员与交接",
      summary: "用两个独立窗口完成一次交接。接手人用自己的邮箱激活、绑定 MFA，再检查管理员组、日常任务和通知收件人。",
      note: "同事下周离职，他是现在唯一能管理租户的人。人交接了，每晚的备份任务却还在用他的 API。趁两个人都能登录，先让新管理员独立完成一次日常工作，再处理旧账号。",
      tags: ["Administrators", "用户组", "权限交接"],
      sections: [
        {
          id: "role",
          heading: "要交的是整个租户，还是一个项目？",
          consolePath: ["身份与安全", "域", "Default"],
          paragraphs: [
            "若同事只接管网站所在的区间，按项目给组授权即可。只负责某个身份域的用户和登录设置时，先核对身份域的管理员角色。下面这套操作适合确实要接管**整个租户**的人。",
            "点进默认身份域。这里有个叫 `Administrators` 的用户组，默认策略允许组内人员管理整个租户的资源。域详情页顶部也有 Administrators 标签，那里管的是域管理员角色。这次要找的是「用户管理」下面的组。"
          ],
          shot: {
            file: "admin-default-domain.png",
            caption: "先在根区间的域列表里认准 Default。Current domain 表示你当前登录的域。"
          }
        },
        {
          id: "invite",
          heading: "原管理员留在窗口 A，给接手人建用户",
          paragraphs: [
            "先在 Users 搜索接手人的用户名和邮箱。已有同一身份域的独立账号，核实本人后可沿用，直接去下一步。若要新建，在用户表里点 Create。"
          ],
          steps: ["填接手人本人的姓名和工作邮箱。保留「使用邮箱作为用户名」时，他以后就用这串邮箱登录。此时先不授予管理员权限。", "请接手人用自己的浏览器打开激活邮件，按提示设密码、登记自己的验证器。邀请没收到，先查[投递报告](./domain-security-alerts.html)，不用再建一个同名账号。"],
          shot: {
            file: "admin-users.png",
            caption: "在 User management 的 Users 表里找 Create。官方示例域名是 identity，实际交接请先选 Default。"
          }
        },
        {
          id: "members",
          heading: "只把核实过的那个人加入管理员组",
          consolePath: ["Default", "用户管理", "组", "Administrators", "用户"],
          steps: ["回到窗口 A，往下滚到 Groups，点表格里 `Administrators` 这一行。先记下现有成员，确认自己仍在列表里。", "打开 Users，点 Assign user to groups。用完整用户名搜索，核对邮箱和身份域，只勾接手人，点 Add。刷新后，两个人都应该在。"],
          shot: {
            file: "admin-groups.png",
            caption: "看表格里的 Administrators。上方同名的标签页和下方的用户组是两个入口。"
          },
          callout: {
            type: "warn",
            title: "别选 All Domain Users",
            text: "All Domain Users 涵盖域内所有用户。授予这个组的权限会影响整个域。"
          }
        },
        {
          id: "verify",
          heading: "请新管理员在窗口 B 做三次核对",
          steps: [
            "接手人新开隐私窗口，从[登录页](https://cloud.oracle.com/)输入云账号名，选择 Default，用自己的用户名、密码和 MFA 登录。核对头像菜单的用户名，避免沿用了窗口 A 的会话。",
            "独立打开 Administrators 的成员列表，找到自己的用户名。再打开根区间的策略列表，核对给该组授权的策略。新授权可能需要几分钟才生效。",
            "切到工作区域和项目区间，找到双方约好的一台实例，对上 OCID，再打开常用的管理页面。任一环节过不去，先保留原成员，查清是身份域、区域、区间还是权限问题。"
          ]
        },
        {
          id: "retire",
          heading: "把夜里的任务也交接完",
          paragraphs: [
            "列出旧用户的 API 密钥指纹，逐项问清谁在用。给自动化任务换成[独立的受限用户](./restrict-api-access.html)，核对一次成功执行记录和备份产物。再查预算预警、通知订阅及账单联系邮箱。",
            "按交接计划，由已验证的新管理员在组的 Users 表找到旧用户，在该行「…」选 Remove user from group。刷新确认成员名单，分别核查旧用户的其他组、域角色和凭证。离职时还要按组织流程撤销会话和不再使用的凭证。"
          ],
          callout: {
            type: "tip",
            title: "组里始终要有人",
            text: "Oracle 要求 Administrators 组至少保留一名成员。交接是否完成，看留下的人能不能独立登录和处理工作。"
          }
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 找出面板还在用的密钥",
          consolePath: ["OCI-Start", "OCI 租户管理", "用户管理", "API 密钥"],
          paragraphs: ["在有相应权限的租户下核对用户名和状态，打开旧用户的 API 密钥列表，检查「当前面板使用中」标记和指纹。如果仍然依赖旧用户，先切换凭证，再同步一个已知区域验证。", "这个标记只说明当前面板的情况。别处运行的脚本还要逐个核实。受限租户只有查看权限时，回控制台由授权管理员完成变更。"]
        }
      ]
    },
    en: {
      title: "How do I hand over OCI tenancy administration?",
      shortTitle: "Administrator handover",
      summary: "Use two independent sessions to activate a new account, verify MFA and group access, and check scheduled jobs before retiring the old grant.",
      note: "Your only tenancy administrator leaves next week. A nightly backup still signs requests under their user ID. Have the incoming administrator complete an ordinary task independently while both people can still sign in.",
      tags: ["Administrators", "Groups", "Access review"],
      sections: [
        {
          id: "role",
          heading: "Decide what responsibility is changing hands",
          consolePath: ["Identity & Security", "Domains", "Default"],
          paragraphs: [
            "For a single website compartment, grant access to that project through a group. For sign-in settings or users in one domain, review domain administrator roles. Continue here for someone who needs to administer the **entire tenancy**.",
            "Open the Default identity domain. Its `Administrators` group has a default policy granting tenancy-wide resource administration. The separate Administrators tab concerns domain roles. Use the group under User management for this handover."
          ],
          shot: {
            file: "admin-default-domain.png",
            caption: "Find Default in the root compartment’s domain list. Current domain identifies your signed-in domain."
          }
        },
        {
          id: "invite",
          heading: "Keep the current session open in window A",
          paragraphs: [
            "Search Users by username and email. If the person already has a verified individual account in this domain, use it and continue to the next step. Otherwise choose Create in the Users table."
          ],
          steps: [
            "Enter the person’s name and individual work address. With Use the email address as the username enabled, this address becomes their username. Leave administrator access unassigned for now.",
            "Have them open the activation email in their own browser, set a password and enroll their own authenticator. If the invitation is missing, check [email delivery](./domain-security-alerts.html) before creating another account."
          ],
          shot: {
            file: "admin-users.png",
            caption: "Use Create in the Users table. The example domain is named identity. Select Default for this handover."
          }
        },
        {
          id: "members",
          heading: "Add the verified person to Administrators",
          consolePath: ["Default", "User management", "Groups", "Administrators", "Users"],
          steps: [
            "Back in window A, scroll to Groups and open the `Administrators` row. Review the current membership and confirm your own entry.",
            "Open Users and choose Assign user to groups. Search by full username, verify domain and address, select only the incoming administrator and choose Add. Refresh to confirm both members."
          ],
          shot: {
            file: "admin-groups.png",
            caption: "Select the Administrators row in Groups. The tab with the same name at the top is a separate control."
          },
          callout: {
            type: "warn",
            title: "Keep the grant narrow",
            text: "All Domain Users includes everyone in the domain. A grant to that group affects the entire domain."
          }
        },
        {
          id: "verify",
          heading: "Make three independent checks in window B",
          steps: [
            "In a private browser session, open the [sign-in page](https://cloud.oracle.com/), enter the cloud account, select Default and sign in with the new credentials and MFA. Confirm the profile shows the incoming user.",
            "Open the group membership independently and locate the new username. In root Policies, check the group grant. Allow a few minutes for propagation.",
            "In the working region and project compartment, match a known VM by OCID and open the pages needed for routine administration. If any check fails, keep the original member while reviewing domain, region, compartment and grants."
          ]
        },
        {
          id: "retire",
          heading: "Check the overnight jobs before removing access",
          paragraphs: [
            "Inventory the outgoing user’s key fingerprints and identify each consumer. Switch automation to a [separate restricted user](./restrict-api-access.html), verify a successful run and inspect its output. Review budget recipients, notification subscriptions and billing contacts.",
            "At the agreed time, the verified successor can open the old user’s row menu in the group’s Users table and select Remove user from group. Refresh the membership and review other groups, domain roles and credentials. Follow offboarding procedures for sessions and unused credentials."
          ],
          callout: {
            type: "tip",
            title: "Maintain administrator access",
            text: "Oracle requires at least one member in Administrators. Verify that the remaining person can sign in and work independently."
          }
        },
        {
          id: "oci-start",
          heading: "Find the key still in use by OCI-Start",
          consolePath: ["OCI-Start", "OCI Tenants", "User management", "API keys"],
          paragraphs: [
            "With sufficient access, verify the username and status, then open the old user’s API keys. Check the fingerprint and current credential label. If the panel still depends on that user, switch credentials and sync a known region to test.",
            "The marker covers this panel only. Review other scripts separately. Where a restricted tenant has read-only access, an authorized administrator can make changes in the Console."
          ]
        }
      ]
    }
  },
  {
    id: "console-sign-in",
    num: "27",
    published: "2026-12-14",
    stage: "security",
    readMin: 5,
    cover: "domain",
    docs: [
      { zh: "登录故障与账号恢复", en: "Troubleshoot Console sign-in", url: "https://docs.oracle.com/en-us/iaas/Content/GSG/Tasks/signinginIdentityDomain.htm" },
      { zh: "解锁用户", en: "Unlock a user", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/users/unlock-user-accounts.htm" },
      { zh: "其他验证方法", en: "Alternative verification methods", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/usersettings/sign-in-identity-domain-alternative-login-method.htm" },
      { zh: "API 身份验证错误", en: "API authentication errors", url: "https://docs.oracle.com/en-us/iaas/Content/API/References/apierrors.htm" }
    ],
    zh: {
      title: "甲骨文云突然登录不了，是密码错了、用户被锁，还是租户出了问题？",
      shortTitle: "控制台登录排查",
      summary: "从云账号名、身份域、密码到手机验证，按最后能走到的那一屏查。再看登录成功却找不到机器，以及面板测活异常的情况。",
      note: "昨天还能登录，今天一上来就要填 Cloud Account Name。试了两个邮箱都不行。先看输入框上面那行字，OCI 登录过程中有三处都像在问「你是谁」，每次要的答案却不同。",
      tags: ["登录失败", "账号锁定", "身份域"],
      sections: [
        {
          id: "tenant",
          heading: "第一屏要填 Cloud Account Name",
          paragraphs: [
            "自己打开 [cloud.oracle.com](https://cloud.oracle.com/)。这一屏要找的是哪一个云账号。搜注册时的欢迎邮件，找到 Cloud Account Name 或 Tenancy Name，原样输入。租户 OCID 是另一串以 `ocid1.tenancy.` 开头的编号，这里用不上。",
            "邮件找不到，点 Forgot your cloud account name? 旁边的 **Get help**，用登记邮箱按提示查询。同一个邮箱收到过好几个租户的邮件时，按你要访问的项目逐个核对。"
          ],
          shot: {
            file: "login-account-help.png",
            caption: "上方红框填云账号名。确实忘了，就用 Next 下方的 Get help。"
          }
        },
        {
          id: "domain",
          heading: "第二屏选错域，正确的密码也可能进不去",
          paragraphs: [
            "选身份域（Identity domain）这一步，OCI 在问「该去哪份名单里找你？」每个域都有自己的用户名单和登录规则。比如公司员工在 Staff 域，管理员在 Default 域。即使两个域都有同一个邮箱，它们也可能是两个独立用户。",
            "看页面上方的 Tenancy，错了点 Change tenancy。再展开域列表，按激活邮件或管理员提供的名称选择。第一次注册时创建的租户管理员通常在 Default。公司平时让你从单点登录（SSO）进入，就继续选公司入口。"
          ],
          shot: {
            file: "login-domain-picker.png",
            caption: "同一租户可以列出多个身份域。红框里的 Default 是示例，按自己的激活信息选。"
          }
        },
        {
          id: "password",
          heading: "到 User Name 这一屏才查密码",
          paragraphs: [
            "先核对激活邮件中的用户名。创建用户时可以让邮箱兼任用户名，也可以另填一个名字。检查密码管理器有没有为同一网址填进另一个账号，连续报错就先停下来。"
          ],
          list: [
            "**忘记或过期**。点 Forgot Password?，按提示提交用户名，使用最新的重置邮件。收不到时查垃圾箱，或请管理员查[邮件投递报告](./domain-security-alerts.html)。",
            "**明确提示账号锁定**。检查锁定通知里的恢复选项，或请管理员在正确域的用户详情里选 Unlock user。解锁后先清掉浏览器保存的错误密码。",
            "**管理员看到 Inactive**。请管理员核对停用原因和访问资格。解锁和重新启用是不同操作。公司 SSO 报错要联系公司的身份管理员。"
          ],
          shot: {
            file: "login-password-help.png",
            caption: "本地用户在 Password 下方找 Forgot Password?。公司 SSO 的密码由公司身份系统管理。"
          }
        },
        {
          id: "after",
          heading: "密码已经通过，接下来按画面分三种情况",
          list: [
            "**卡在手机验证**。只批准自己刚发起的请求。手机还在但没有网络，可以试已登记的应用动态码。设备丢失时按[手机丢失后的恢复流程](./lost-mfa-phone.html)处理。",
            "**进入控制台却一台机器都看不到**。说明这次登录已经完成。点头像看租户和用户，再[切回原区域](./region-speed-test.html)，核对实例列表的区间和筛选条件，最后请管理员确认你有权查看该区间的实例。",
            "**页面来回跳转或明确出现租户停用提示**。先保留已有会话，用受支持浏览器的隐私窗口重试一次。若仍有停用提示，保存去掉个人信息的报错、发生时间和请求编号，查官方通知并联系 Oracle 核实。"
          ],
          callout: {
            type: "tip",
            title: "求助时这样描述就够了",
            text: "例如「北京时间上午 9 点，选完 Default 能到密码页，提交后提示用户锁定，同租户另一名管理员能登录」。把准确提示发给授权支持人员，密码和验证码留给自己。"
          }
        },
        {
          id: "oci-start",
          heading: "OCI-Start 检测异常，能说明账号被封吗？",
          consolePath: ["OCI-Start", "OCI 租户管理", "批量检测"],
          paragraphs: [
            "面板用保存的 API 凭证请求 OCI，浏览器登录则用身份域和验证器。这两条路径可以一条成功、一条失败。要复查之前的检测结果，先看「账号检测日志」。重新开始批量检测会检查全部主账号，也可能发送通知。",
            "如果网页能登录，日志却是 `401 NotAuthenticated`，先[核对 API 指纹和服务器时间](./api-key-least-privilege.html)。日志显示超时，先查面板到 OCI 的网络。只有部分请求没返回结果时，保留「未确认」这个结论，别急着删租户重新导入。"
          ]
        }
      ]
    },
    en: {
      title: "Can’t sign in to OCI? Check the account, domain and user",
      shortTitle: "Console sign-in problems",
      summary: "Use the last screen you reached to distinguish a wrong account name, a locked user and a failed MFA challenge. Check missing instances and failed API checks separately.",
      note: "Yesterday the browser remembered your account. Today the first box asks for a Cloud Account Name and neither email address works. Read the label carefully. Three different sign-in screens can look like they are asking for a username.",
      tags: ["Sign-in", "Locked user", "Identity domain"],
      sections: [
        {
          id: "tenant",
          heading: "Start with the cloud account name",
          paragraphs: [
            "Open [cloud.oracle.com](https://cloud.oracle.com/) directly. Search the welcome email for Cloud Account Name or Tenancy Name and enter that value. The tenancy OCID starting with `ocid1.tenancy.` is a separate identifier.",
            "If you cannot find the email, choose **Get help** next to Forgot your cloud account name? and follow the instructions with the registered address. When one inbox serves several tenancies, match the intended project."
          ],
          shot: {
            file: "login-account-help.png",
            caption: "Enter the cloud account name in the top box. Get help appears below Next."
          }
        },
        {
          id: "domain",
          heading: "Check the domain before changing the password",
          paragraphs: [
            "An identity domain contains users and their sign-in rules. A company might use Staff for employees and Default for tenancy administrators. The same email in both domains can belong to separate users.",
            "Check Tenancy at the top and use Change tenancy if needed. Select the domain from the activation email or administrator. The original tenancy administrator is usually in Default. If your organization uses single sign-on (SSO), continue through that provider."
          ],
          shot: {
            file: "login-domain-picker.png",
            caption: "One tenancy can list several domains. Default is highlighted here. Use the domain assigned to your user."
          }
        },
        {
          id: "password",
          heading: "Use the correct password reset route",
          paragraphs: [
            "Check the username in the activation message. Users may have a separate username even when an email is registered. Check for another account autofilled by the password manager and stop repeated attempts after failures."
          ],
          list: [
            "**Forgotten or expired.** Select Forgot Password?, enter the requested username and follow the latest reset message. Check spam or ask an administrator to review [delivery status](./domain-security-alerts.html).",
            "**Explicit account lock.** Check the recovery options in the notification or ask an administrator to choose Unlock user in the correct domain. Remove stale saved passwords before signing in again.",
            "**Inactive status.** Ask the administrator to review deactivation and eligibility for access. Unlocking and reactivation are different operations. Direct SSO errors to your organization’s identity team."
          ],
          shot: {
            file: "login-password-help.png",
            caption: "Local users can find Forgot Password? below Password. Corporate SSO credentials are managed by the identity provider."
          }
        },
        {
          id: "after",
          heading: "What happened after password entry?",
          list: [
            "**Waiting for MFA.** Approve only your own request. With the phone offline, try an enrolled app passcode. For a missing device follow [lost phone recovery](./lost-mfa-phone.html).",
            "**Signed in with no VMs.** Check the tenancy and user in the profile menu, [switch to the original region](./region-speed-test.html) and clear unwanted instance filters. Check the compartment and read permissions.",
            "**Redirect loop or tenancy suspension message.** Keep any working session. Retry once in a supported browser’s private window. For a persistent suspension message save a redacted error, time and request ID. Check official notices and ask Oracle to confirm."
          ],
          callout: {
            type: "tip",
            title: "A useful support description",
            text: "For example, “At 09:00 UTC+8 I reached the password screen in Default and received a user lock message. Another administrator can sign in.” Give the exact message to authorized support. Keep passwords and codes private."
          }
        },
        {
          id: "oci-start",
          heading: "Interpret a failed account check in OCI-Start",
          consolePath: ["OCI-Start", "OCI Tenants", "Batch check"],
          paragraphs: [
            "The panel uses stored API credentials. Browser access uses the identity domain and your enrolled factors. One path can succeed while the other fails. Read the account check log before running a new batch. A batch checks all primary accounts and can send notifications.",
            "If browser access works but the log shows `401 NotAuthenticated`, [check the key fingerprint and server clock](./api-key-least-privilege.html). For timeouts inspect connectivity from the panel server to OCI. Treat incomplete checks as inconclusive and keep the existing tenant record."
          ]
        }
      ]
    }
  }
);
