/* OCI-Start guides 15–17 */
window.OCI_GUIDES = window.OCI_GUIDES || [];

window.OCI_GUIDES.push(
  {
    id: "boot-volume-backup",
    num: "15",
    published: "2026-12-13",
    stage: "storage",
    readMin: 4,
    docs: [
      { zh: "创建引导卷备份", en: "Creating a Boot Volume Backup", url: "https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/create-bv-boot-volume-backup.htm" },
      { zh: "查看引导卷备份", en: "Listing Boot Volume Backups", url: "https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/list-bv-boot-volume-backup.htm" },
      { zh: "还原引导卷", en: "Restoring a Boot Volume", url: "https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/create-restore-bv-boot-volume-backup.htm" }
    ],
    zh: {
      title: "升级前备份 OCI 引导卷，如何还原到新盘？",
      shortTitle: "引导卷备份与还原",
      summary: "给系统盘留一个恢复点，选定备份时间还原出独立引导卷。原实例继续使用原来的系统盘。",
      note: "假设你今晚要升级系统，想先留一份能取回配置文件的备份。先查清配置文件和业务数据分别存在哪块盘。引导卷备份只包含这块系统盘上的内容，单独挂载的数据盘要另做备份。",
      tags: ["引导卷", "备份", "还原"],
      sections: [
        {
          id: "source-volume",
          heading: "先认准要备份的系统盘",
          consolePath: ["存储", "块存储卷", "引导卷（Boot Volumes）"],
          steps: [
            "打开「计算 → 实例」，进入目标实例的「存储」，记下引导卷的名称、OCID 和可用性域。实例同名时，用卷的 OCID 核对。",
            "在同一区域打开「存储 → 块存储卷」，从侧栏切到「引导卷」。选好卷所在的区间，点进刚才查到的卷。"
          ],
          shot: {
            file: "boot-volume-backup-storage.png",
            caption: "先从红框里的 Block Volumes 进入块存储，再在侧栏选 Boot Volumes。菜单里的 Block Volume Backups 用来查数据盘备份。"
          }
        },
        {
          id: "create-backup",
          heading: "创建一份升级前的备份",
          consolePath: ["引导卷详情", "备份（Backups）", "创建引导卷备份"],
          paragraphs: [
            "运行中的实例也能备份，但此时的磁盘状态类似突然断电。数据库等持续写入的应用，先按应用的备份流程处理，或在维护窗口暂停写入。"
          ],
          steps: [
            "点 Create Boot Volume Backup。名称可写成 `web-before-upgrade`，类型选「全量（Full）」。以后做增量备份也能单独还原到对应时间点。",
            "按需要设置保留期。只做演练时先确认清理日期，谨慎开启「保留锁」。锁定后无法缩短保留期。",
            "提交后打开「引导卷备份（Boot Volume Backups）」，核对来源卷和创建时间。等状态变成 Available 再开始升级。"
          ]
        },
        {
          id: "restore",
          heading: "从选定的时间点还原新卷",
          consolePath: ["引导卷备份", "目标备份行的 …", "还原引导卷（Restore Boot Volume）"],
          steps: [
            "按名称和时间选中刚才的备份，在行末菜单点「还原引导卷」。给新卷起一个容易分辨的名字，例如 `web-restore-test`。",
            "选择目标可用性域。如果要把新卷附加到另一台实例取文件，选那台实例所在的可用性域。保留原容量即可，还原时只能扩容。",
            "确认额外一块盘的用量和费用后，点「还原引导卷」。回到「引导卷」列表，等新卷变成 Available，核对新旧卷的 OCID 不同。"
          ],
          callout: {
            type: "tip",
            title: "还原后原实例为什么没变化？",
            text: "这次操作只创建了新卷。要验证文件，可以把新卷附加到同一可用性域的另一台测试机，按原文件系统的要求只读挂载，再核对升级前的配置。保留原盘和备份，直到验证完毕。"
          }
        },
        {
          id: "test-boot",
          heading: "需要验证能否启动时，再建测试实例",
          paragraphs: [
            "在新卷那一行打开「… → 创建实例」。先确认规格与原系统架构兼容，使用隔离的测试网络，避免旧服务连接生产环境。核对计算费用再提交。登录后检查系统版本和关键服务。"
          ],
          shot: {
            file: "boot-volume-backup-launch.png",
            caption: "旧版控制台在引导卷详情页显示 Create Instance。确认新卷为 Available，再用这个入口测试启动。新版可在卷列表行尾菜单中找到同一操作。"
          }
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 创建和查看引导卷快照",
          consolePath: ["OCI-Start（Redwood）", "块存储与快照", "引导卷"],
          paragraphs: [
            "在顶栏选好租户和区域，打开「引导卷快照」，核对来源卷、备份类型和状态。刚才已在控制台备份过，点「刷新」查看即可。",
            "下次维护前，有管理权限时可以直接在「引导卷」页点「创建快照」，填名称、选增量或全量后提交。要还原系统盘，请回到 OCI 控制台的「引导卷备份」。面板「数据盘备份」里的「恢复为新盘」只适用于数据盘。"
          ]
        }
      ]
    },
    en: {
      title: "Back up an OCI boot volume and restore it to a new disk",
      shortTitle: "Boot volume recovery",
      summary: "Capture a recovery point and restore a separate boot volume while your original instance keeps its existing disk.",
      note: "Suppose you want a copy of your configuration files before tonight’s upgrade. Check which disks hold the files and application data. A boot volume backup covers that system disk alone. Back up any separate data volumes as well.",
      tags: ["Boot volume", "Backup", "Restore"],
      sections: [
        {
          id: "source-volume",
          heading: "Identify the right system disk",
          consolePath: ["Storage", "Block Volumes", "Boot Volumes"],
          steps: [
            "Go to Compute → Instances and open Storage on the target instance. Record the boot volume’s name, OCID and availability domain. Use the volume OCID to distinguish similar names.",
            "In the same region, open Storage → Block Volumes and select Boot Volumes in the sidebar. Choose the volume’s compartment and open the matching disk."
          ],
          shot: {
            file: "boot-volume-backup-storage.png",
            caption: "Open the highlighted Block Volumes link first, then choose Boot Volumes in the sidebar. Block Volume Backups leads to backups of data disks."
          }
        },
        {
          id: "create-backup",
          heading: "Capture the pre-upgrade state",
          consolePath: ["Boot volume details", "Backups", "Create Boot Volume Backup"],
          paragraphs: [
            "A live backup captures a crash-consistent disk state, similar to what you would get after a power failure. For databases and other active writers, follow the application’s backup procedure or pause writes during a maintenance window."
          ],
          steps: [
            "Select Create Boot Volume Backup. Use a name such as `web-before-upgrade` and select Full. Later incremental backups can also restore an entire volume at their respective points in time.",
            "Choose a retention period. For a test, decide when you will clean up first. Enabling a retention lock prevents you from shortening the period.",
            "Submit the backup and open Boot Volume Backups. Match the source volume and creation time. Wait for Available before starting the upgrade."
          ]
        },
        {
          id: "restore",
          heading: "Restore the chosen recovery point",
          consolePath: ["Boot Volume Backups", "Backup row …", "Restore Boot Volume"],
          steps: [
            "Find the backup by name and time. Select Restore Boot Volume from its row menu. Give the new volume a distinct name such as `web-restore-test`.",
            "Choose an availability domain. If you plan to attach the disk to a different instance to recover files, use that instance’s availability domain. Keep the original size or increase it.",
            "Check the storage usage and cost of the extra disk, then select Restore Boot Volume. Return to Boot Volumes, wait for Available and verify that the new and original disks have different OCIDs."
          ],
          callout: {
            type: "tip",
            title: "Why is the original instance unchanged?",
            text: "Restoring creates a separate disk. To verify files, attach the new disk to a different test instance in the same availability domain. Mount it read-only using the procedure for its file system and check your pre-upgrade configuration. Keep the original disk and backup until verification is complete."
          }
        },
        {
          id: "test-boot",
          heading: "Optionally test whether the restored volume boots",
          paragraphs: [
            "Open the new volume’s row menu and select Create instance. Choose a shape compatible with the original system architecture and an isolated test network so the old services cannot reach production systems. Check compute charges before submitting. Sign in to verify the OS version and key services."
          ],
          shot: {
            file: "boot-volume-backup-launch.png",
            caption: "In this older Console, Create Instance appears on the boot volume details page. Wait for Available before testing the restored volume. In the newer list view, open the volume’s row menu for the same action."
          }
        },
        {
          id: "oci-start",
          heading: "Create and review boot volume snapshots in OCI-Start",
          consolePath: ["OCI-Start (Redwood)", "Block Storage & Snapshots", "Boot Volumes"],
          paragraphs: [
            "Select the tenant and region in the top bar. Open Boot Volume Backups to check the source volume, backup type and state. Choose Refresh to see the backup you just created in the Console.",
            "For your next maintenance window, users with management access can select Snapshot under Boot Volumes, enter a name and choose Incremental or Full. To restore a system disk, use Boot Volume Backups in the OCI Console. The Restore action under Block Volume Backups in OCI-Start applies to data disks only."
          ]
        }
      ]
    }
  },
  {
    id: "attach-data-volume",
    num: "16",
    published: "2026-12-13",
    stage: "storage",
    readMin: 3,
    docs: [
      { zh: "创建块存储卷", en: "Creating a Block Volume", url: "https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/creatingavolume.htm" },
      { zh: "将块存储卷附加到实例", en: "Attaching a Block Volume to an Instance", url: "https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/attach-compute-volume-attachment.htm" },
      { zh: "连接块存储卷", en: "Connecting to a Block Volume", url: "https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/connectingtoavolume.htm" }
    ],
    zh: {
      title: "给 Linux 实例附加一块 50 GB 数据盘",
      shortTitle: "创建并附加数据盘",
      summary: "按实例所在的可用性域创建块存储卷，用半虚拟化方式附加，再到系统里确认新设备。",
      note: "这次给一台支持半虚拟化的 Linux 虚拟机加一块独立磁盘。操作完成后，系统里会多出一个块设备，原来根目录的可用空间保持不变。",
      tags: ["块存储卷", "半虚拟化", "lsblk"],
      sections: [
        {
          id: "create-volume",
          heading: "在实例所在的可用性域创建卷",
          consolePath: ["存储", "块存储卷", "创建块存储卷"],
          steps: [
            "打开「计算 → 实例」，在目标实例详情里记下区域、区间和可用性域（AD）。先在 Linux 中运行一次 `lsblk`，留一份加盘前的设备列表。",
            "回到同一区域，打开「存储 → 块存储卷」，点 Create block volume。填名称，例如 `web-data`，选择目标区间和与实例完全相同的 AD。",
            "核对卷大小和性能。如果默认容量过大，点 Custom，填 50 GB，性能选 Balanced。确认用量和费用后提交，等卷状态变成 Available。"
          ],
          shot: {
            file: "attach-data-volume-create.png",
            caption: "图中默认显示 50 GB。实际操作要读 Volume size 一栏，再看上面的 Availability domain 是否与实例一致。"
          },
          callout: {
            type: "warn",
            title: "先把已有系统盘算进去",
            text: "主区域内的引导卷和块存储卷共用 200 GB 免费容量。如果已有卷合计 180 GB，再加 50 GB 就会超出 30 GB。"
          }
        },
        {
          id: "attach-volume",
          heading: "把新盘附加到这一台虚拟机",
          consolePath: ["新卷详情", "已附加的实例", "附加到实例"],
          steps: [
            "点 Attached instances → Attach to instance。选择「半虚拟化（Paravirtualized）」，访问类型选单机读写（Read/Write）。",
            "选实例所在的区间，再选实例。若列表里没有目标机器，先对照区域、区间和 AD。支持固定设备路径时，从 Device path 中选一个可用路径并记下。",
            "点 Attach，等附加记录从 Attaching 变为 Attached。半虚拟化连接由系统完成，无需再执行 iSCSI 登录命令。"
          ],
          shot: {
            file: "attach-data-volume-attach.png",
            caption: "新盘还没有附加记录。点红框里的 Attach to instance，完成后同一张表会列出实例、状态和附加类型。"
          }
        },
        {
          id: "verify-device",
          heading: "回到 Linux 找到新设备",
          paragraphs: [
            "登录刚才的实例，比较加盘前后的设备清单。找出多出来的 `disk`，对照容量和设备路径。"
          ],
          code: { label: "Linux", content: "lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINT\nls -l /dev/oracleoci/ 2>/dev/null" },
          list: [
            "第二行只在系统提供固定设备路径时有输出。对照控制台里记下的路径，看它指向哪个实际设备。",
            "新空盘的 FSTYPE 和 MOUNTPOINT 通常留空。要让应用向目录写入，还要为确认无数据的新盘建立文件系统并挂载。遇到已有分区或文件系统，先查明用途，避免格式化旧盘。确认是刚创建的空盘，再继续[挂载到 Linux 并设置开机自动挂载](./mount-data-volume.html)。"
          ]
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 查挂载关系和管理数据盘",
          consolePath: ["OCI-Start（Redwood）", "块存储与快照", "独立数据盘"],
          paragraphs: [
            "在顶栏选中租户和区域，点「刷新」。找到 `web-data`，对照「挂载状态」里的实例名称。已经附加过的盘无须重复操作。",
            "以后需要加盘，有权限时可直接点「创建数据盘」，设置可用性域、容量和性能。等盘可用，从该行点「挂载」，选同一 AD 的实例，保持跨实例共享关闭。面板提交的是半虚拟化附加请求，Linux 中的目录挂载仍需单独完成。"
          ]
        }
      ]
    },
    en: {
      title: "Attach a 50 GB data disk to a Linux VM",
      shortTitle: "Attach a data volume",
      summary: "Create a block volume in the VM’s availability domain, attach it using paravirtualization and identify the new device in Linux.",
      note: "This walkthrough adds a separate disk to a Linux VM that supports paravirtualized attachments. You will see an additional block device in Linux. Free space on the root file system stays the same.",
      tags: ["Block Volume", "Paravirtualized", "lsblk"],
      sections: [
        {
          id: "create-volume",
          heading: "Create the volume in the VM’s availability domain",
          consolePath: ["Storage", "Block Volumes", "Create block volume"],
          steps: [
            "Open Compute → Instances. Record the target instance’s region, compartment and availability domain (AD). Run `lsblk` on the Linux VM and keep the initial device list for comparison.",
            "In the same region, open Storage → Block Volumes and select Create block volume. Enter a name such as `web-data`, select the target compartment and match the VM’s AD exactly.",
            "Check the volume size and performance. If the default is too large, choose Custom, enter 50 GB and select Balanced. Review usage and charges, submit and wait for Available."
          ],
          shot: {
            file: "attach-data-volume-create.png",
            caption: "This example defaults to 50 GB. Check the actual Volume size on your form and match Availability domain to your VM."
          },
          callout: {
            type: "warn",
            title: "Include existing system disks in your calculation",
            text: "Boot and block volumes share a 200 GB Always Free allowance in the home region. If your existing volumes total 180 GB, another 50 GB puts you 30 GB over."
          }
        },
        {
          id: "attach-volume",
          heading: "Attach the disk to a single VM",
          consolePath: ["Volume details", "Attached instances", "Attach to instance"],
          steps: [
            "Select Attached instances → Attach to instance. Choose Paravirtualized and the single-instance Read/Write access type.",
            "Select the instance’s compartment, then the instance. If it is missing, compare the region, compartment and AD. If supported, select and record a consistent Device path.",
            "Choose Attach. Wait for the attachment to change from Attaching to Attached. A paravirtualized disk connects automatically without iSCSI login commands."
          ],
          shot: {
            file: "attach-data-volume-attach.png",
            caption: "The new disk has no attachments yet. Select Attach to instance. This same table will show the VM, state and attachment type."
          }
        },
        {
          id: "verify-device",
          heading: "Identify the new device in Linux",
          paragraphs: [
            "Sign in to the same VM and compare the device list with your earlier output. Find the additional `disk` and verify its size and device path."
          ],
          code: { label: "Linux", content: "lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINT\nls -l /dev/oracleoci/ 2>/dev/null" },
          list: [
            "The second command produces output on systems with consistent device paths. Match the path you recorded in the Console to its actual device.",
            "A new blank disk typically has empty FSTYPE and MOUNTPOINT fields. To write to a directory you still need to create and mount a file system on the confirmed empty disk. Investigate any existing partitions or file systems before formatting. For a verified new disk, continue to [mount it in Linux and configure automatic mounting](./mount-data-volume.html)."
          ]
        },
        {
          id: "oci-start",
          heading: "Manage data disks and check attachments in OCI-Start",
          consolePath: ["OCI-Start (Redwood)", "Block Storage & Snapshots", "Block Volumes"],
          paragraphs: [
            "Select the tenant and region in the top bar and choose Refresh. Find `web-data` and verify the VM name under Attachment. An existing attachment needs no further action.",
            "For future disks, users with management access can select Create Block Volume and choose the AD, size and performance. When the disk is ready, select Attach on its row, choose a VM in the same AD and leave sharing off. OCI-Start submits a paravirtualized attachment request. Mount the file system separately in Linux."
          ]
        }
      ]
    }
  },
  {
    id: "private-bucket",
    num: "17",
    published: "2026-12-13",
    stage: "storage",
    readMin: 3,
    docs: [
      { zh: "创建对象存储桶", en: "Creating an Object Storage Bucket", url: "https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/managingbuckets_topic-To_create_a_bucket.htm" },
      { zh: "上传对象", en: "Uploading an Object to a Bucket", url: "https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/managingobjects_topic-To_upload_objects_to_a_bucket.htm" },
      { zh: "下载对象", en: "Downloading an Object from a Bucket", url: "https://docs.oracle.com/en-us/iaas/Content/Object/Tasks/managingobjects_topic-To_download_an_object_from_a_bucket.htm" }
    ],
    zh: {
      title: "用 OCI 对象存储创建私有桶，上传并验证文件",
      shortTitle: "私有桶与文件传输",
      summary: "建一个标准层的私有桶，确认可见性，上传一份小文件并下载验证。全程无需开放公共读取。",
      note: "先在电脑上建一个 sample-file.txt，写一行自己能认出来的文字。等会儿下载到另一个目录，再把两份文件放在一起比对。练习时别用证书、私钥或客户资料。",
      tags: ["对象存储", "私有桶", "上传下载"],
      sections: [
        {
          id: "create-bucket",
          heading: "选择标准层，建好后核对可见性",
          consolePath: ["存储", "对象存储和归档存储", "存储桶（Buckets）", "创建存储桶"],
          steps: [
            "选好区域和区间，点 Create bucket。保留系统生成的名称，或给桶取一个容易辨认且不含敏感信息的名字。",
            "默认存储层选「标准（Standard）」。这次需要立刻下载，选 Archive 的话要先还原对象。按所在组织的要求选择加密方式，点 Create bucket。",
            "点进新桶，在「详细信息（Details）」里核对 Visibility 为 **Private**。新桶默认私有。如果发现这里是 Public，先停下并确认自己选对了桶。"
          ],
          shot: {
            file: "private-bucket-create.png",
            caption: "图中的 bucket-demo 是示例名称。Standard 决定取用文件的方式，访问权限要在建好桶后看 Visibility。"
          }
        },
        {
          id: "upload-file",
          heading: "把测试文件放到桶的顶层",
          consolePath: ["存储桶详情", "对象（Objects）", "上传"],
          steps: [
            "在桶的「对象」页点「上传」，部分界面在详情页右上角显示 Upload objects。先把对象名称前缀留空，存储层保持 Standard。",
            "把 `sample-file.txt` 拖进选择框，检查待上传的文件名和大小。如果出现重名覆盖提示，先取消，换个文件名再试。",
            "若有 Next 按钮，先进入核对页，再点 Upload。等上传完成，回到「对象」列表刷新，找到刚才的文件。"
          ],
          shot: {
            file: "private-bucket-upload.png",
            caption: "File upload 区域列出的是待上传文件。图中还要点右下角的 Next，核对后再提交。"
          }
        },
        {
          id: "download-file",
          heading: "下载到新目录，核对内容",
          paragraphs: [
            "打开文件所在行的「… → 下载（Download）」，保存到另一个目录。打开下载的副本，检查自己写下的那行文字。如果把副本放到原文件旁并改名为 `downloaded.txt`，还可以在这个目录中逐字节比较。"
          ],
          code: { label: "macOS / Linux", content: "cmp sample-file.txt downloaded.txt && echo OK" },
          list: [
            "出现 `OK` 表示两份文件内容一致。若提示找不到文件，核对当前目录和下载文件名。",
            "如果控制台能下载，直接把对象地址粘到未登录的浏览器却打不开，这是私有桶的正常表现。自己取文件时用已授权的账号下载即可。"
          ]
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 预览文件或续传",
          consolePath: ["OCI-Start", "OCI 对象存储", "选择存储桶"],
          paragraphs: [
            "选好租户，使用 Redwood 界面时再在顶栏核对区域。选中刚才的存储桶，点「刷新文件」。在测试文件旁点「预览」可以直接读文本，点「下载」保存到本地。",
            "面板也能「新建存储桶」，访问类型选「私有」。以后通过面板上传文件，点「上传 / 续传 → 选择文件 → 开始上传」。分片上传中断后，如果有可续传记录，重新选中同一份原文件，核对内容后点「继续上传」。"
          ],
          callout: {
            type: "warn",
            title: "自己下载时别点「分享链接」",
            text: "[分享链接](./temporary-download-link.html)会给持有链接的人临时读取权限。核查桶是否公开时，以 OCI 控制台实际显示的 Visibility 为准。"
          }
        }
      ]
    },
    en: {
      title: "Create a private OCI Object Storage bucket and verify an upload",
      shortTitle: "Private bucket transfers",
      summary: "Create a private Standard bucket, verify its visibility, upload a small file and download it without enabling public access.",
      note: "Create sample-file.txt on your computer and write one line you will recognize. Later you will download it to a second folder and compare the two files. Keep certificates, private keys and customer records out of this exercise.",
      tags: ["Object Storage", "Private bucket", "File transfer"],
      sections: [
        {
          id: "create-bucket",
          heading: "Choose Standard and verify visibility",
          consolePath: ["Storage", "Object Storage & Archive Storage", "Buckets", "Create bucket"],
          steps: [
            "Select a region and compartment, then choose Create bucket. Keep the generated name or choose a recognizable name without sensitive information.",
            "Choose Standard as the default storage tier for immediate access. Archive objects must be restored before download. Choose encryption settings that meet your organization’s requirements and select Create bucket.",
            "Open the new bucket. Under Details, verify that Visibility is **Private**. New buckets are private by default. If you see Public, stop and check that you opened the right bucket."
          ],
          shot: {
            file: "private-bucket-create.png",
            caption: "The example uses bucket-demo. Standard controls how files are retrieved. Check Visibility after creation to confirm access settings."
          }
        },
        {
          id: "upload-file",
          heading: "Upload the file at the top level of the bucket",
          consolePath: ["Bucket details", "Objects", "Upload"],
          steps: [
            "Select Upload under Objects. Some layouts show Upload objects at the top right of the details page. Leave Object name prefix blank and keep Standard as the storage tier.",
            "Drag `sample-file.txt` into the file picker. Verify the name and size. If you see an overwrite warning, cancel and choose another file name.",
            "If Next appears, open the review step and select Upload. Wait for completion, then refresh Objects and locate the uploaded file."
          ],
          shot: {
            file: "private-bucket-upload.png",
            caption: "File upload lists the selected files. In this layout, choose Next at the lower right to review them before submitting."
          }
        },
        {
          id: "download-file",
          heading: "Download a separate copy and compare",
          paragraphs: [
            "Select Download from the object’s row menu and save the file to another folder. Open the downloaded copy and check your line of text. For a byte-by-byte comparison, put the copy next to the original as `downloaded.txt` and run the command in that directory."
          ],
          code: { label: "macOS / Linux", content: "cmp sample-file.txt downloaded.txt && echo OK" },
          list: [
            "`OK` means both files contain identical bytes. If a file is missing, check the current directory and the download name.",
            "A private object may download successfully through the Console while its plain URL fails in a signed-out browser. Use your authorized account for personal downloads."
          ]
        },
        {
          id: "oci-start",
          heading: "Preview files or resume uploads in OCI-Start",
          consolePath: ["OCI-Start", "OCI Object Storage", "Select a bucket"],
          paragraphs: [
            "Choose the tenant. In the Redwood interface, also check the region in the top bar. Select your bucket and choose Refresh files. Select Preview beside the test file to read its text or Download to save it locally.",
            "You can also select Create bucket and choose Private. For future transfers, open Upload / resume, choose your files and start the upload. If a multipart transfer stops and a resumable record appears, reselect the same original file, verify its contents and continue the upload."
          ],
          callout: {
            type: "warn",
            title: "Use Download for your own copy",
            text: "[Share link](./temporary-download-link.html) grants temporary read access to anyone who has the link. Verify the bucket’s actual Visibility in the OCI Console."
          }
        }
      ]
    }
  }
);
