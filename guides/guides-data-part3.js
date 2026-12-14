/* OCI-Start guides 12–14 */
window.OCI_GUIDES = window.OCI_GUIDES || [];

window.OCI_GUIDES.push(
  {
    id: "create-linux-instance",
    num: "12",
    published: "2026-12-13",
    stage: "compute",
    readMin: 5,
    docs: [
      { zh: "创建实例", en: "Creating an Instance", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/launchinginstance.htm" },
      { zh: "计算实例规格", en: "Compute Shapes", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/References/computeshapes.htm" },
      { zh: "预估每月费用", en: "Estimating Monthly Costs", url: "https://docs.oracle.com/en-us/iaas/Content/Billing/Tasks/signingup_topic-Estimating_Costs.htm" }
    ],
    zh: {
      title: "在 OCI 创建 Linux 实例并核对预估费用",
      shortTitle: "创建 Linux 实例",
      summary: "从一台能通过公网 SSH 登录的虚拟机开始。选好镜像和规格，配好主网卡，再逐项核对费用。",
      note: "假设你要装的软件只提供 x86_64 安装包。即使控制台能选到 Arm 机器，装软件时也可能卡住。把软件支持的架构、需要的内存和能接受的月费先写下来，选规格就有了依据。",
      tags: ["Linux", "实例规格", "费用预估"],
      sections: [
        {
          id: "image",
          heading: "选区域、区间和系统镜像",
          consolePath: ["计算", "实例", "创建实例", "基本信息"],
          steps: [
            "看右上角区域和实例列表的区间筛选，切到准备放机器的位置，点 Create instance。给实例起名，例如 `web-test-01`，再核对创建区间。",
            "在「放置」里选可用性域。需要长期运行时，检查容量类型，抢占式实例可能被回收。",
            "在 Image 下点 Change image，选 Oracle Linux 或 Ubuntu 的官方平台镜像，检查发行版本和架构。已有部署脚本时，先看脚本支持哪个系统版本。"
          ],
          shot: {
            file: "create-linux-instance-basic-image.png",
            caption: "在 Basic information 里找到 Image。示例当前是 Oracle Linux 8，点 Change image 可以切换系统和版本。"
          }
        },
        {
          id: "shape",
          heading: "根据软件选处理器，再分配内存",
          paragraphs: [
            "点 Change shape，实例类型选 Virtual machine。运行 x86_64 软件时看 AMD 或 Intel。若应用和依赖都有 arm64 版本，也可以看 Ampere。换过架构后再核对一次镜像。"
          ],
          list: [
            "选中 Flex 规格，填需要的 OCPU 数和内存。控制台会显示当前组合能选的范围。保存后回到摘要，检查两个数字是否都对。",
            "希望用免费资源时，先[核对主区域和剩余额度](./concepts-free-tier.html)，再查目标规格是否符合条件。图里的 AMD 是处理器分类，同一分类下也有收费规格。"
          ],
          shot: {
            file: "create-linux-instance-shape-picker.png",
            caption: "先在上排选 Virtual machine。图中下排框出的是旧款和特殊规格入口。要开 Arm A1，请选它左边的 Ampere，再核对具体机型。"
          }
        },
        {
          id: "network",
          heading: "让主网卡有一条能从家里连进来的路径",
          consolePath: ["网络", "主 VNIC", "公共 IPv4 地址分配"],
          paragraphs: [
            "本例从自己的电脑经公网直连。如果这台机器只供内网使用，选择私有子网并保留私网访问方式即可。"
          ],
          steps: [
            "有现成网络时，选择虚拟云网络（VCN）和公共子网。第一次创建可用表单里的新建选项。如果还要给后台服务单独留一个私有子网，可以先[用 VCN 向导创建两个子网](./vcn-wizard.html)。",
            "私网 IPv4 选自动分配。继续往下，打开「自动分配公共 IPv4 地址」。如果开关不可用，检查选中的子网是否允许公网地址。",
            "核对子网到互联网网关的默认路由。检查安全列表和网络安全组，将 SSH 入站来源限定为自己的公网出口地址加 `/32`，目标端口为 TCP 22。已有宽泛规则时，另加一条窄规则不会缩小访问范围。",
            "在「添加 SSH 密钥」上传自己的公钥，或生成密钥对并当场下载私钥。提交前确认文件已保存在本机。"
          ],
          shot: {
            file: "create-linux-instance-networking-page.png",
            caption: "在 Networking 页先核对 VCN 和公共子网。下方框出的是自动分配私网 IPv4，公网 IPv4 需要继续向下单独设置。"
          }
        },
        {
          id: "review",
          heading: "核对预估月费，创建后再看一次实例详情",
          paragraphs: [
            "到「存储」核对引导卷大小和性能。练习机没有额外数据盘需求时，先保留默认大小。进入「复查」，把规格、镜像、引导卷这三项和预估费用逐一对上。网络流量等用量还会单独计费。"
          ],
          steps: [
            "确认费用在预算内，点一次「创建」。页面超时时先回实例列表按名称查找，避免重复创建。如果返回了错误，先[核对错误码再决定是否重试](./a1-launch-errors.html)。",
            "等状态变成 Running，核对实例详情里的镜像、OCPU、内存和引导卷。在 Networking 页检查主网卡有没有公网 IPv4。",
            "从自己的电脑[用保存的 SSH 私钥登录](./instance-init-checklist.html)。看到终端提示符后，执行 `uname -m`，确认输出与软件要求的 `x86_64` 或 `aarch64` 一致。"
          ]
        },
        {
          id: "oci-start",
          heading: "把已创建的实例同步到 OCI-Start",
          consolePath: ["OCI-Start", "租户区域列表", "同步", "实例列表"],
          paragraphs: [
            "已经在官网建好机器时，找到对应租户和区域，点「同步」。完成后从该区域的「实例列表」按名称和公网 IP 核对这台机器。",
            "下次需要新机器时，才用「添加开机 → 自定义配置」。选模板、镜像和规格，核对引导卷、目标数量及实例预估价格。点「创建开机任务」会提交新的创建请求，可在「查看开机任务」里跟踪进度。"
          ]
        }
      ]
    },
    en: {
      title: "Create your first Linux VM in OCI and check its estimated cost",
      shortTitle: "Create a Linux VM",
      summary: "Choose an image and shape, set up a primary VNIC for public SSH and review the estimate before launching.",
      note: "Suppose your application ships only as an x86_64 binary. An Arm VM might launch successfully but leave you unable to install the application. Start with the supported architecture, memory requirement and monthly budget.",
      tags: ["Linux", "VM shapes", "Cost estimate"],
      sections: [
        {
          id: "image",
          heading: "Choose a region, compartment and image",
          consolePath: ["Compute", "Instances", "Create instance", "Basic information"],
          steps: [
            "Check the region selector and compartment filter, then select Create instance. Give the VM a name such as `web-test-01` and verify the destination compartment.",
            "Under Placement, choose an availability domain. Check the capacity type for a long-running server. OCI can reclaim preemptible capacity.",
            "Under Image, choose Change image and select an Oracle Linux or Ubuntu platform image. Match the release and architecture to your deployment scripts."
          ],
          shot: {
            file: "create-linux-instance-basic-image.png",
            caption: "Find Image under Basic information. This example shows Oracle Linux 8. Select Change image to choose the operating system and release."
          }
        },
        {
          id: "shape",
          heading: "Match the processor to your software and set memory",
          paragraphs: [
            "Select Change shape and choose Virtual machine. For x86_64 software, check AMD or Intel. Consider Ampere if the application and its dependencies support arm64. Recheck the image after switching architectures."
          ],
          list: [
            "For a Flex shape, choose the OCPU and memory values within the displayed ranges. Check both numbers in the summary after selecting the shape.",
            "For free resources, [check your home region and remaining allowance](./concepts-free-tier.html), then verify the exact shape’s eligibility. AMD is a processor category that also includes paid shapes."
          ],
          shot: {
            file: "create-linux-instance-shape-picker.png",
            caption: "Choose Virtual machine at the top. The lower box marks specialty and previous-generation shapes. For Arm A1, select Ampere directly to its left and check the exact shape."
          }
        },
        {
          id: "network",
          heading: "Set up the primary VNIC for SSH from home",
          consolePath: ["Networking", "Primary VNIC", "Public IPv4 address assignment"],
          paragraphs: [
            "This example connects directly over the internet. For an internal server, choose a private subnet and use your private access path."
          ],
          steps: [
            "Select an existing virtual cloud network (VCN) and public subnet. You can also create both in the form. If you need a private subnet for background services too, [use the VCN wizard first](./vcn-wizard.html).",
            "Assign the private IPv4 automatically. Scroll down and enable automatic public IPv4 assignment. If the control is unavailable, check whether the subnet permits public IPs.",
            "Check for a default route to the internet gateway. Review security lists and network security groups to restrict inbound TCP 22 to your public IP followed by `/32`. Adding a narrower rule leaves any broader existing rule in effect.",
            "Under Add SSH keys, upload your public key or generate a pair and download the private key. Verify the local file before submitting."
          ],
          shot: {
            file: "create-linux-instance-networking-page.png",
            caption: "Check the VCN and public subnet under Networking. The lower box selects automatic private IPv4 assignment. Scroll down to configure public IPv4 separately."
          }
        },
        {
          id: "review",
          heading: "Review the monthly estimate and verify the running VM",
          paragraphs: [
            "Under Storage, check boot volume size and performance. The default size is a starting point for a test VM with no extra storage requirements. In Review, check the shape, image and boot volume against the estimate. Usage such as network traffic is billed separately."
          ],
          steps: [
            "If the estimate fits your budget, select Create once. If the page times out, look up the name in Instances before submitting another request. [Check any launch errors](./a1-launch-errors.html) before retrying.",
            "When the VM is Running, check its image, OCPUs, memory and boot volume. On the Networking tab, verify the public IPv4 on the primary VNIC.",
            "[Sign in over SSH](./instance-init-checklist.html) with the private key on your computer. Run `uname -m` to confirm the architecture matches the required `x86_64` or `aarch64` build."
          ]
        },
        {
          id: "oci-start",
          heading: "Sync the new VM to OCI-Start",
          consolePath: ["OCI-Start", "Tenant regions", "Sync", "Instances"],
          paragraphs: [
            "For a VM already created in OCI, choose the tenant and region and select Sync. Once it finishes, open the region’s instance list and match the name and public IP.",
            "When you need another VM, choose Add boot task → Custom configuration. Select a template, image and shape, then check disk size, target count and estimated price. Create launch task submits a new request. Track it under View launch tasks."
          ]
        }
      ]
    }
  },
  {
    id: "resize-instance-shape",
    num: "13",
    published: "2026-12-13",
    stage: "compute",
    readMin: 4,
    docs: [
      { zh: "更改实例规格", en: "Changing the Shape of an Instance", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/resizinginstances.htm" },
      { zh: "灵活规格与 OCPU", en: "Compute Shapes", url: "https://docs.oracle.com/en-us/iaas/Content/Compute/References/computeshapes.htm" }
    ],
    zh: {
      title: "如何调整 OCI 实例的 CPU 和内存？",
      shortTitle: "调整 CPU 与内存",
      summary: "看懂 Flex 规格的可调范围，安排一次重启，在原实例上改配置，再对照 Linux 和控制台的读数。",
      note: "一台 1 OCPU、4 GB 内存的机器，编译时内存吃紧，CPU 却很空闲。可以先看当前 Flex 规格能否只把内存调到 8 GB。下面以只挂引导卷、使用主网卡的普通虚拟机为例。",
      tags: ["Flex", "OCPU", "内存"],
      sections: [
        {
          id: "maintenance",
          heading: "记下当前配置，留出重启时间",
          paragraphs: [
            "打开实例详情，记录实例 OCID、规格全名、OCPU、内存和 IP。查看高峰期的内存用量，特别是打算缩减内存时。调整规格可能同时改变网络带宽和可用网卡数，目标规格的费用也要重新核算。"
          ],
          code: {
            label: "变更前在 Linux 里留一份对照记录",
            content: `uname -m
lscpu
free -h`
          },
          callout: {
            type: "warn",
            title: "运行中的实例会重启",
            text: "先备份关键数据。需要保留系统盘时，参照[引导卷备份与还原](./boot-volume-backup.html)。停止写入，正常关闭需要较长退出时间的应用。若挂了多块数据卷，先查文末的官方限制，按维护计划处理挂载关系。运行中的服务会中断，请在维护窗口操作。"
          }
        },
        {
          id: "edit-shape",
          heading: "找到规格摘要里的编辑入口",
          consolePath: ["计算", "实例", "实例名称", "操作", "更多操作", "编辑"],
          paragraphs: [
            "有些界面直接显示 More actions。进入 Edit instance，找到 Shape summary，点 Edit shape。若需要保持平台不变，先在当前 Flex 系列内调整。固定规格没有独立的 CPU 和内存输入框，只能在兼容列表里另选规格。"
          ],
          shot: {
            file: "resize-instance-shape-edit-panel.png",
            caption: "Edit instance 面板中，Shape summary 列出当前的 2 OCPU 和 16 GB 内存。点右上角的 Edit shape 修改配置。"
          }
        },
        {
          id: "target",
          heading: "填目标总量，保存前再看一遍规格名",
          steps: [
            "展开要用的规格。只加内存时先保留原来的 OCPU，检查 Amount of memory 的范围是否覆盖目标值。",
            "例如从 4 GB 调到 8 GB，内存框填 `8`。若上限不够，重新比较增加 OCPU 和换兼容规格的成本。目标组合还受区域容量和服务限额影响。A1 用户可以对照[从 1+6 调到 2+12 的例子](./arm-upgrade-2-12.html)算一下合计用量。",
            "对照保存前后的差异，点 Save changes，按提示确认重启。状态变化期间避免重复提交。"
          ],
          shot: {
            file: "resize-instance-shape-flex.png",
            caption: "这里展开的是 E5.Flex，两个输入框分别是 OCPU 和内存。只想调整原规格时，请保持自己的规格行选中。"
          }
        },
        {
          id: "verify",
          heading: "为什么选了 2 OCPU，系统里却看到 4 个 CPU？",
          paragraphs: [
            "实例回到 Running 后，先核对控制台中的规格和内存，再重新登录，运行前面的三条命令。x86 上 1 OCPU 通常对应 2 个逻辑 CPU，Ampere A1 上则对应 1 个。Linux 可用内存也可能略低于标称值。",
            "检查原 IP、磁盘挂载和应用健康状态。若申请失败，先核对当前实际配置与工作请求的错误信息。若系统无法启动，检查控制台输出并评估能否恢复原规格。"
          ]
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 修改同一台机器的配置",
          consolePath: ["OCI-Start", "OCI 实例列表", "操作", "调整 CPU / 内存"],
          paragraphs: [
            "按租户和区域找到实例，打开「调整 CPU / 内存」。页面会带出当前数字，改成目标总量。只打算在本次维护窗口执行时，保持「后台轮询扩容」关闭，点「保存」。",
            "开启轮询后，面板会按指定间隔和时段重试，实例可能在稍后重启。等变更完成，再登录系统核对。",
            "如果已在官网调整过，无须重复提交。到「租户区域列表」找到目标区域，点「同步」。等同步完成，再刷新实例列表，核对 CPU 和内存。"
          ]
        }
      ]
    },
    en: {
      title: "Resize CPU and memory on an existing OCI VM",
      shortTitle: "Adjust CPU and memory",
      summary: "Check a Flex shape’s limits, schedule a reboot and compare the resulting CPU and memory figures in Linux and OCI.",
      note: "Imagine a VM with 1 OCPU and 4 GB of RAM runs short of memory during builds while the CPU stays idle. Check whether the current Flex shape allows 8 GB at the same OCPU count. This example assumes a VM with just its boot volume and primary VNIC.",
      tags: ["Flex", "OCPU", "Memory"],
      sections: [
        {
          id: "maintenance",
          heading: "Record the current settings and plan downtime",
          paragraphs: [
            "Record the instance OCID, full shape name, OCPUs, memory and IP addresses. Check peak memory use before downsizing. Changing the shape can alter bandwidth and VNIC limits, so review those and the target price."
          ],
          code: {
            label: "Capture a Linux baseline before changing the shape",
            content: `uname -m
lscpu
free -h`
          },
          callout: {
            type: "warn",
            title: "A running instance will reboot",
            text: "Back up critical data and [create a boot volume backup](./boot-volume-backup.html) if you need a copy of the system disk. Pause writes and shut down slow-to-stop applications gracefully. For multiple attached data volumes, read the linked Oracle restrictions first and plan any required detachments. Schedule the interruption in a maintenance window."
          }
        },
        {
          id: "edit-shape",
          heading: "Open the shape summary",
          consolePath: ["Compute", "Instances", "Your instance", "Actions", "More actions", "Edit"],
          paragraphs: [
            "Some layouts show More actions directly. In Edit instance, find Shape summary and select Edit shape. Stay in the current Flex family to keep the same platform. Fixed shapes require selecting a compatible alternative to change CPU or memory."
          ],
          shot: {
            file: "resize-instance-shape-edit-panel.png",
            caption: "In the Edit instance panel, Shape summary shows 2 OCPUs and 16 GB of memory. Select Edit shape at the top right of the summary."
          }
        },
        {
          id: "target",
          heading: "Enter the target totals and double-check the shape name",
          steps: [
            "Expand the desired shape. For a memory-only change, leave the OCPU count alone and check whether Amount of memory covers your target.",
            "To move from 4 GB to 8 GB, enter `8`. If that exceeds the limit, compare adding OCPUs with switching to a compatible shape. Regional capacity and service limits still apply. For A1, [work through a 1 + 6 to 2 + 12 resize](./arm-upgrade-2-12.html) to check the totals.",
            "Review what will change, select Save changes and acknowledge the reboot if prompted. Wait for completion before submitting another change."
          ],
          shot: {
            file: "resize-instance-shape-flex.png",
            caption: "The example expands E5.Flex to show the OCPU and memory inputs. Keep your original shape selected for an in-family adjustment."
          }
        },
        {
          id: "verify",
          heading: "Why does Linux show four CPUs for two OCPUs?",
          paragraphs: [
            "After the VM returns to Running, verify the shape and memory in OCI. Reconnect and rerun the three commands above. One x86 OCPU typically exposes two logical CPUs, while one Ampere A1 OCPU exposes one. Linux may report slightly less usable memory than the provisioned amount.",
            "Check IPs, disk mounts and application health. If the request fails, check the active shape and work request errors. For boot failures, inspect console output and check whether you can return to the previous shape."
          ]
        },
        {
          id: "oci-start",
          heading: "Update the same VM from OCI-Start",
          consolePath: ["OCI-Start", "OCI Instances", "Actions", "Adjust CPU / memory"],
          paragraphs: [
            "Find the VM by tenant and region. Select Adjust CPU / memory and replace the existing values with the desired totals. For a single attempt during this maintenance window, leave background polling off and select Save.",
            "Polling retries on the schedule you set and can trigger a later reboot. Verify the new values inside Linux once the change is complete.",
            "If you made the change in the OCI Console, skip the edit. Open Tenant regions and select Sync for the target region. Once it finishes, refresh the instance list and check CPU and memory."
          ]
        }
      ]
    }
  },
  {
    id: "expand-boot-volume",
    num: "14",
    published: "2026-12-13",
    stage: "compute",
    readMin: 5,
    docs: [
      { zh: "创建引导卷备份", en: "Creating a Boot Volume Backup", url: "https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/create-bv-boot-volume-backup.htm" },
      { zh: "在线扩容引导卷", en: "Online Resizing a Block or Boot Volume", url: "https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/update-online-resize-block-boot-volume.htm" },
      { zh: "Oracle Linux 的 oci-growfs 工具", en: "OCI Utilities Reference", url: "https://docs.oracle.com/en-us/iaas/oracle-linux/oci/oci-utilities-reference.htm" }
    ],
    zh: {
      title: "引导卷扩容到 80 GB，为什么 Linux 还显示原来的大小？",
      shortTitle: "扩容引导卷",
      summary: "确认占满的是哪块盘，备份后在控制台扩大引导卷，最后在 Oracle Linux 中核对磁盘、分区和文件系统。",
      note: "控制台显示的是云盘总容量，df 显示的是文件系统容量。两边中间还隔着分区，有时也有逻辑卷。先确认空间卡在哪一层，能避免给同一块盘重复加容量。",
      tags: ["引导卷", "备份", "Oracle Linux"],
      sections: [
        {
          id: "locate",
          heading: "把写满的目录对到具体设备上",
          consolePath: ["计算", "实例", "实例名称", "存储", "引导卷"],
          paragraphs: [
            "从实例列表点进目标机器，在存储页记下引导卷的名称、OCID 和可用性域。登录 Linux，先查根目录和实际报错的目录。这里用 `/var/log` 举例。"
          ],
          shot: {
            file: "expand-boot-volume-instance-list.png",
            caption: "先看顶部区域和左侧 Compartment。红框内是实例名称和状态，点目标实例的蓝色名称，进入详情后再核对 OCID。"
          },
          code: {
            label: "只读检查，记录扩容前的输出",
            content: `df -hT / /var/log
findmnt -T /var/log
lsblk -o NAME,TYPE,SIZE,FSTYPE,MOUNTPOINT`
          },
          callout: {
            type: "tip",
            title: "先看挂载点",
            text: "如果日志目录在独立数据盘上，扩大引导卷不会增加它的可用空间。如果整盘已经是 80 GB，根文件系统还是旧大小，确认有可用备份后直接检查分区和文件系统。"
          }
        },
        {
          id: "backup",
          heading: "备份完成后再改容量",
          consolePath: ["存储", "块存储", "引导卷", "目标卷", "备份"],
          steps: [
            "核对源卷 OCID。暂停需要保持一致的写入，数据库另做应用级备份。进入 Backups，点 Create boot volume backup。第一次操作可以对照[引导卷备份与还原](./boot-volume-backup.html)。",
            "起一个含日期的名称，按需选择备份类型和保留时间，核对费用再创建。等备份状态为 Available，记录备份 OCID，确认有恢复权限。",
            "确认新增容量和备份占用都符合预算。原卷只能往大调，无法通过编辑把 80 GB 改回 50 GB。"
          ]
        },
        {
          id: "resize",
          heading: "在引导卷菜单选 Edit，输入新的总容量",
          paragraphs: [
            "回到 Boot volumes 列表，核对目标卷的 Size。在行尾「⋯」菜单选 **Edit**。例如要从 50 GB 扩到 80 GB，Volume size (in GB) 填 `80`，其余性能设置保持原样。"
          ],
          shot: {
            file: "expand-boot-volume-edit-size.png",
            caption: "Oracle 用数据卷演示 Edit volume 的容量输入框。实际操作请从 Boot volumes 打开目标引导卷，核对名称。示例从 50 GB 扩到 80 GB 时，在 Volume Size (in GB) 中填 80，保留原有性能设置。"
          },
          steps: [
            "点 Save changes。如果弹出 Linux 磁盘重扫提示，先复制下来。等卷更新完成，确认控制台显示新容量。",
            "重新执行 `lsblk`。若 TYPE 为 disk 的整盘仍是旧大小，先核对设备路径，再按本次控制台提示重扫对应磁盘。等整盘识别到新容量后再继续。"
          ]
        },
        {
          id: "growfs",
          heading: "让 Oracle Linux 根文件系统使用新增空间",
          paragraphs: [
            "以下操作适用于安装了 OCI Utilities、根文件系统为 XFS 或 ext4 的受支持 Oracle Linux 实例。先用 `findmnt /` 和 `lsblk` 核对根设备。如果根文件系统已随磁盘扩大，可以跳过此步。",
            "使用自定义分区、加密卷或其他发行版时，按对应系统和存储布局的文档操作。没有找到工具或无法确认它识别的目标时，请停止。"
          ],
          code: {
            label: "核对交互提示里的目标后，再确认执行",
            content: "sudo /usr/libexec/oci-growfs"
          },
          callout: {
            type: "tip",
            title: "用同一组命令验收",
            text: "再运行 `lsblk` 和 `df -hT / /var/log`，比较目标挂载点的 Size 和 Avail。引导分区和其他逻辑卷也会占空间，根目录显示的总量通常小于 80 GB。确认应用能正常写入后再恢复业务。"
          }
        },
        {
          id: "oci-start",
          heading: "从 OCI-Start 提交引导卷扩容",
          consolePath: ["OCI-Start", "OCI 实例列表", "操作", "扩容引导卷"],
          paragraphs: [
            "完成备份和设备核对后，也可以从实例操作菜单打开「扩容引导卷」。确认当前容量，在「新容量（GB）」里填目标总量，点「确认扩容」。旁边的「调整 VPU」管的是性能。",
            "已经在控制台扩过的卷无须再次提交。等卷更新完成，到「租户区域列表」对目标区域点「同步」，再刷新实例列表核对容量。Linux 里仍要按前面的方法检查整盘和文件系统。"
          ]
        }
      ]
    },
    en: {
      title: "Expand an OCI boot volume and grow the Linux filesystem",
      shortTitle: "Expand a boot volume",
      summary: "Identify the full disk, back it up, expand the boot volume in OCI and check the disk, partition and filesystem in Oracle Linux.",
      note: "OCI reports the size of the entire volume. The df command reports filesystem size. A partition and sometimes a logical volume sit between the two. Find which layer needs more space before requesting another increase.",
      tags: ["Boot volume", "Backup", "Oracle Linux"],
      sections: [
        {
          id: "locate",
          heading: "Identify the device behind the full directory",
          consolePath: ["Compute", "Instances", "Your instance", "Storage", "Boot volume"],
          paragraphs: [
            "Open the instance and record its boot volume name, OCID and availability domain under Storage. Sign in to Linux and inspect both the root filesystem and the affected directory. This example uses `/var/log`."
          ],
          shot: {
            file: "expand-boot-volume-instance-list.png",
            caption: "Check the region at the top and the Compartment filter on the left. The box marks instance names and states. Select the target VM’s name and verify its OCID on the details page."
          },
          code: {
            label: "Record this read-only baseline",
            content: `df -hT / /var/log
findmnt -T /var/log
lsblk -o NAME,TYPE,SIZE,FSTYPE,MOUNTPOINT`
          },
          callout: {
            type: "tip",
            title: "Check the mount point first",
            text: "If the logs live on a separate data volume, enlarging the boot volume won’t help. If the disk already shows 80 GB but the root filesystem is smaller, verify your backup and go straight to the partition and filesystem checks."
          }
        },
        {
          id: "backup",
          heading: "Finish a backup before resizing",
          consolePath: ["Storage", "Block Storage", "Boot volumes", "Your volume", "Backups"],
          steps: [
            "Match the source volume OCID. Pause writes that require consistency and take an application-level database backup if applicable. Under Backups, select Create boot volume backup. See [how to back up and restore the boot volume](./boot-volume-backup.html) for details.",
            "Use a dated name, select the backup type and retention period, review costs and create the backup. Wait for Available, record the backup OCID and confirm restore permissions.",
            "Include the extra storage and backup in your budget. In-place changes only increase capacity. You can’t edit an 80 GB volume back to 50 GB."
          ]
        },
        {
          id: "resize",
          heading: "Choose Edit on the boot volume and enter the new total",
          paragraphs: [
            "Return to Boot volumes and check the Size column. Open the row menu and select **Edit**. To grow from 50 GB to 80 GB, enter `80` under Volume size (in GB). Leave performance settings unchanged."
          ],
          shot: {
            file: "expand-boot-volume-edit-size.png",
            caption: "Oracle illustrates the Edit volume form with a data volume. For this task, open your boot volume from Boot volumes and verify its name. To grow from 50 GB to 80 GB, enter 80 under Volume Size (in GB) and keep the current performance settings."
          },
          steps: [
            "Select Save changes. Copy any Linux disk rescan instructions shown in the dialog. Wait for the update to finish and confirm the new size in OCI.",
            "Run `lsblk` again. If the whole device marked disk still shows the old size, verify its path and follow the rescan instructions for that device from this operation. Continue once Linux recognizes the new disk size."
          ]
        },
        {
          id: "growfs",
          heading: "Extend the Oracle Linux root filesystem",
          paragraphs: [
            "The following applies to supported Oracle Linux instances with OCI Utilities and an XFS or ext4 root filesystem. Check the root device using `findmnt /` and `lsblk`. Skip this step if the root filesystem already grew.",
            "For custom partitions, encrypted volumes or other distributions, follow the documentation for your OS and disk layout. Stop if the utility is missing or its target is unclear."
          ],
          code: {
            label: "Review the target at the prompt before confirming",
            content: "sudo /usr/libexec/oci-growfs"
          },
          callout: {
            type: "tip",
            title: "Compare with the original readings",
            text: "Run `lsblk` and `df -hT / /var/log` again. Compare Size and Avail on the intended mount point. Boot partitions and other logical volumes also take space, so root can be smaller than 80 GB. Check application writes before restoring traffic."
          }
        },
        {
          id: "oci-start",
          heading: "Request a boot volume expansion in OCI-Start",
          consolePath: ["OCI-Start", "OCI Instances", "Actions", "Expand boot volume"],
          paragraphs: [
            "After backing up and identifying the device, you can also select Expand boot volume from the instance actions. Check the current size, enter your target total under New capacity (GB) and confirm the expansion. The nearby Adjust VPU control changes performance.",
            "If you resized the volume in the console, skip the resize request here. Wait for the change to complete, select Sync for the target region in Tenant regions, then refresh the instance list. Check the disk and filesystem in Linux as described above."
          ]
        }
      ]
    }
  }
);
