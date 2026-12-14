/* OCI-Start guides 02–06 */
window.OCI_GUIDES = window.OCI_GUIDES || [];

window.OCI_GUIDES.push(
  {
    id: "api-key-least-privilege",
    num: "02",
    published: "2026-12-13",
    cover: "config-preview",
    stage: "basics",
    readMin: 5,
    docs: [
      { zh: "签名密钥和 OCID", en: "Required Keys and OCIDs", url: "https://docs.oracle.com/en-us/iaas/Content/API/Concepts/apisigningkey.htm" },
      { zh: "管理用户凭证", en: "Managing User Credentials", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/Tasks/managingcredentials.htm" },
      { zh: "API 错误代码", en: "API Errors", url: "https://docs.oracle.com/en-us/iaas/Content/API/References/apierrors.htm" }
    ],
    zh: {
      title: "从甲骨文云控制台获取 API 配置和私钥",
      shortTitle: "获取 API 配置和私钥",
      summary: "常说的「提取 API」，要拿到一份配置和一个私钥文件。私钥在点「添加」前下载，配置在点完之后复制。",
      note: "API 签名密钥沿用所属用户的权限。建议用只具备所需权限的专用用户来操作。准备一个只有自己能读取的文件夹，稍后把私钥和配置保存在里面。",
      tags: ["API 密钥", "PEM", "租户导入"],
      sections: [
        {
          id: "user-settings",
          heading: "先看右上角的头像",
          paragraphs: [
            "登录 [OCI 控制台](https://cloud.oracle.com/)，点右上角的头像。菜单里先对一下邮箱、身份域和租户名，再点「用户设置」（User settings）。",
            "如果你管理着几个租户，这一步值得停一下。同一个邮箱切到另一个租户后，接下来拿到的用户 ID 和租户 ID 也会跟着变。"
          ],
          shot: {
            file: "api-home-user-settings.png",
            caption: "点控制台右上角的头像，在 Profile 菜单中选择红框标出的 User settings。"
          }
        },
        {
          id: "api-keys",
          heading: "在「令牌和密钥」里找到 API 密钥",
          consolePath: ["用户设置", "令牌和密钥", "API 密钥", "添加 API 密钥"],
          paragraphs: [
            "切到 **Tokens and keys**，找到 **API keys**。如果页面左侧还有「资源」（Resources）菜单，就从那里打开 API keys。",
            "第一次用，点「添加 API 密钥」（Add API key）。如果手里已经有这把密钥的私钥文件，只缺配置，直接跳到[查看已有配置](#check-key)。"
          ],
          shot: {
            file: "api-add-api-key-redwood.png",
            caption: "第一次添加时，指纹列表是空的。下方的 Auth tokens 用来生成认证令牌，这次用不到。"
          }
        },
        {
          id: "generate-key",
          heading: "先下载私钥，再点「添加」",
          steps: [
            "选「生成 API 密钥对」（Generate API key pair），点 **Download private key**。在下载目录里找到刚保存的 `.pem` 文件，把它移到只有你能读取的位置。",
            "需要留存公钥时，也可以点 Download public key。它的文件名通常以 `_public.pem` 结尾，和私钥分开放好。",
            "确认私钥已经保存，再点面板底部的 **Add**。OCI 会把这对密钥的公钥登记到当前用户名下。"
          ],
          shot: {
            file: "api-add-api-key-panel-redwood.png",
            caption: "左边下载私钥，右边下载公钥。图中还没下载，所以底部的 Add 是灰色的。"
          },
          callout: {
            type: "warn",
            title: "关闭窗口后，私钥不能补下载",
            text: "不要把私钥发到群里或贴到工单里。登录服务器用的 SSH 密钥和这里的 API 签名密钥用途不同，即使文件都叫 `.pem` 也不能混用。"
          }
        },
        {
          id: "config-preview",
          heading: "复制从 [DEFAULT] 开始的整段配置",
          paragraphs: [
            "点「添加」后会弹出「配置文件预览」（Configuration file preview）。点 **Copy**，把整段内容粘到本地纯文本文件里，保存为 `config`。"
          ],
          shot: {
            file: "api-config-file-preview.png",
            caption: "从 [DEFAULT] 一直复制到 key_file 那行。图里的账号信息已遮盖，区域也要用自己预览框里的值。"
          },
          list: [
            "**用户和租户**分别对应 `user` 和 `tenancy`。前者以 `ocid1.user.` 开头，后者以 `ocid1.tenancy.` 开头。",
            "**指纹和区域**分别对应 `fingerprint` 和 `region`。同一用户有多把密钥时，靠指纹区分。区域填的是类似 `us-ashburn-1` 的代码。",
            "**私钥路径** `key_file` 是一个占位符。若要给本机 OCI CLI 使用，把它改为私钥在本机的实际路径。"
          ]
        },
        {
          id: "check-key",
          heading: "回到列表核对指纹，重新查看配置",
          paragraphs: [
            "关闭预览，回到 API 密钥列表。新增加的那行指纹应当与配置里的 `fingerprint` 一致。要重新复制配置，点对应行末的「⋯」，选「查看配置文件」（View configuration file）。"
          ],
          shot: {
            file: "api-tokens-keys-page.png",
            caption: "同一用户有多把密钥时，先按指纹确认是哪一把。右边的 Created 是添加时间。"
          },
          list: [
            "**私钥丢了**，重新生成一对并换上新配置。每个用户最多有三把 API 密钥，删除旧密钥前先查清哪些服务还在用它。怀疑私钥泄露时应立即撤销对应的密钥。"
          ]
        },
        {
          id: "oci-start",
          heading: "把租户导入 OCI-Start",
          consolePath: ["OCI-Start", "OCI 租户管理", "API 导入"],
          paragraphs: [
            "到这里，控制台的操作就完成了。如果想在一个面板里管理多个租户，打开自己信任的 OCI-Start 网页版，点「API 导入」。手里是专用用户的密钥时，选「直接导入原 API」，面板会保存这份凭证，沿用该用户的权限。",
            "如果手上是管理员的密钥，建议选「创建受限 API」。这会在云端创建或更新专用用户，需要有管理用户、组和策略的权限。逐项检查默认勾选的操作，比如只查实例时就取消开关机和创建实例。已经导入了管理员密钥的租户，可以再[切换到受限 API](./restrict-api-access.html)。"
          ],
          steps: [
            "把刚才复制的配置粘进「账号配置」。等右边填好用户、指纹、租户和区域，给账号起一个好认的名字。",
            "这里可以保留 `key_file` 占位符。在「私钥文件」下点「选择文件」，选刚才下载的私钥。对照一下文件名，避开带 `_public` 的那个。",
            "点「保存租户」。回到租户列表，打开「租户详情」，核对主区域，再点一个已订阅的区域名，打开实例列表。能正常读到列表就完成了验证。"
          ],
          shot: {
            file: "oci-start-import-zh.png",
            caption: "OCI-Start 网页版用示例配置自动填好了右栏。还差右下方的私钥文件，填路径并不会上传文件。"
          },
          callout: {
            type: "tip",
            title: "还没有实例，列表为空也正常",
            text: "可以先在「租户详情」里选一个区域，点[「同步」更新资源](./find-existing-instance.html)。准备新建实例时，有创建权限的用户可以从该区域的「添加开机」进入配置页。提交前先核对下一篇里的免费额度。"
          }
        },
        {
          id: "fix-401",
          heading: "在面板里查不到实例，先看报错",
          list: [
            "**出现 `401 NotAuthenticated`**，先核对指纹、用户和租户，确认所选私钥与这段配置来自同一次生成。再检查部署 OCI-Start 的服务器时间，和 OCI 相差超过 5 分钟也会导致签名校验失败。",
            "**列表能打开，某个操作却返回 `NotAuthorizedOrNotFound`**，先核对区域、区间和资源是否还存在，再检查该用户对目标资源的权限。"
          ]
        }
      ]
    },
    en: {
      title: "Get your API configuration and private key from OCI",
      shortTitle: "API configuration and private key",
      summary: "Download the private key before selecting Add. Copy the configuration immediately afterwards. If you close the window early, only the configuration can be recovered.",
      note: "An API key carries the permissions of its OCI user. Start with a dedicated user who has just the access you need. Set aside a folder that only you can read for the key and configuration.",
      tags: ["API keys", "PEM", "Tenant import"],
      sections: [
        {
          id: "user-settings",
          heading: "Check which user is signed in",
          paragraphs: [
            "Sign in to the [OCI Console](https://cloud.oracle.com/) and open the profile menu in the upper right. Check the email, identity domain and tenancy, then choose **User settings**.",
            "If you use the same email in several tenancies, take a moment to check the tenancy name. Each account has its own user and tenancy IDs."
          ],
          shot: {
            file: "api-home-user-settings.png",
            caption: "Select the avatar at the top right of the Console, then choose the highlighted User settings entry under Profile."
          }
        },
        {
          id: "api-keys",
          heading: "Find the API keys section",
          consolePath: ["User settings", "Tokens and keys", "API keys", "Add API key"],
          paragraphs: [
            "Open **Tokens and keys** and find the **API keys** section. On pages with a Resources sidebar, choose API keys there.",
            "For a new key, select **Add API key**. If you still have the private key and only need the configuration, [reopen the preview](#check-key)."
          ],
          shot: {
            file: "api-add-api-key-redwood.png",
            caption: "The fingerprint list is empty for a new user. The Auth tokens section below it is for a different type of credential."
          }
        },
        {
          id: "generate-key",
          heading: "Download the private key before selecting Add",
          steps: [
            "Select **Generate API key pair**, then **Download private key**. Find the new `.pem` file in your downloads and move it to a location only you can read.",
            "If you want a copy of the public key, choose Download public key as well. Its name usually ends in `_public.pem`. Keep it separate from the private key.",
            "Once you have the private key, select **Add**. OCI registers the public key with the current user."
          ],
          shot: {
            file: "api-add-api-key-panel-redwood.png",
            caption: "The private key is on the left. Add is disabled here because the download has yet to start."
          },
          callout: {
            type: "warn",
            title: "The private key download is only available once",
            text: "Keep this file out of chats and support tickets. An SSH key for signing in to a VM can also have a .pem extension, but it serves a different purpose."
          }
        },
        {
          id: "config-preview",
          heading: "Copy the whole [DEFAULT] profile",
          paragraphs: [
            "After you select Add, OCI opens **Configuration file preview**. Select **Copy** and save the text in a local plain text file named `config`."
          ],
          shot: {
            file: "api-config-file-preview.png",
            caption: "Copy everything from [DEFAULT] through key_file. Use the region in your own preview. The sample identifiers here are obscured."
          },
          list: [
            "**User and tenancy.** The `user` value starts with `ocid1.user.` and `tenancy` starts with `ocid1.tenancy.`.",
            "**Fingerprint and region.** The `fingerprint` identifies one of this user’s keys. The `region` value is a code such as `us-ashburn-1`.",
            "**Private key path.** The `key_file` value is a placeholder. For the local OCI CLI, replace it with the path to your private key."
          ]
        },
        {
          id: "check-key",
          heading: "Verify the fingerprint and reopen the preview",
          paragraphs: [
            "Close the preview. Compare the new entry in the API keys list with the `fingerprint` in your configuration. Open the three-dot menu at the end of that row and select **View configuration file**."
          ],
          shot: {
            file: "api-tokens-keys-page.png",
            caption: "Each row corresponds to one key. View configuration file reopens its preview."
          },
          list: [
            "**Lost the private key?** Generate a new pair and switch to its configuration. OCI allows three keys per user. Check which services still depend on an old key before retiring it. Revoke a suspected compromised key immediately."
          ]
        },
        {
          id: "oci-start",
          heading: "Connect your tenancy to OCI-Start",
          consolePath: ["OCI-Start", "Tenant list", "API import"],
          paragraphs: [
            "With the configuration and private key ready, open **API import** on an OCI-Start installation you trust. If the key already belongs to a dedicated user, choose **Import the original API**. OCI-Start stores those credentials and keeps the user’s current permissions.",
            "For an administrator key, prefer **Create a restricted API**. This creates or updates a dedicated user in OCI and requires permission to manage users, groups and policies. Review the default selections. For example, clear the power and launch permissions if you only need to list instances. Existing tenants can [switch to restricted credentials](./restrict-api-access.html) after import."
          ],
          steps: [
            "Paste the copied text into **Account configuration**. Check the user, fingerprint, tenancy and region that appear on the right and enter a recognizable account name.",
            "Leave the `key_file` placeholder in place. Under **Private key file**, select the downloaded private key. Check the filename for the `_public` suffix to avoid picking the public key.",
            "Select **Save tenant**. In the tenant list, open **Tenant details**, confirm the home region and select a subscribed region by name. Check that its instance list loads successfully."
          ],
          shot: {
            file: "oci-start-import-en.png",
            caption: "OCI-Start filled the fields on the right from sample data. You still need to select the private key file below Region."
          },
          callout: {
            type: "tip",
            title: "An empty instance list can be correct",
            text: "In Tenant details, select [Sync for the region](./find-existing-instance.html) to refresh its resources. If you have permission to launch instances, Add boot task opens the setup form for that region. Check the Free Tier limits in the next guide before submitting."
          }
        },
        {
          id: "fix-401",
          heading: "If OCI-Start cannot list instances",
          list: [
            "**Getting `401 NotAuthenticated`?** Check the fingerprint, user and tenancy. Confirm that the private key and configuration came from the same pair. Check the clock on the OCI-Start host too. A difference of more than five minutes can invalidate a request.",
            "**One operation returns `NotAuthorizedOrNotFound`?** Check the region, compartment and resource ID, then review the user’s access to that resource."
          ]
        }
      ]
    }
  },
  {
    id: "concepts-free-tier",
    num: "03",
    published: "2026-12-13",
    stage: "basics",
    readMin: 4,
    docs: [
      { zh: "永久免费资源", en: "Always Free Resources", url: "https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm" },
      { zh: "免费套餐与试用期", en: "Oracle Cloud Infrastructure Free Tier", url: "https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier.htm" },
      { zh: "列出引导卷", en: "Listing Boot Volumes", url: "https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/list-bv-boot-volume.htm" }
    ],
    zh: {
      title: "再开一台免费实例，A1 和磁盘额度还够吗？",
      shortTitle: "核对实例与磁盘免费额度",
      summary: "从实例列表查规格，再把引导卷和块存储卷加起来。用一台 1 OCPU、6 GB 内存的 A1 试算还剩多少空间。",
      note: "假设你已经有一台 A1，想再开一台跑测试。即使第一台的系统盘只写了 3 GB 文件，OCI 计算免费额度时也会计入整块盘的容量。先把两张清单列出来。",
      tags: ["Always Free", "A1.Flex", "块存储"],
      sections: [
        {
          id: "core-terms",
          heading: "在主区域列出已有实例",
          consolePath: ["计算", "实例", "区间（Compartment）"],
          steps: [
            "打开控制台顶部的区域菜单，切到标有 **Home region** 的主区域。未升级的免费账号在这里开机。PAYG 租户还要逐区统计当月的 A1 用量。",
            "打开「实例」，检查列表上方的区间筛选条件。同一租户下的多个区间共用免费额度，有多个区间就逐个查看。",
            "按「配置（Shape）」区分机型。把 `VM.Standard.A1.Flex` 各行的 OCPU 数量、内存分别相加。另数一下 `VM.Standard.E2.1.Micro` 有几台。"
          ],
          shot: {
            file: "concepts-free-tier-instance-list.png",
            caption: "先看红框内的 Compartment，再读右侧的 Shape、OCPU count 和 Memory。图中这台 E2.1.Micro 单独计数，不占 A1 额度。"
          }
        },
        {
          id: "quota-math",
          heading: "把系统盘和数据盘合并计算",
          consolePath: ["存储", "块存储", "块存储卷（Block Volumes）"],
          paragraphs: [
            "主区域的引导卷（系统盘）和块存储卷（数据盘）合计有 **200 GB** 免费容量。关机不会释放这些容量。"
          ],
          steps: [
            "打开「块存储卷」，记下每块现有卷的「大小（Size）」。再从侧栏进入「引导卷（Boot Volumes）」，把系统盘也加进去。",
            "核对每个区间。以前终止实例时保留下来的引导卷、已卸载但仍保留的数据盘，都要算进去。"
          ],
          shot: {
            file: "concepts-free-tier-volume.png",
            caption: "图中的块存储卷大小为 50 GB。红框里的 Available 表示卷可用，右侧的 Always Free 才是免费标记。左栏还能切到 Boot Volumes。"
          },
          callout: {
            type: "warn",
            title: "找到了闲置卷，先确认里面有什么",
            text: "打开卷详情，核对挂载记录、用途和备份。旧系统盘可能是某台实例仅存的数据副本。"
          }
        },
        {
          id: "remaining-capacity",
          heading: "算一遍第二台 A1 能分到多少",
          paragraphs: [
            "免费账号的 A1 每月有 1,500 OCPU 小时和 9,000 GB 内存小时的免费用量。按整月连续运行来规划，一个租户的 A1 合计可按 **2 OCPU、12 GB 内存** 计算。AMD 的 E2.1.Micro 另有最多两台的免费额度。"
          ],
          list: [
            "现有一台 A1 用了 1 OCPU、6 GB 内存，第二台还可以分 **1 OCPU、6 GB 内存**。",
            "如果现有系统盘 100 GB、数据盘 50 GB，剩余容量就是 `200 − 100 − 50 = 50 GB`。",
            "提交前，在创建页核对镜像、规格和引导卷大小。新系统盘若是 50 GB，刚好用完免费存储。如果改成 80 GB，总量就会超出 30 GB。"
          ]
        },
        {
          id: "account-types",
          heading: "试用到期前再查一次",
          paragraphs: [
            "试用赠金可以支付额外资源。准备继续用免费账户时，先备份数据，再核对所有 A1 的合计配置。若试用结束时仍超额且没有升级，OCI 会停用该租户下的全部 A1 实例，30 天后删除。",
            "升级到 PAYG 后，按同一租户 A1 月度免费档可规划合计 4 核 24 GB。详见[主区和副区各开一台 2+12 的费用](./first-day-account.html)。遇到 `Out of host capacity` 表示当前没有合适的主机容量，可换同区域内支持该规格的可用性域或稍后重试。其他报错见[开机失败对照表](./a1-launch-errors.html)。"
          ]
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 复查配额和磁盘用量",
          consolePath: ["OCI-Start", "OCI 租户管理", "查看配额"],
          steps: [
            "在租户列表找到要核对的账号，从操作菜单打开「查看配额」。选中主区域，分别选择「计算」和「块存储」，各点一次「查询配额」，对照总量、已用和可用三列。",
            "使用 Redwood 界面时，在顶栏选好账号和主区域，打开「块存储与快照」。在「当前区域块存储总量」下核对引导卷和数据盘各占多少 GB。按上面的例子，两项合计应为 150 GB。"
          ],
          callout: {
            type: "tip",
            title: "「可用」列代表服务配额余量",
            text: "按量付费账号的服务配额可能高于免费额度。即使面板显示还有配额，也要按前面的免费用量单独算一次。部分受限账号看不到「查看配额」，可以直接用控制台里的实例和卷清单核对。"
          }
        }
      ]
    },
    en: {
      title: "Will another A1 instance fit within Always Free?",
      shortTitle: "Free compute and storage",
      summary: "Check the shapes in your tenancy, add up boot and block volumes, and see whether a second A1 with 1 OCPU and 6 GB of memory will fit.",
      note: "Suppose you have one A1 VM and want a second for testing. The first VM might hold just 3 GB of files, but its entire boot volume counts toward your storage allowance. Start with two inventories.",
      tags: ["Always Free", "A1.Flex", "Block Storage"],
      sections: [
        {
          id: "core-terms",
          heading: "List the instances in your home region",
          consolePath: ["Compute", "Instances", "Compartment"],
          steps: [
            "Open the region menu at the top of the Console and select the region marked **Home region**. Use this region for free account VMs. On PAYG, also check A1 usage in every other region this month.",
            "Open Instances and check the Compartment filter. Repeat for each compartment because the allowance applies across the tenancy.",
            "Check the Shape column. Add up the OCPUs and memory for all `VM.Standard.A1.Flex` rows. Count `VM.Standard.E2.1.Micro` instances separately."
          ],
          shot: {
            file: "concepts-free-tier-instance-list.png",
            caption: "Check the highlighted compartment, then read the Shape, OCPU count and Memory columns on the right. This E2.1.Micro counts separately from A1 usage."
          }
        },
        {
          id: "quota-math",
          heading: "Add up boot and block volumes",
          consolePath: ["Storage", "Block Storage", "Block Volumes"],
          paragraphs: [
            "Boot volumes and block volumes share a **200 GB** Always Free allowance in the home region. Stopping a VM leaves its volumes in place."
          ],
          steps: [
            "Open Block Volumes and record the Size of each existing volume. Select Boot Volumes in the sidebar and add the system disks to your total.",
            "Repeat for each compartment. Include detached data volumes and any boot volumes kept after terminating older instances."
          ],
          shot: {
            file: "concepts-free-tier-volume.png",
            caption: "This block volume is 50 GB. Available describes its state. The adjacent Always Free label identifies its billing tier. Boot Volumes is in the sidebar."
          },
          callout: {
            type: "warn",
            title: "Check what a detached volume contains",
            text: "Review its attachments, purpose and backups before removing it. An old boot volume may hold the only remaining copy of a server’s data."
          }
        },
        {
          id: "remaining-capacity",
          heading: "Size the second A1",
          paragraphs: [
            "On the free plan, A1 includes 1,500 OCPU-hours and 9,000 GB-hours of memory per month. For VMs that run all month, plan for **2 OCPUs and 12 GB of memory** in total across the tenancy. Up to two AMD E2.1.Micro VMs qualify separately."
          ],
          list: [
            "If your first A1 uses 1 OCPU and 6 GB of memory, the second can use another **1 OCPU and 6 GB**.",
            "A 100 GB boot volume and a 50 GB data volume leave `200 − 100 − 50 = 50 GB`.",
            "Check the image, shape and boot volume size before launching the VM. A new 50 GB system disk uses the remaining allowance exactly. An 80 GB disk would put the tenancy 30 GB over."
          ]
        },
        {
          id: "account-types",
          heading: "Check again before the trial ends",
          paragraphs: [
            "Trial credits can cover additional resources. If you plan to stay on the free tier, back up your data and check your combined A1 allocation before the trial expires. Exceeding the limit at expiry without upgrading can disable all A1 instances in the tenancy and lead to deletion after 30 days.",
            "After upgrading to PAYG, the monthly A1 tier can cover a combined 4 OCPUs and 24 GB. See [the cost of two A1 VMs in different regions](./first-day-account.html). An `Out of host capacity` error means suitable hosts are unavailable. Try another supported availability domain in the same region or retry later. See the [launch error guide](./a1-launch-errors.html) for other messages."
          ]
        },
        {
          id: "oci-start",
          heading: "Check service limits and storage in OCI-Start",
          consolePath: ["OCI-Start", "OCI Tenants", "View quotas"],
          steps: [
            "Open View quotas from the tenant’s actions menu. Select the home region and run View limits for Compute, then Block Storage. Compare the Total, Used and Available columns.",
            "In the Redwood interface, select the tenant and home region in the top bar and open Block Storage & Snapshots. Under Regional Storage (Boot + Block), check the boot and data volume subtotals. The example above would show 150 GB combined."
          ],
          callout: {
            type: "tip",
            title: "How to read the Available column",
            text: "Available shows how much of the service limit remains. A paid account’s limit can exceed its free allowance, so check the Always Free calculation separately. If your restricted account hides View quotas, use the Console inventories above."
          }
        }
      ]
    }
  },
  {
    id: "region-speed-test",
    num: "04",
    published: "2026-12-13",
    stage: "basics",
    readMin: 3,
    docs: [
      { zh: "管理区域", en: "Managing Regions", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/regions/managingregions.htm" },
      { zh: "订阅基础设施区域", en: "Subscribing to an Infrastructure Region", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/regions/To_subscribe_to_an_infrastructure_region.htm" },
      { zh: "OCI API 参考与端点", en: "Oracle Cloud Infrastructure API Reference and Endpoints", url: "https://docs.oracle.com/en-us/iaas/api/" }
    ],
    zh: {
      title: "在哪看 OCI 主区域？怎么测不同区域的延迟？",
      shortTitle: "主区域与延迟测试",
      summary: "查出主区域和区域标识符，再用同一条网络线路比较东京、首尔两个区域的响应时间。",
      note: "如果你正在注册，先跳到下面的测速步骤。已经有账号的话，先看一次区域列表。顶部显示的城市可能只是你上次切换到的区域。",
      tags: ["主区域", "区域订阅", "延迟测试"],
      sections: [
        {
          id: "home-region-rule",
          heading: "找到带 Home Region 标记的那一行",
          consolePath: ["顶部区域菜单", "管理区域（Manage regions）", "基础设施区域"],
          steps: [
            "点控制台顶部的区域名称，选择「管理区域」。在列表中找到带 **Home Region** 标记的区域。",
            "记下同一行的区域标识符（Region identifier）。填写 API 配置里的 `region` 时，用目标资源所在区域的这串代码。",
            "检查订阅状态。`Subscribed` 表示租户已订阅该区域。查看列表和测试延迟都不需要新增订阅。"
          ],
          shot: {
            file: "region-speed-test-regions.png",
            caption: "示例租户的主区域是美国东部的阿什本，标识符为 us-ashburn-1。东京也已订阅，但没有 Home Region 标记。"
          },
          callout: {
            type: "warn",
            title: "主区域在租户创建后就固定了",
            text: "新增区域订阅无法撤销。PAYG 租户按同一费率合并计量的 A1 共用月度免费量。主区的 200 GB 免费磁盘额度只在主区有效，详见[扩区后的计算费和硬盘费](./first-day-account.html)。"
          }
        },
        {
          id: "switch-region",
          heading: "切换后实例列表空了怎么办",
          paragraphs: [
            "回到顶部区域菜单，选回创建实例时使用的区域。再打开「计算 → 实例」，核对区间筛选。切换区域只改变控制台展示的资源范围，已有实例仍在原区域运行。"
          ],
          shot: {
            file: "region-speed-test-home-menu.png",
            caption: "点顶部的区域名称展开菜单。这张图来自另一个租户，主区域是凤凰城。点其他城市可切换区域，点底部的 Manage regions 查看订阅列表。"
          }
        },
        {
          id: "speed-test-steps",
          heading: "用自己的网络测东京和首尔",
          paragraphs: [
            "在平时访问服务的电脑上打开终端。下面的命令向两个区域的对象存储公网地址各发一次请求，无需账号或密钥。要测其他区域，先在文末的 API 文档里核对对象存储地址。"
          ],
          code: {
            label: "Bash / Zsh",
            content: "for region in ap-tokyo-1 ap-seoul-1; do\n  curl -sS -I -o /dev/null --max-time 10 \\\n    -w \"$region  HTTP %{http_code}  %{time_total}s\\n\" \\\n    \"https://objectstorage.$region.oraclecloud.com/\"\ndone"
          },
          list: [
            "每行末尾是请求总耗时，`0.120s` 就是 120 毫秒。根路径返回 `404` 也表示收到了 HTTP 响应。出现 `000` 或超时就单独记为失败。"
          ]
        },
        {
          id: "how-to-choose",
          heading: "怎样比较两条线路",
          paragraphs: [
            "白天和常用时段各测三轮，每轮用同一种方法。比如晚上甲区连续测出 80 毫秒、超时、350 毫秒，乙区则是 110、112、115 毫秒。如果你主要在晚上远程操作，乙区的表现更稳定。",
            "耗时包含建立连接和服务响应的时间，无法据此推断实例带宽、丢包率或 A1 可用容量。手里有 AMD 免费机的话，可以[测一次实际下载速度](./amd-micro-bandwidth.html)。选定候选区域后，还要核对目标服务和规格是否在当地提供。"
          ]
        },
        {
          id: "oci-start",
          heading: "用 OCI-Start 批量测速并核对订阅",
          consolePath: ["OCI-Start", "OCI 延迟测试", "重新测试"],
          paragraphs: [
            "在平时使用的网络下打开网页版「延迟测试」。浏览器会并行请求多个区域的对象存储地址。每个区域首次请求成功后再测一次，取有效样本中较小的值。点「重新测试」多跑几轮，留意经常超时的区域。",
            "已经导入租户并有相应权限时，打开「OCI 租户管理」，从目标账号的操作菜单进入「区域订阅」。在「已订阅」里搜索区域标识，就能核对主区域和订阅状态。仅做测速时无须点击「订阅」。"
          ]
        }
      ]
    },
    en: {
      title: "Find your OCI home region and compare latency",
      shortTitle: "Home region and latency",
      summary: "Locate the home region and its identifier, then compare request times for Tokyo and Seoul from the same network.",
      note: "If you are still signing up, skip to the latency test. If you already have an account, check the region list first. The city at the top of the Console may simply be the last region you selected.",
      tags: ["Home region", "Subscriptions", "Latency"],
      sections: [
        {
          id: "home-region-rule",
          heading: "Find the row marked Home Region",
          consolePath: ["Region menu", "Manage regions", "Infrastructure regions"],
          steps: [
            "Open the region menu in the top bar, select Manage regions and look for the **Home Region** label.",
            "Read the Region identifier in the same row. For the `region` field in an API configuration, use the identifier of the region that hosts your target resources.",
            "Check the subscription status. `Subscribed` marks a region your tenancy has already joined. You can view the list and run latency tests without adding a subscription."
          ],
          shot: {
            file: "region-speed-test-regions.png",
            caption: "This tenancy’s home region is US East (Ashburn), identified by us-ashburn-1. Tokyo is also subscribed, but only Ashburn carries the Home Region label."
          },
          callout: {
            type: "warn",
            title: "Your home region is fixed when the tenancy is created",
            text: "Region subscriptions are permanent. Eligible A1 usage billed under the same PAYG tenancy’s pricing tier shares one monthly allowance. The 200 GB storage allowance stays in the home region. See [compute and storage costs across regions](./first-day-account.html)."
          }
        },
        {
          id: "switch-region",
          heading: "Recover an empty instance list after switching",
          paragraphs: [
            "Open the region menu and select the region where you created the VM. Go to Compute → Instances and check the compartment filter. Switching regions changes the Console view while existing instances stay in their original region."
          ],
          shot: {
            file: "region-speed-test-home-menu.png",
            caption: "Open the region menu in the top bar. This screenshot shows a different tenancy, with Phoenix as its home region. Select another city to switch regions or Manage regions at the bottom to review subscriptions."
          }
        },
        {
          id: "speed-test-steps",
          heading: "Compare Tokyo and Seoul from your network",
          paragraphs: [
            "Open a terminal on the computer you normally use. The command below sends one request to each public Object Storage endpoint without credentials. To test other regions, check their Object Storage endpoints in the API reference below."
          ],
          code: {
            label: "Bash / Zsh",
            content: "for region in ap-tokyo-1 ap-seoul-1; do\n  curl -sS -I -o /dev/null --max-time 10 \\\n    -w \"$region  HTTP %{http_code}  %{time_total}s\\n\" \\\n    \"https://objectstorage.$region.oraclecloud.com/\"\ndone"
          },
          list: [
            "Each line ends with the total request time. For example, `0.120s` means 120 milliseconds. A `404` at the root path still indicates an HTTP response. Log `000` and timeouts as failures."
          ]
        },
        {
          id: "how-to-choose",
          heading: "Compare consistency at the times you use the service",
          paragraphs: [
            "Run three rounds during the day and three during your usual working hours, using the same method throughout. Suppose one region returns 80 ms, a timeout and 350 ms in the evening. Another returns 110, 112 and 115 ms. The second has been more consistent for evening access.",
            "Request times include connection setup and service response time. They tell you little about a VM’s bandwidth, packet loss or available A1 capacity. On an AMD Micro you can also [time a download](./amd-micro-bandwidth.html). Check that each shortlisted region offers the services and shapes you need."
          ]
        },
        {
          id: "oci-start",
          heading: "Compare regions and check subscriptions in OCI-Start",
          consolePath: ["OCI-Start", "OCI Latency Test", "Run again"],
          paragraphs: [
            "Open Latency Test in the web app on your usual network. Your browser queries regional Object Storage endpoints in parallel. It repeats each successful first request and displays the lower valid time. Select Run again for a few more rounds and watch for recurring timeouts.",
            "If you have imported the tenant and have permission, open OCI Tenants and select Region subscriptions from its actions menu. Search for the region identifier under Subscribed to check the home region and subscription status. Latency testing requires no new subscriptions."
          ]
        }
      ]
    }
  },
  {
    id: "iam-password-policy",
    num: "05",
    published: "2026-12-13",
    stage: "security",
    readMin: 4,
    docs: [
      { zh: "管理密码策略", en: "Managing Password Policies", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/passwordpolicies/Managing-Password-Policies.htm" },
      { zh: "修改自定义密码策略", en: "Modifying the Custom Password Policy", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/passwordpolicies/modify-custom-password-policy.htm" },
      { zh: "创建用户", en: "Creating a User", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/users/create-user-accounts.htm" }
    ],
    zh: {
      title: "OCI 密码为什么 120 天就到期？查清账号用的是哪条策略",
      shortTitle: "密码有效期与管理员交接",
      summary: "同一个域里，两个人的密码有效期可能不同。按用户组查到生效的规则，再决定是否调整到期天数。",
      note: "如果今天已经登不进去，先按[登录排查步骤](./console-sign-in.html)确认卡在哪一屏。密码过期时，在登录页点「忘记密码」。下面的步骤供身份域管理员检查本地账号。通过公司单点登录的用户，请向公司的身份服务管理员确认密码规则。",
      tags: ["身份域", "密码策略", "用户组"],
      sections: [
        {
          id: "find-policy",
          heading: "从用户组查到密码策略",
          consolePath: ["身份与安全", "域", "登录时选的域", "域策略", "密码策略"],
          steps: [
            "进入身份域，打开「用户管理」里的「用户」，点自己的用户名，记下所属的组。回到同一个域，打开「域策略」（Domain policies）。如果页面用的是左侧菜单，找「设置 → 密码策略」。",
            "打开策略名称，核对关联的组。如果多个组分别命中不同的策略，优先级数字越小越优先。例如两条规则分别是 1 和 3，就看 1。",
            "没有匹配的组策略时，看默认策略。本例中的默认项叫 defaultPasswordPolicy。"
          ],
          shot: {
            file: "iam-password-policy-domain-users.png",
            caption: "先看左侧的 Domains 和页面上方的域名。图中打开的是 Default 域的 User management，在 Users 列表中点自己的用户名，核对所属组。"
          }
        },
        {
          id: "password-120",
          heading: "认准 Expires after (days) 这一栏",
          paragraphs: [
            "看到 120，表示这条策略规定密码 120 天到期。要调整周期，先确认受影响的用户组和组织要求，再进入「编辑密码规则」（Edit password rules）。「编辑密码策略」改的是说明和优先级。"
          ],
          steps: [
            "在「自定义」（Custom）规则下填写有效天数。填 0 表示不按天数过期。Simple 和 Standard 的预设规则不能直接修改。",
            "点「保存更改」。留意确认框里是否要求所有受影响用户下次登录都设置新密码。未勾选时，新规则会在创建用户或重设密码时应用。",
            "重新打开这条策略，核对天数和分组。要检查长度、字符等要求，可以用「测试密码策略」输入虚构的样例。"
          ],
          shot: {
            file: "iam-password-policy-domain-policies.png",
            caption: "在 Domain policies 的 Password policy 列表中，按 Priority 和所属组确定策略。图中框出的是默认策略。点适用的策略名称，再查看 Expires after (days)。"
          }
        },
        {
          id: "create-admin",
          heading: "交接管理员时，先试一次独立登录",
          paragraphs: [
            "仅修改密码周期无需新建管理员。如果确实要[交接整个租户](./admin-handover.html)，请现任管理员保留当前登录窗口，和接手人分别完成下面的操作。"
          ],
          steps: [
            "现任管理员在默认域的「用户管理 → 用户」里点「创建」，填写接手人的姓名和邮箱。只有对方需要管理整个租户时，才把账号加入 Administrators 组。",
            "接手人通过自己的邮箱激活账号，设置独立密码和多因素验证。在另一个浏览器窗口登录，打开默认域，核实自己的组成员身份以及实际需要的管理权限。",
            "确认自动化任务已经换用自己的凭据，再按交接计划撤回旧账号的权限。Administrators 组里必须始终有人。"
          ]
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 核对密码有效期",
          consolePath: ["OCI-Start", "OCI 租户管理", "用户管理", "密码策略"],
          paragraphs: [
            "导入租户后，从目标租户的「…」菜单进入「用户管理」。有域安全管理权限时，点「密码策略」，在「当前策略」下逐条核对自定义策略的名称和到期天数。",
            "如果这些策略都要采用同一周期，在「策略配置」里设置「启用密码过期」和有效天数，点「保存策略」，再打开复查。面板会统一更新该域的自定义策略。只想改某个组时，请在 OCI 控制台单独修改对应策略。"
          ]
        }
      ]
    },
    en: {
      title: "Why does my OCI password expire after 120 days?",
      shortTitle: "Password expiry and admin access",
      summary: "Trace a user’s group memberships to the password policy that applies, then check the expiry interval before changing it.",
      note: "[Check which sign-in screen failed](./console-sign-in.html). For an expired password use Forgot Password on the sign-in page. The steps below are for identity domain administrators managing local accounts. For corporate single sign-on, check with the team that manages your identity provider.",
      tags: ["Identity domains", "Password policy", "Groups"],
      sections: [
        {
          id: "find-policy",
          heading: "Find the policy that applies to your user",
          consolePath: ["Identity & Security", "Domains", "Your sign-in domain", "Domain policies", "Password policy"],
          steps: [
            "In the domain you use to sign in, open User management, find your user under Users and note your groups. Return to the domain and open Domain policies. In the older sidebar, look under Settings → Password policy.",
            "Open each relevant policy to check its groups. If several match, the lowest priority number wins. For example, a policy with priority 1 takes precedence over priority 3.",
            "If none of your groups has a policy, use the default. In this example it’s called defaultPasswordPolicy."
          ],
          shot: {
            file: "iam-password-policy-domain-users.png",
            caption: "Check the domain name above the tabs. This example shows User management in the Default domain. Select your username under Users to check your groups."
          }
        },
        {
          id: "password-120",
          heading: "Check the Expires after (days) field",
          paragraphs: [
            "A value of 120 sets a 120-day password lifetime. Before changing it, confirm which groups the policy covers and what your organization requires. Choose Edit password rules. The similarly named Edit password policy controls the description and priority."
          ],
          steps: [
            "Under Custom, enter the lifetime in days. A value of 0 disables scheduled expiry. The Simple and Standard presets have fixed rules.",
            "Select Save changes. Check whether the confirmation dialog will force affected users to set a new password at next sign-in. If you leave that option off, the rules apply when users are created or passwords are reset.",
            "Reopen the policy and verify the interval and groups. To check length and character requirements, use a fictional sample in Test password policy."
          ],
          shot: {
            file: "iam-password-policy-domain-policies.png",
            caption: "Under Domain policies, use your groups and the Priority column to identify the applicable policy. The box marks the default policy. Open the policy that applies to you to check Expires after (days)."
          }
        },
        {
          id: "create-admin",
          heading: "Verify access before an administrator handover",
          paragraphs: [
            "You can change the expiry interval without creating another administrator. If you’re [handing over the tenancy](./admin-handover.html), keep the current session open while the incoming administrator checks access."
          ],
          steps: [
            "In the default domain, open User management → Users → Create. Enter the incoming administrator’s name and email. Add the user to Administrators only if they need full control of the tenancy.",
            "Have the new user activate the account by email, set a unique password and enroll in MFA. In a separate browser session, have them check their group memberships and access to the required administrative pages.",
            "Move automation to its own credentials before retiring the outgoing administrator’s access. Keep at least one member in Administrators at all times."
          ]
        },
        {
          id: "oci-start",
          heading: "Review password lifetimes in OCI-Start",
          consolePath: ["OCI-Start", "OCI Tenants", "User management", "Password policy"],
          paragraphs: [
            "Open the imported tenant’s … menu and choose User management. With domain security permissions, select Password policy. Under Current policies, check each custom policy’s name and expiry interval.",
            "If all custom policies in this domain should share one interval, set Enable password expiry and the lifetime under Policy settings. Select Save policy, then reopen the panel to verify. To change one group’s policy independently, use the OCI Console."
          ]
        }
      ]
    }
  },
  {
    id: "mfa-bypass-code",
    num: "06",
    published: "2026-12-13",
    stage: "security",
    readMin: 4,
    docs: [
      { zh: "生成绕过码", en: "Generating a Bypass Code", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/usersettings/generate-bypass-code.htm" },
      { zh: "管理两步验证", en: "Managing 2-Step Verification", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/mfa/manage-2-step-verification.htm" },
      { zh: "使用其他方法登录身份域", en: "Signing In to an Identity Domain Using an Alternative Login Method", url: "https://docs.oracle.com/en-us/iaas/Content/Identity/usersettings/sign-in-identity-domain-alternative-login-method.htm" }
    ],
    zh: {
      title: "换手机前，给 OCI 登录留一个 MFA 绕过码",
      shortTitle: "MFA 与绕过码",
      summary: "趁旧手机还能验证，生成一次性绕过码。换机时先验证新设备，再移除旧设备。",
      note: "已经卡在等待手机确认的页面？直接看「收不到推送时怎么登录」。自助生成绕过码需要先登录。如果没有提前保存，也没有其他验证方式，就需要管理员协助。",
      tags: ["两步验证", "换机", "绕过码"],
      sections: [
        {
          id: "totp-app",
          heading: "先确认验证器已绑定",
          paragraphs: [
            "平时已经用手机批准登录或输入动态码，可以直接去下一节。首次登录看到「启用安全验证」时，按提示添加一种验证方式。"
          ],
          steps: [
            "选择 Mobile App，用手机上的 Oracle Mobile Authenticator 扫描自己登录页显示的二维码，按页面提示完成验证。二维码包含绑定信息，请勿截屏分享。",
            "看到 Successfully Enrolled 再点 Done。如果还提供 FIDO Authenticator，可以把独立的安全密钥也登记为备用方式。"
          ],
          shot: {
            file: "mfa-bypass-code-enroll.png",
            caption: "首次设置时，这个身份域提供手机应用和 FIDO 验证器两种选择。可用选项取决于域的设置。"
          }
        },
        {
          id: "bypass-code",
          heading: "在个人资料里生成绕过码",
          consolePath: ["右上角头像", "用户设置", "安全性", "绕过码"],
          steps: [
            "登录后点右上角头像，选「用户设置」（User settings）。在「我的概要信息」（My profile）里打开「安全性」（Security）。",
            "找到「绕过码」（Bypass codes），点「生成」（Generate）。把代码和对应的租户、用户名一起存到手机丢失后仍能安全取用的地方，例如离线加密存储。",
            "确认能取出这份记录，再关闭弹窗。自助生成的代码没有到期日，但只能用一次。用掉后回到这里重新生成，替换旧记录。"
          ]
        },
        {
          id: "alternative-login",
          heading: "收不到推送时怎么登录",
          steps: [
            "输入用户名和密码后，在等待手机确认的页面底部点「显示其他登录方法」（Show alternative login methods）。",
            "选择已登记的备用方式，或者点「使用绕过码」，输入预存的代码并验证。若两者都没有，联系身份域管理员核验身份后申请临时绕过码。如果[手机丢失且没有可用的绕过码](./lost-mfa-phone.html)，文中也列出了唯一管理员联系官方支持的入口。",
            "进入控制台后，回到「安全性 → 两步验证」，添加新设备。保留原窗口，另开隐私窗口用新设备登录一次。验证通过后移除旧设备。"
          ],
          shot: {
            file: "mfa-bypass-code-alternative.png",
            caption: "等待推送时，点页面下方的 Show alternative login methods，查看账号可用的其他验证方式。"
          }
        },
        {
          id: "email-mfa",
          heading: "个人页面没有绕过码或邮箱选项",
          paragraphs: [
            "先确认已经完成两步验证注册。仍找不到选项时，请管理员核对该身份域允许的验证因素和控制台登录规则。账号有恢复邮箱，也可能无法用邮件验证码登录。可以[逐项检查邮箱 MFA 设置](./email-mfa.html)。",
            "请管理员在目标域打开 Authentication → Enable or Disable factors，核对 Bypass code 和 Email 是否启用。个人仍需回到自己的「安全性」页面生成代码。"
          ],
          shot: {
            file: "mfa-bypass-code-current-domain.png",
            caption: "图中的 Default 旁标有 Current domain。请管理员选择你登录时用的域，再打开 Authentication。找不到目标域时，先检查上方的 Compartment 筛选条件。"
          }
        },
        {
          id: "oci-start",
          heading: "用 OCI-Start 查看 MFA 状态",
          consolePath: ["OCI-Start", "OCI 租户管理", "用户管理", "多因子认证"],
          paragraphs: [
            "在目标租户的「…」菜单里打开「用户管理」。有域安全管理权限时，切到「多因子认证」，点「刷新状态」，核对邮箱验证、短信或推送、动态验证码的启用情况。邮箱验证开关会影响整个租户，个人换机时无需改动。",
            "如果已在自己信任的 OCI-Start 面板备份过兼容的 TOTP 账号，可以在「我的工具 → MFA 备份」里按名称找到它，复制当前动态码。绕过码仍在 OCI 控制台生成，单独保管。"
          ]
        }
      ]
    },
    en: {
      title: "Save an OCI MFA bypass code before changing phones",
      shortTitle: "MFA and bypass codes",
      summary: "Generate a single-use code while your old phone still works. Test the new device before removing the old one.",
      note: "Stuck waiting for a push notification? Skip to “Sign in without a push notification.” Generating your own code requires an active session. If you have neither a saved code nor another enrolled method, ask your administrator for help.",
      tags: ["MFA", "Changing phones", "Bypass code"],
      sections: [
        {
          id: "totp-app",
          heading: "Check that your authenticator is enrolled",
          paragraphs: [
            "Already approving sign-ins or entering mobile passcodes? Go to the next section. If you see Enable Secure Verification during your first sign-in, enroll a method first."
          ],
          steps: [
            "Choose Mobile App. Scan the QR code on your sign-in page with Oracle Mobile Authenticator and complete verification. Keep that QR code private because it contains enrollment data.",
            "Wait for Successfully Enrolled and select Done. If FIDO Authenticator is available, you can also enroll a separate security key as a backup."
          ],
          shot: {
            file: "mfa-bypass-code-enroll.png",
            caption: "This identity domain offers a mobile app and a FIDO authenticator at enrollment. Your domain controls which methods appear."
          }
        },
        {
          id: "bypass-code",
          heading: "Generate a code in your profile",
          consolePath: ["Profile menu", "User settings", "Security", "Bypass codes"],
          steps: [
            "Open the profile menu at the top right and select User settings. On the My profile page, select Security.",
            "Under Bypass codes, choose Generate. Store the code with the tenancy and username somewhere secure that you can still access if you lose your phone, such as encrypted offline storage.",
            "Check that you can retrieve the record before closing the dialog. A code you generate yourself has no expiry date and works once. After using it, generate a replacement and update your record."
          ]
        },
        {
          id: "alternative-login",
          heading: "Sign in without a push notification",
          steps: [
            "Enter your username and password. While the page is waiting for your phone, select Show alternative login methods.",
            "Select an enrolled backup method or choose Use a bypass code and enter the saved code. If neither is available, ask a domain administrator to verify your identity and issue a temporary code. See [lost phone recovery](./lost-mfa-phone.html) for the support route if you’re the only administrator.",
            "Return to Security → 2-Step Verification and enroll your new device. Keep that session open while testing the new device in a private window. Remove the old device once the test succeeds."
          ],
          shot: {
            file: "mfa-bypass-code-alternative.png",
            caption: "While waiting for a push notification, select Show alternative login methods at the bottom to see your other verification options."
          }
        },
        {
          id: "email-mfa",
          heading: "If bypass codes or email are missing",
          paragraphs: [
            "Confirm that you’ve enrolled in two-step verification. Ask your administrator to check the factors allowed in your domain and the Console sign-on rule. A recovery email address alone doesn’t enable email verification at sign-in. [Review the email MFA settings](./email-mfa.html).",
            "An administrator can check Bypass code and Email under Authentication → Enable or Disable factors in the relevant domain. Each user still needs to generate a code on their own Security page."
          ],
          shot: {
            file: "mfa-bypass-code-current-domain.png",
            caption: "Default is marked Current domain here. Ask the administrator to open the domain you use to sign in, then select Authentication. Check the Compartment filter if the domain is missing."
          }
        },
        {
          id: "oci-start",
          heading: "Check MFA status in OCI-Start",
          consolePath: ["OCI-Start", "OCI Tenants", "User management", "Multi-factor auth"],
          paragraphs: [
            "Open the tenant’s … menu and choose User management. With domain security permissions, select Multi-factor auth and refresh the status of email, SMS or push, and authenticator codes. The email switch affects the tenant as a whole. Leave it unchanged when replacing your phone.",
            "If you previously backed up a compatible TOTP account on an OCI-Start installation you trust, open Tools → MFA backup, search for its name and copy the current code. Generate bypass codes in the OCI Console and keep them separately."
          ]
        }
      ]
    }
  }
);
