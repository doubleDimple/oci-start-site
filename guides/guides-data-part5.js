/* OCI-Start guides 18–19 */
window.OCI_GUIDES = window.OCI_GUIDES || [];

window.OCI_GUIDES.push(
  {
    id: "vcn-wizard",
    num: "18",
    published: "2026-12-13",
    stage: "network",
    readMin: 4,
    docs: [
      { zh: "虚拟网络向导", en: "Virtual Networking Wizards", url: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/quickstartnetworking.htm" },
      { zh: "VCN 与子网", en: "Overview of VCNs and Subnets", url: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/Overview_of_VCNs_and_Subnets.htm" },
      { zh: "VCN 路由表", en: "VCN Route Tables", url: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/managingroutetables.htm" }
    ],
    zh: {
      title: "用 OCI VCN 向导创建公共和私有子网，核对出站路由",
      shortTitle: "VCN 向导与子网路由",
      summary: "给网站和后台任务各留一个子网。用向导创建 VCN，沿着两张路由表检查互联网网关、NAT 网关和服务网关。",
      note: "假设网站需要直接接收访客请求，后台任务只需定时下载更新。网站实例放在公有子网，分配公网 IP。后台实例放在私有子网，借 NAT 网关主动访问互联网。下面先把网络搭好，无需创建实例。",
      tags: ["VCN", "子网", "路由表"],
      sections: [
        {
          id: "start-wizard",
          heading: "选创建新网络的向导",
          consolePath: ["网络", "虚拟云网络", "操作", "启动 VCN 向导"],
          steps: [
            "在控制台顶栏切到准备运行实例的区域。打开「网络 → 虚拟云网络」，点「操作」（Actions）里的「启动 VCN 向导」。有些布局直接显示这个按钮。",
            "选左边的 Create VCN with Internet Connectivity，再点右下角的 Start VCN Wizard。右边的选项用于把站点到站点 VPN 接入已有网络。"
          ],
          shot: {
            file: "vcn-wizard-start.png",
            caption: "左侧方案会一起创建公有和私有子网。图里的 IG、NAT 和 SG 分别代表互联网网关、NAT 网关和服务网关。"
          }
        },
        {
          id: "cidr-plan",
          heading: "填好三个网段，确认子网没有重叠",
          paragraphs: [
            "填入 VCN 名称，选择资源所在区间。下面按截图配置 IPv4。将来要与办公室或其他 VCN 互通，先核对对端网段，避开已经占用的地址范围。"
          ],
          list: [
            "VCN 的 IPv4 CIDR 填 `10.0.0.0/16`，这是整个网络的地址范围。",
            "公有子网填 `10.0.2.0/24`，留给需要直接分配公网 IPv4 的实例。",
            "私有子网填 `10.0.1.0/24`。它和公有子网都落在上面的 /16 内，两个 /24 彼此独立。"
          ],
          steps: [
            "保留图中的 DNS 主机名选项，点「下一步」。在预览中逐项核对区间、两个子网的类型和网段，再点「创建」。",
            "等待任务结束，进入新建的 VCN。在「子网」中确认两行都显示 Available，各自的访问类型与网段一致。"
          ],
          shot: {
            file: "vcn-wizard-cidr.png",
            caption: "最上方填 VCN 网段。下面先填公有子网 10.0.2.0/24，再填私有子网 10.0.1.0/24。Demo 是示例区间。"
          }
        },
        {
          id: "verify-routes",
          heading: "同样是 0.0.0.0/0，下一跳应该不同",
          consolePath: ["VCN 详情", "路由", "路由表名称", "路由规则"],
          paragraphs: [
            "先点开两个子网，分别记下关联的路由表。回到 VCN 的「路由」（Routing）页，按名称打开正确的表，在「路由规则」里对照目标地址和目标类型。"
          ],
          list: [
            "公有子网的 `0.0.0.0/0` 应指向 Internet Gateway。再到「网关」页确认这个互联网网关已启用。",
            "私有子网的 `0.0.0.0/0` 应指向 NAT Gateway。访问受支持的 Oracle 服务另有一条更具体的规则，指向 Service Gateway。"
          ],
          shot: {
            file: "vcn-wizard-route.png",
            caption: "这张公有路由表示例中，Destination 是 0.0.0.0/0，Target Type 是 Internet Gateway。网关名称由各自环境决定。"
          },
          callout: {
            type: "tip",
            title: "网站仍然打不开时",
            text: "路由表只决定转发路径。确认实例有公网 IPv4，再[逐层排查端口是否放行](./vcn-firewall-ports.html)，核对服务是否在监听。检查向导生成的 SSH 规则，把来源限制到自己的管理地址。"
          }
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 从子网跳转到关联路由表",
          consolePath: ["OCI-Start · Redwood", "网络管理", "虚拟云网络 (VCN)", "子网"],
          steps: [
            "在 Redwood 顶栏选中已导入的租户和区域，打开「网络管理」。按名称或网段搜索 VCN，点进详情。",
            "用「公有子网」和「私有子网」分别筛选，点每行「关联路由表」下的链接，直接查看对应的默认路由。切到「网关」可核对目标资源。"
          ],
          callout: {
            type: "tip",
            title: "已有网络直接查，避免重复创建",
            text: "面板「创建 VCN」里的「一键初始化」会配置公有子网、互联网网关和默认路由。要获得本文这一对公私子网及 NAT、服务网关，可先用官方向导建好，再回面板管理。"
          }
        }
      ]
    },
    en: {
      title: "Create public and private subnets with the OCI VCN wizard",
      shortTitle: "VCN wizard and subnet routes",
      summary: "Give a website and a background worker separate subnets. Trace their routes through the internet, NAT and service gateways.",
      note: "A website needs to accept requests from visitors. A background worker only needs to download updates. Give the web server a public IP in a public subnet and let the worker use a NAT gateway in a private subnet. You can build and check the network before launching either instance.",
      tags: ["VCN", "Subnets", "Route tables"],
      sections: [
        {
          id: "start-wizard",
          heading: "Start the wizard for a new network",
          consolePath: ["Networking", "Virtual cloud networks", "Actions", "Start VCN Wizard"],
          steps: [
            "Switch to the region where you plan to run the instances. Open Networking → Virtual cloud networks. Choose Start VCN Wizard under Actions or use the button directly on the list page.",
            "Choose Create VCN with Internet Connectivity on the left. Select Start VCN Wizard at the bottom right. The other workflow adds a site-to-site VPN to an existing network."
          ],
          shot: {
            file: "vcn-wizard-start.png",
            caption: "The workflow on the left creates both subnets. IG, NAT and SG stand for the internet, NAT and service gateways."
          }
        },
        {
          id: "cidr-plan",
          heading: "Choose three address ranges",
          paragraphs: [
            "Name the VCN and select a compartment. The example uses IPv4. If you plan to connect to an office network or peer with another VCN, avoid ranges already in use on the other side."
          ],
          list: [
            "Set the VCN IPv4 CIDR to `10.0.0.0/16`. It covers the entire network.",
            "Enter `10.0.2.0/24` for the public subnet, where instances can receive public IPv4 addresses.",
            "Use `10.0.1.0/24` for the private subnet. Both /24 ranges fit inside the /16 and don’t overlap each other."
          ],
          steps: [
            "Keep DNS hostnames enabled as shown and select Next. Review the compartment, subnet types and ranges. Select Create.",
            "Wait for the workflow to complete and open the new VCN. Under Subnets, verify that both rows show Available and match the intended access types and ranges."
          ],
          shot: {
            file: "vcn-wizard-cidr.png",
            caption: "The VCN range comes first, followed by the public subnet 10.0.2.0/24 and private subnet 10.0.1.0/24. Demo is the example compartment."
          }
        },
        {
          id: "verify-routes",
          heading: "Compare the two routes to 0.0.0.0/0",
          consolePath: ["VCN details", "Routing", "Route table name", "Route Rules"],
          paragraphs: [
            "Open each subnet and note its associated route table. Return to Routing on the VCN page, select each table by name and compare the destination and target type under Route Rules."
          ],
          list: [
            "For the public subnet, `0.0.0.0/0` should point to an Internet Gateway. Under Gateways, check that this gateway is enabled.",
            "For the private subnet, `0.0.0.0/0` should point to a NAT Gateway. A more specific rule directs traffic for supported Oracle services to a Service Gateway."
          ],
          shot: {
            file: "vcn-wizard-route.png",
            caption: "In this public route table, the destination is 0.0.0.0/0 and the target type is Internet Gateway. Your gateway name will vary."
          },
          callout: {
            type: "tip",
            title: "If the website is still unreachable",
            text: "Check the instance’s public IPv4 address and [trace the port through the network and host firewalls](./vcn-firewall-ports.html). Verify that the service is listening on the expected port. Review any SSH rule created by the wizard and restrict it to your management address."
          }
        },
        {
          id: "oci-start",
          heading: "Follow a subnet’s route table link in OCI-Start",
          consolePath: ["OCI-Start · Redwood", "Networking", "Virtual cloud networks", "Subnets"],
          steps: [
            "Select the imported tenant and region in the Redwood header. Open Networking and find your VCN by name or CIDR. Open its details.",
            "Filter by Public and Private in turn. Select the Route Table link on each row to inspect its default route. Check the targets under Gateways."
          ],
          callout: {
            type: "tip",
            title: "Use the network you already created",
            text: "Quick setup under Create VCN provisions a public subnet, internet gateway and default route. For both subnets plus NAT and service gateways, use the OCI wizard above, then manage the resulting network here."
          }
        }
      ]
    }
  },
  {
    id: "reserved-public-ip",
    num: "19",
    published: "2026-12-13",
    stage: "network",
    readMin: 5,
    docs: [
      { zh: "临时与保留公网 IP 的区别", en: "Public IP Addresses", url: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/managingpublicIPs.htm" },
      { zh: "创建保留公网 IP", en: "Creating a Reserved Public IP", url: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/reserved-public-ip-create.htm" },
      { zh: "把保留公网 IP 移到另一个私有 IP", en: "Reassigning a Reserved Public IP", url: "https://docs.oracle.com/en-us/iaas/Content/Network/Tasks/reserved-public-ip-reassign.htm" }
    ],
    zh: {
      title: "换实例也能保留原地址？申请和迁移 OCI 保留公网 IP",
      shortTitle: "保留公网 IP 与迁移",
      summary: "给网站申请固定的公网 IPv4，绑定到网卡上的私有 IP。迁移时在新实例上接过同一地址，再核对服务是否切换成功。",
      note: "先在旧实例上看公网 IP 类型。标着 Reserved 的地址可以在同一区域内迁移，直接看第三节。标着 Ephemeral 的临时地址无法原样转成保留地址，首次切换需要更新域名解析和引用旧 IP 的白名单。",
      tags: ["公网 IPv4", "VNIC", "迁移"],
      sections: [
        {
          id: "reserve",
          heading: "在实例所在区域申请地址",
          consolePath: ["网络", "IP 管理", "保留的公共 IP", "保留公共 IP 地址"],
          steps: [
            "切到网站实例所在的区域，打开 Reserved public IPs，点 Reserve public IP address。",
            "填一个能认出用途的名称，例如 `reserved-ip-for-web`，选好区间。没有自带的地址池时，IP address source 保持 Oracle。",
            "确认申请后回到列表，记下分配到的 IPv4 和所在区间。此时地址已经归入租户的保留池，还没有指向任何实例。"
          ],
          shot: {
            file: "reserved-public-ip-create.png",
            caption: "示例中地址来自 Oracle 的地址池，保留在 oci-hol-xx 区间。下一步选择已有地址时会用到这个区间。"
          }
        },
        {
          id: "assign",
          heading: "第一次绑定，先找对私有 IP 那一行",
          consolePath: ["计算", "实例", "网络", "附加的 VNIC", "目标网卡", "IP 管理"],
          paragraphs: [
            "公网地址绑定到网卡上的一个私有 IP。先确认网卡位于公有子网，再打开 IP administration。在 IPv4 表里找到目标私有地址，只有一张网卡的常见配置可选 Primary IP 那行。"
          ],
          steps: [
            "点行尾「… → 编辑」。如果已绑定其他公网地址，先确认有可用的备用管理通道，再选 No public IP，点 Update，重新打开编辑窗口。",
            "选 Reserved public IP，再选 Select Existing Reserved IP Address。切到刚才的区间，核对地址和名称，点 Update。"
          ],
          shot: {
            file: "reserved-public-ip-assign.png",
            caption: "图中把已有保留地址绑定到 10.0.0.107。下方两个下拉框分别选择地址所在的区间和具体的保留地址。"
          },
          callout: {
            type: "warn",
            title: "移除临时地址前，先确认还能登录",
            text: "改成 No public IP 会中断通过该地址建立的连接。[临时公网 IPv4](./public-ip-ipv6.html) 会被释放，无法保证能拿回。可先用私网或已配置好的堡垒机测试登录，再安排切换。"
          }
        },
        {
          id: "move",
          heading: "迁移时从新实例接过地址",
          paragraphs: [
            "这一步适用于已经绑定保留地址的旧实例 A。新实例 B 必须在同一租户、同一区域，允许使用公网 IPv4。先把应用和数据迁好，通过私网检查 B 的服务，再安排切换时间。"
          ],
          steps: [
            "在 B 的网卡上找到没有公网地址的私有 IP，按上一节选择已有保留地址。这次选 A 正在使用的那一个。",
            "确认更新后，OCI 会自动解除 A 上的绑定并把地址移给 B。原有连接可能断开。只要域名原先指向的就是这个保留地址，A 记录可以保持原值。",
            "如果只想暂时停用公网入口，在 A 上编辑私有 IP，选 No public IP 并更新。保留地址会回到租户池中，供以后重新绑定。"
          ],
          shot: {
            file: "reserved-public-ip-target-vnic.png",
            caption: "先在目标网卡的 IP administration 页核对 Public IP address。图中显示 (Not Assigned)，可以点这一行的 Edit，选择要迁入的保留地址。"
          }
        },
        {
          id: "verify",
          heading: "确认新网卡和网站都已切换",
          steps: [
            "刷新 B 的 IP 管理页，核对 Public IP address 一栏里的数字和 Reserved 标记。回到 A，确认它已不再使用这个公网地址。",
            "从外部网络访问网站，同时查看 B 的访问日志，确认新请求确实到了 B。只有首次换用新地址时，才需要把旧的 [DNS A 记录](./domain-to-public-ip.html)改成新值。",
            "如需回退，保留 A 的服务，在 A 原来的私有 IP 上重新选中同一保留地址。涉及数据库写入时，先核对两端数据状态。"
          ],
          shot: {
            file: "reserved-public-ip-check.png",
            caption: "看 Public IP address 后面的 Reserved。右边 IP lifetime 显示的是私有 IP 的生命周期，这两个字段可以不同。"
          }
        },
        {
          id: "oci-start",
          heading: "在 OCI-Start 管理区域里的保留地址",
          consolePath: ["OCI-Start · Redwood", "网络管理", "保留公网 IP"],
          paragraphs: [
            "在 Redwood 顶栏选好租户和区域。进入「保留公网 IP」后，有管理权限的用户可以申请新地址，或在已有地址旁点「编辑/绑定」。"
          ],
          steps: [
            "在「绑定 Private IP OCID」中填入目标私有 IP 的资源标识，形如 `ocid1.privateip.oc1...`。填入实例 ID、网卡 ID 或 10 开头的内网地址都会选错对象。",
            "点「保存更改」，刷新列表核对绑定结果。只想暂时解绑时，选「更多 → 解绑」。请保留需要复用的地址，「释放保留 IP」会永久归还地址。"
          ],
          callout: {
            type: "tip",
            title: "只有网卡 OCID 时",
            text: "在同区域的 Cloud Shell 运行上方只读命令，把 VNIC_OCID 替换成网卡 OCID。在结果中按 ip-address 找到目标内网地址，复制同一条记录的 id。"
          },
          code: {
            label: "OCI Cloud Shell",
            content: "oci network private-ip list --vnic-id VNIC_OCID --all"
          }
        }
      ]
    },
    en: {
      title: "Keep a public IPv4 address when moving to a new OCI instance",
      shortTitle: "Moving a reserved public IP",
      summary: "Reserve an address for a website, assign it to a private IP on a VNIC and move it to a replacement instance. Verify where new requests land.",
      note: "Check the old instance’s public IP type first. If it says Reserved, skip to the third section to move it within the region. An ephemeral address cannot be converted in place. The first switch to a new address will require updates to any DNS records and allowlists that use the old IP.",
      tags: ["Public IPv4", "VNIC", "Migration"],
      sections: [
        {
          id: "reserve",
          heading: "Reserve an address in the instance’s region",
          consolePath: ["Networking", "IP management", "Reserved public IPs", "Reserve public IP address"],
          steps: [
            "Switch to the region that hosts the web server. Open Reserved public IPs and select Reserve public IP address.",
            "Enter a descriptive name such as `reserved-ip-for-web` and choose the compartment. Leave IP address source set to Oracle unless you use your own pool.",
            "Confirm the reservation, return to the list and record the IPv4 address and compartment. The address is now in your tenancy’s pool and has no instance attached."
          ],
          shot: {
            file: "reserved-public-ip-create.png",
            caption: "This example reserves an address from Oracle’s pool in the oci-hol-xx compartment. You’ll select that compartment in the next step."
          }
        },
        {
          id: "assign",
          heading: "Find the right private IP for the first assignment",
          consolePath: ["Compute", "Instances", "Networking", "Attached VNICs", "Your VNIC", "IP administration"],
          paragraphs: [
            "A public IP maps to a private IP on a network interface. Confirm that the VNIC is in a public subnet. Open IP administration and locate the target IPv4 address. For a typical single-interface setup, use the Primary IP row."
          ],
          steps: [
            "Open the row’s … menu and select Edit. If another public address is attached, confirm that you have a working alternative way to sign in. Select No public IP, choose Update and reopen the editor.",
            "Choose Reserved public IP, then Select Existing Reserved IP Address. Switch to the compartment you recorded, check the address and name, and select Update."
          ],
          shot: {
            file: "reserved-public-ip-assign.png",
            caption: "The existing reservation is being assigned to 10.0.0.107. Use the two selectors at the bottom to choose its compartment and address."
          },
          callout: {
            type: "warn",
            title: "Test another way in before removing an ephemeral address",
            text: "Selecting No public IP interrupts connections over that address. An [ephemeral IPv4 address](./public-ip-ipv6.html) is released and you may never get it back. Try signing in over a private network or an existing bastion first."
          }
        },
        {
          id: "move",
          heading: "Move the reservation to the new instance",
          paragraphs: [
            "Assume instance A already holds the reserved address. Instance B must be in the same tenancy and region and support public IPv4. Move the application and data first. Test B privately before scheduling the switch."
          ],
          steps: [
            "Find a private IP on B with no public address. Follow the preceding assignment steps and select the existing reservation currently on A.",
            "When you confirm, OCI automatically unassigns the address from A and moves it to B. Existing connections may drop. If your DNS A record already points to this reservation, keep it unchanged.",
            "To pause public access without moving the address, edit the private IP on A, select No public IP and update. The reservation goes back to your tenancy’s pool for later use."
          ],
          shot: {
            file: "reserved-public-ip-target-vnic.png",
            caption: "In IP administration on the destination VNIC, check Public IP address. This row shows (Not Assigned). Choose Edit to select the reserved address you want to move."
          }
        },
        {
          id: "verify",
          heading: "Verify the new VNIC and the website",
          steps: [
            "Refresh IP administration on B. Check the number and the Reserved label under Public IP address. Confirm that A no longer shows the same public IP.",
            "Visit the website from an external network and watch B’s access log for the request. Update an old [DNS A record](./domain-to-public-ip.html) if you switched to a different address for the first time.",
            "If you need to roll back, keep A available and select the same reservation on A’s original private IP. Check data consistency first if the application accepts writes."
          ],
          shot: {
            file: "reserved-public-ip-check.png",
            caption: "Look for Reserved in the Public IP address column. The adjacent IP lifetime describes the private IP, so the two values can differ."
          }
        },
        {
          id: "oci-start",
          heading: "Manage regional reservations in OCI-Start",
          consolePath: ["OCI-Start · Redwood", "Networking", "Reserved public IPs"],
          paragraphs: [
            "Choose the tenant and region in the Redwood header. With management permissions, open Reserved public IPs to reserve a new address or choose Edit / Bind on an existing address."
          ],
          steps: [
            "Enter the target Private IP OCID, which looks like `ocid1.privateip.oc1...`. Instance IDs, VNIC IDs and numeric IP addresses identify different things.",
            "Select Save Changes and refresh to verify the assignment. Use More → Unassign to keep the reservation for later. Release IP permanently returns the address to the provider."
          ],
          callout: {
            type: "tip",
            title: "If you only have the VNIC OCID",
            text: "Run the read-only command in Cloud Shell in the same region, replacing VNIC_OCID with the interface ID. Find the matching ip-address and copy the id from that entry."
          },
          code: {
            label: "OCI Cloud Shell",
            content: "oci network private-ip list --vnic-id VNIC_OCID --all"
          }
        }
      ]
    }
  }
);
