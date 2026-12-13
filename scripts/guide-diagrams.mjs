/**
 * 10 bespoke bilingual (ZH / EN) OCI technical architecture & workflow SVG diagrams.
 * Uses site CSS custom properties (--bg, --bg-elv, --bg-soft, --text-1, --text-2,
 * --text-3, --border, --divider, --brand, --brand-soft, --accent, --mono, --sans)
 * so every diagram adapts natively to light & dark themes and stays razor sharp.
 */

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function wrapSvg(uid, title, body, attrs = "") {
  const gId = `dg-grid-${uid}`;
  const aId = `dg-arrow-${uid}`;
  const amId = `dg-arrow-m-${uid}`;
  const resolved = body
    .replaceAll("url(#dg-grid)", `url(#${gId})`)
    .replaceAll("url(#dg-arrow)", `url(#${aId})`)
    .replaceAll("url(#dg-arrow-muted)", `url(#${amId})`);
  return `<svg class="oci-diagram" viewBox="0 0 960 540" width="960" height="540" role="img" aria-label="${esc(title)}"${attrs}>
  <defs>
    <pattern id="${gId}" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M 28 0 L 0 0 0 28" fill="none" stroke="var(--divider)" stroke-opacity=".45" stroke-width="1"/>
    </pattern>
    <marker id="${aId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--brand)"/>
    </marker>
    <marker id="${amId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--text-3)"/>
    </marker>
  </defs>
  <rect width="960" height="540" fill="var(--bg)"/>
  <rect width="960" height="540" fill="url(#${gId})"/>
  ${resolved}
</svg>`;
}

function pill(x, y, w, h, text, accent = false) {
  const fill = accent ? "var(--brand-soft)" : "var(--bg-soft)";
  const stroke = accent ? "var(--brand)" : "var(--border)";
  const color = accent ? "var(--brand)" : "var(--text-2)";
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
  <text x="${x + w / 2}" y="${y + h / 2 + 4.5}" text-anchor="middle" fill="${color}" font-family="var(--mono)" font-size="13" font-weight="650">${esc(text)}</text>`;
}

function box(x, y, w, h, { title, sub, tag, accent = false, warn = false, ok = false } = {}) {
  let stroke = "var(--border)";
  let topBar = "var(--divider)";
  if (accent) { stroke = "var(--brand)"; topBar = "var(--accent)"; }
  if (warn) { stroke = "#d97706"; topBar = "#d97706"; }
  if (ok) { stroke = "#2e7d52"; topBar = "#2e7d52"; }
  let out = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="var(--bg-elv)" stroke="${stroke}" stroke-width="1.5"/>`;
  out += `<rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="5" rx="2" fill="${topBar}"/>`;
  if (tag) {
    out += `<text x="${x + 18}" y="${y + 30}" fill="${accent ? "var(--brand)" : warn ? "#d97706" : ok ? "#2e7d52" : "var(--text-3)"}" font-family="var(--mono)" font-size="12" font-weight="700" letter-spacing="1">${esc(tag)}</text>`;
  }
  if (title) {
    out += `<text x="${x + 18}" y="${y + (tag ? 56 : 36)}" fill="var(--text-1)" font-family="var(--sans)" font-size="17" font-weight="700">${esc(title)}</text>`;
  }
  if (sub) {
    out += `<text x="${x + 18}" y="${y + (tag ? 80 : 60)}" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">${esc(sub)}</text>`;
  }
  return out;
}

export function renderGuideDiagram(slug, lang, extraAttrs = "") {
  const zh = lang === "zh";
  const uid = `${slug}-${lang}`;
  const wrap = (title, body) => wrapSvg(uid, title, body, extraAttrs);

  switch (slug) {
    /* 01: OCI Tenancy Hierarchy + 200GB Free Tier Quota Split */
    case "concepts-free-tier": {
      const title = zh ? "OCI 租户层级与 200GB 免费额度分配图" : "OCI Tenancy Hierarchy & 200GB Always Free Quota Split";
      return wrap(title, `
        ${pill(44, 34, 210, 30, zh ? "OCI 架构与免费额度" : "OCI STRUCTURE & QUOTA", true)}
        <text x="916" y="54" text-anchor="end" fill="var(--text-3)" font-family="var(--mono)" font-size="13">ALWAYS FREE · 200 GB TOTAL</text>

        <!-- Top Tenancy Hierarchy -->
        <rect x="44" y="84" width="872" height="148" rx="12" fill="var(--bg-elv)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="68" y="114" fill="var(--brand)" font-family="var(--mono)" font-size="12.5" font-weight="700">TENANCY · ${zh ? "租户（账号根容器）" : "ROOT ACCOUNT"}</text>
        <rect x="68" y="130" width="252" height="82" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/>
        <text x="86" y="158" fill="var(--text-1)" font-family="var(--sans)" font-size="15" font-weight="700">${zh ? "Compartment（区间）" : "Compartment"}</text>
        <text x="86" y="182" fill="var(--text-2)" font-family="var(--sans)" font-size="13">${zh ? "默认放 root 区间隔离资源" : "Group VMs, VCN & disks"}</text>
        <text x="86" y="201" fill="var(--text-3)" font-family="var(--mono)" font-size="11.5">ocid1.compartment.oc1..</text>

        <line x1="320" y1="171" x2="352" y2="171" stroke="var(--brand)" stroke-width="2" marker-end="url(#dg-arrow)"/>

        <rect x="356" y="130" width="252" height="82" rx="8" fill="var(--bg-soft)" stroke="var(--border)"/>
        <text x="374" y="158" fill="var(--text-1)" font-family="var(--sans)" font-size="15" font-weight="700">${zh ? "Home Region（主区域）" : "Home Region"}</text>
        <text x="374" y="182" fill="var(--text-2)" font-family="var(--sans)" font-size="13">${zh ? "绑定 IAM 与免费计算额度" : "Anchors IAM & Free Tier"}</text>
        <text x="374" y="201" fill="var(--text-3)" font-family="var(--mono)" font-size="11.5">AD-1 / AD-2 / AD-3</text>

        <line x1="608" y1="171" x2="640" y2="171" stroke="var(--brand)" stroke-width="2" marker-end="url(#dg-arrow)"/>

        <rect x="644" y="130" width="248" height="82" rx="8" fill="var(--brand-soft)" stroke="var(--brand)"/>
        <text x="662" y="158" fill="var(--brand)" font-family="var(--sans)" font-size="15" font-weight="700">${zh ? "账号状态（3 种）" : "Account Tiers"}</text>
        <text x="662" y="182" fill="var(--text-1)" font-family="var(--sans)" font-size="13">${zh ? "Trial 赠金 / Always Free" : "Free Trial / Always Free"}</text>
        <text x="662" y="201" fill="var(--text-2)" font-family="var(--mono)" font-size="11.5">${zh ? "PAYG 升级号（免费内 0 元）" : "PAYG ($0 inside free caps)"}</text>

        <!-- Bottom: 200GB Boot Volume Split Comparison -->
        <rect x="44" y="258" width="872" height="244" rx="12" fill="var(--bg-elv)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="68" y="290" fill="var(--text-1)" font-family="var(--sans)" font-size="16" font-weight="700">${zh ? "200GB 免费引导卷额度：两种稳妥分配方案（每台最小 ~47GB）" : "200GB Always Free Boot Volume Pool: Two Clean Allocations (~47GB min each)"}</text>

        <!-- Plan A: 4 VMs -->
        <text x="68" y="324" fill="var(--brand)" font-family="var(--mono)" font-size="12.5" font-weight="700">${zh ? "方案 A · 稳妥 4 机（总计 200GB）" : "PLAN A · 4 BALANCED VMS (200GB EXACT)"}</text>
        <rect x="68" y="336" width="196" height="54" rx="7" fill="var(--bg-soft)" stroke="var(--border)"/>
        <text x="84" y="360" fill="var(--text-1)" font-family="var(--mono)" font-size="13" font-weight="700">AMD #1 · 50GB</text>
        <text x="84" y="379" fill="var(--text-2)" font-family="var(--mono)" font-size="11.5">E2.1.Micro · 1GB</text>

        <rect x="276" y="336" width="196" height="54" rx="7" fill="var(--bg-soft)" stroke="var(--border)"/>
        <text x="292" y="360" fill="var(--text-1)" font-family="var(--mono)" font-size="13" font-weight="700">AMD #2 · 50GB</text>
        <text x="292" y="379" fill="var(--text-2)" font-family="var(--mono)" font-size="11.5">E2.1.Micro · 1GB</text>

        <rect x="484" y="336" width="198" height="54" rx="7" fill="var(--brand-soft)" stroke="var(--brand)"/>
        <text x="500" y="360" fill="var(--brand)" font-family="var(--mono)" font-size="13" font-weight="700">ARM #1 · 50GB</text>
        <text x="500" y="379" fill="var(--text-1)" font-family="var(--mono)" font-size="11.5">A1.Flex · 2C 12GB</text>

        <rect x="694" y="336" width="198" height="54" rx="7" fill="var(--brand-soft)" stroke="var(--brand)"/>
        <text x="710" y="360" fill="var(--brand)" font-family="var(--mono)" font-size="13" font-weight="700">ARM #2 · 50GB</text>
        <text x="710" y="379" fill="var(--text-1)" font-family="var(--mono)" font-size="11.5">A1.Flex · 2C 12GB</text>

        <!-- Plan B: 3 VMs -->
        <text x="68" y="422" fill="var(--text-2)" font-family="var(--mono)" font-size="12.5" font-weight="700">${zh ? "方案 B · 大内存 3 机（总计 200GB）" : "PLAN B · 3 VMS WITH FULL ARM (200GB EXACT)"}</text>
        <rect x="68" y="434" width="196" height="50" rx="7" fill="var(--bg-soft)" stroke="var(--border)"/>
        <text x="84" y="464" fill="var(--text-1)" font-family="var(--mono)" font-size="13" font-weight="700">AMD #1 · 50GB</text>

        <rect x="276" y="434" width="196" height="50" rx="7" fill="var(--bg-soft)" stroke="var(--border)"/>
        <text x="292" y="464" fill="var(--text-1)" font-family="var(--mono)" font-size="13" font-weight="700">AMD #2 · 50GB</text>

        <rect x="484" y="434" width="408" height="50" rx="7" fill="var(--brand-soft)" stroke="var(--brand)"/>
        <text x="504" y="464" fill="var(--brand)" font-family="var(--mono)" font-size="13.5" font-weight="700">ARM FULL · 4 OCPU · 24GB RAM · 100GB BOOT VOLUME</text>
      `);
    }

    /* 02: Home Region Rule & Multi-Region Latency Benchmarks */
    case "region-speed-test": {
      const title = zh ? "OCI 主区域规则与区域延迟测速对比" : "OCI Home Region Rules & Latency Comparison";
      return wrap(title, `
        ${pill(44, 34, 224, 30, zh ? "选区决策与延迟测速" : "REGION SELECTION & RTT", true)}
        <text x="916" y="54" text-anchor="end" fill="var(--text-3)" font-family="var(--mono)" font-size="13">45+ COMMERCIAL REGIONS</text>

        <!-- Left: Home Region vs Extra Region -->
        ${box(44, 88, 396, 190, {
          tag: "HOME REGION · " + (zh ? "不可更改" : "PERMANENT"),
          title: zh ? "注册时选定的主区域" : "Primary Home Region",
          sub: zh ? "IAM 身份管理 + Always Free 永久免费计算额度" : "Owns IAM & all Always Free compute quotas",
          accent: true
        })}
        <text x="64" y="210" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "优先挑晚高峰不绕路、丢包低的区" : "Test both daytime & peak evening routing"}</text>
        <text x="64" y="236" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "多 AD 区域（AD-1/2/3）抢机回旋更大" : "3-AD regions give more ARM capacity pools"}</text>
        <text x="64" y="262" fill="var(--brand)" font-family="var(--mono)" font-size="12.5" font-weight="600">${zh ? "✓ 免费额度仅在 Home Region 生效" : "✓ Always Free compute only counts here"}</text>

        ${box(44, 302, 396, 196, {
          tag: "SUBSCRIBED REGIONS · " + (zh ? "谨慎订阅" : "IRREVERSIBLE"),
          title: zh ? "额外订阅的商业区域" : "Extra Subscribed Regions",
          sub: zh ? "仅 PAYG 升级号可订阅，且无法退订" : "PAYG only — cannot be unsubscribed once added",
          warn: true
        })}
        <text x="64" y="424" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "非主区域开机按量计费，不走免费额度" : "Instances launched here are billed normally"}</text>
        <text x="64" y="450" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "无跨区需求保持单主区最干净" : "Keep single-region unless truly needed"}</text>
        <text x="64" y="476" fill="#d97706" font-family="var(--mono)" font-size="12.5" font-weight="600">! ${zh ? "订阅后不可撤销" : "Subscription cannot be reversed"}</text>

        <!-- Right: Latency Bar Comparison Card -->
        <rect x="468" y="88" width="448" height="410" rx="12" fill="var(--bg-elv)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="494" y="122" fill="var(--brand)" font-family="var(--mono)" font-size="12" font-weight="700">OCI-START · ${zh ? "浏览器直连区域测速示意" : "IN-BROWSER REGION BENCHMARK"}</text>
        <text x="494" y="148" fill="var(--text-1)" font-family="var(--sans)" font-size="16" font-weight="700">${zh ? "白天 vs 晚高峰实测 RTT（示例参考）" : "Daytime vs. Peak Evening RTT (Example)"}</text>

        <!-- Region rows -->
        ${[
          { code: "ap-tokyo-1", name: zh ? "日本 · 东京" : "Japan · Tokyo", w: 118, ms: "58 ms", ad: "1 AD", hot: true },
          { code: "ap-chuncheon-1", name: zh ? "韩国 · 春川" : "Korea · Chuncheon", w: 132, ms: "66 ms", ad: "1 AD", hot: true },
          { code: "ap-singapore-1", name: zh ? "新加坡" : "Singapore", w: 162, ms: "84 ms", ad: "1 AD", hot: true },
          { code: "us-sanjose-1", name: zh ? "美西 · 圣何塞" : "US West · San Jose", w: 238, ms: "148 ms", ad: "1 AD", hot: false },
          { code: "us-phoenix-1", name: zh ? "美西 · 凤凰城" : "US West · Phoenix", w: 256, ms: "162 ms", ad: "3 ADs", hot: false },
          { code: "eu-frankfurt-1", name: zh ? "德国 · 法兰克福" : "EU · Frankfurt", w: 292, ms: "194 ms", ad: "3 ADs", hot: false },
        ].map((r, i) => {
          const y = 176 + i * 50;
          return `
            <text x="494" y="${y + 15}" fill="var(--text-1)" font-family="var(--sans)" font-size="13" font-weight="650">${esc(r.name)}</text>
            <text x="612" y="${y + 15}" fill="var(--text-3)" font-family="var(--mono)" font-size="11.5">${r.code}</text>
            <rect x="494" y="${y + 23}" width="320" height="12" rx="6" fill="var(--bg-soft)"/>
            <rect x="494" y="${y + 23}" width="${r.w}" height="12" rx="6" fill="${r.hot ? "var(--accent)" : "#4c7c66"}"/>
            <text x="824" y="${y + 33}" fill="var(--text-1)" font-family="var(--mono)" font-size="12" font-weight="700">${r.ms}</text>
            <text x="888" y="${y + 15}" text-anchor="end" fill="var(--text-3)" font-family="var(--mono)" font-size="11">${r.ad}</text>
          `;
        }).join("")}
      `);
    }

    /* 03: IAM Admin Handover & 120-Day Password Expiry */
    case "iam-password-policy": {
      const title = zh ? "OCI Identity Domain 管理员接管与 120 天密码策略修改" : "OCI Identity Domain Admin Handover & Password Expiry Policy";
      return wrap(title, `
        ${pill(44, 34, 240, 30, zh ? "IDENTITY DOMAIN 安全接管" : "IDENTITY DOMAIN SETUP", true)}
        <text x="916" y="54" text-anchor="end" fill="var(--text-3)" font-family="var(--mono)" font-size="13">DEFAULT DOMAIN · IAM</text>

        <!-- Flow: 3 horizontal steps -->
        ${box(44, 92, 266, 152, {
          tag: "STEP 01",
          title: zh ? "新建自己的管理员" : "Create New Admin",
          sub: zh ? "Default 域 → 用户 → 创建" : "Default Domain → Users",
          accent: true
        })}
        <text x="62" y="198" fill="var(--text-2)" font-family="var(--sans)" font-size="13">• ${zh ? "勾选加入 Administrators 组" : "Add to Administrators group"}</text>
        <text x="62" y="222" fill="var(--text-2)" font-family="var(--sans)" font-size="13">• ${zh ? "使用本人常用安全邮箱" : "Use your own recovery email"}</text>

        <line x1="312" y1="168" x2="344" y2="168" stroke="var(--brand)" stroke-width="2.2" marker-end="url(#dg-arrow)"/>

        ${box(348, 92, 266, 152, {
          tag: "STEP 02 · " + (zh ? "关键验证" : "VERIFY FIRST"),
          title: zh ? "先用新号实测登录" : "Test New Admin Sign-in",
          sub: zh ? "无痕窗口激活 + 绑定 MFA" : "Activate email & enroll MFA",
          ok: true
        })}
        <text x="366" y="198" fill="var(--text-2)" font-family="var(--sans)" font-size="13">• ${zh ? "确认能进 身份与安全 菜单" : "Confirm IAM console access"}</text>
        <text x="366" y="222" fill="#2e7d52" font-family="var(--sans)" font-size="13">• ${zh ? "验证通过前绝不停用旧号" : "Never lock yourself out"}</text>

        <line x1="616" y1="168" x2="648" y2="168" stroke="var(--brand)" stroke-width="2.2" marker-end="url(#dg-arrow)"/>

        ${box(652, 92, 264, 152, {
          tag: "STEP 03",
          title: zh ? "清理并停用旧用户" : "Deactivate Legacy User",
          sub: zh ? "删旧 API 密钥 → 先停用观察" : "Revoke old keys → Deactivate"
        })}
        <text x="670" y="198" fill="var(--text-2)" font-family="var(--sans)" font-size="13">• ${zh ? "不能登录旧号删自己" : "Cannot delete current session"}</text>
        <text x="670" y="222" fill="var(--text-2)" font-family="var(--sans)" font-size="13">• ${zh ? "停用稳定后再彻底删除" : "Delete only after cooldown"}</text>

        <!-- Bottom: Password Policy 120 -> 0 Highlight -->
        <rect x="44" y="280" width="872" height="218" rx="12" fill="var(--bg-elv)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="68" y="314" fill="var(--brand)" font-family="var(--mono)" font-size="12.5" font-weight="700">STANDARD PASSWORD POLICY · ${zh ? "解除 120 天强制改密" : "DISABLE 120-DAY EXPIRATION"}</text>
        <text x="68" y="340" fill="var(--text-2)" font-family="var(--mono)" font-size="12.5">${zh ? "身份与安全 → 域 → Default → 安全 → 密码策略 → Standard Password Policy → 编辑" : "Identity & Security → Domains → Default → Security → Password policies → Edit"}</text>

        <rect x="68" y="366" width="336" height="104" rx="10" fill="var(--bg-soft)" stroke="#d97706" stroke-width="1.5"/>
        <text x="88" y="394" fill="#d97706" font-family="var(--mono)" font-size="12" font-weight="700">${zh ? "默认配置（易踩坑）" : "DEFAULT SETTING (TRAP)"}</text>
        <text x="88" y="424" fill="var(--text-1)" font-family="var(--mono)" font-size="22" font-weight="700">Expires after: 120 days</text>
        <text x="88" y="452" fill="var(--text-2)" font-family="var(--sans)" font-size="13">${zh ? "放几个月未登录就会强制过期拦截" : "Idle accounts hit forced password reset"}</text>

        <line x1="416" y1="418" x2="494" y2="418" stroke="var(--brand)" stroke-width="3" marker-end="url(#dg-arrow)"/>

        <rect x="506" y="366" width="386" height="104" rx="10" fill="var(--brand-soft)" stroke="var(--brand)" stroke-width="1.8"/>
        <text x="526" y="394" fill="var(--brand)" font-family="var(--mono)" font-size="12" font-weight="700">${zh ? "推荐修改为" : "RECOMMENDED"}</text>
        <text x="526" y="424" fill="var(--text-1)" font-family="var(--mono)" font-size="22" font-weight="700">Expires after: 0 (${zh ? "永不过期" : "Never"})</text>
        <text x="526" y="452" fill="var(--text-1)" font-family="var(--sans)" font-size="13">${zh ? "搭配强密码 + MFA，既安全又不怕过期锁号" : "Pair with strong password + MFA for zero lockouts"}</text>
      `);
    }

    /* 04: Three-Layer MFA Safety Net */
    case "mfa-bypass-code": {
      const title = zh ? "OCI MFA 三重防锁号保护架构" : "OCI Three-Layer MFA Recovery Architecture";
      return wrap(title, `
        ${pill(44, 34, 224, 30, zh ? "OCI 两步验证三保险" : "3-LAYER MFA SAFETY NET", true)}
        <text x="916" y="54" text-anchor="end" fill="var(--text-3)" font-family="var(--mono)" font-size="13">NEVER GET LOCKED OUT</text>

        <!-- Top center sign-in node -->
        <rect x="300" y="84" width="360" height="72" rx="10" fill="var(--bg-elv)" stroke="var(--brand)" stroke-width="1.8"/>
        <text x="480" y="114" text-anchor="middle" fill="var(--brand)" font-family="var(--mono)" font-size="12" font-weight="700">ORACLE CLOUD CONSOLE</text>
        <text x="480" y="140" text-anchor="middle" fill="var(--text-1)" font-family="var(--sans)" font-size="17" font-weight="700">${zh ? "2-Step Verification 登录鉴权入口" : "2-Step Verification Sign-in Gate"}</text>

        <!-- Connector lines -->
        <path d="M 480 156 L 480 186 M 176 186 L 784 186 M 176 186 L 176 218 M 480 186 L 480 218 M 784 186 L 784 218" fill="none" stroke="var(--brand)" stroke-width="2" marker-end="url(#dg-arrow)"/>

        <!-- 3 Layers -->
        ${box(44, 224, 264, 270, {
          tag: "LAYER 01 · " + (zh ? "主力日常" : "PRIMARY"),
          title: zh ? "标准 TOTP 验证器" : "Standard TOTP App",
          sub: "Bitwarden / 1Password / 2FAS",
          accent: true
        })}
        <text x="62" y="338" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "不必强装甲骨文官方 App" : "No proprietary app needed"}</text>
        <text x="62" y="366" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "扫码同时保存明文 Secret" : "Export raw Secret Key"}</text>
        <text x="62" y="394" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "换手机 1 秒恢复动态码" : "Restore on new phone fast"}</text>
        <rect x="62" y="424" width="228" height="46" rx="6" fill="var(--brand-soft)"/>
        <text x="74" y="452" fill="var(--brand)" font-family="var(--mono)" font-size="12" font-weight="700">${zh ? "→ 可存入 OCI-Start MFA 备份" : "→ Sync in OCI-Start MFA Vault"}</text>

        ${box(348, 224, 264, 270, {
          tag: "LAYER 02 · " + (zh ? "无手机备用" : "BACKUP"),
          title: zh ? "电子邮件验证码" : "Email Verification",
          sub: zh ? "手机没电 / 不在身边兜底" : "When phone is unavailable",
          ok: true
        })}
        <text x="366" y="338" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "先去 Default 域 → 安全 → MFA" : "Enable Email in Domain MFA"}</text>
        <text x="366" y="366" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "勾选允许 Email 验证因子" : "Default hides Email factor"}</text>
        <text x="366" y="394" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "回个人页绑定常用邮箱" : "Enroll inbox in My profile"}</text>
        <rect x="366" y="424" width="228" height="46" rx="6" fill="var(--bg-soft)"/>
        <text x="378" y="452" fill="#2e7d52" font-family="var(--mono)" font-size="12" font-weight="700">${zh ? "✓ OCI-Start 支持开关邮箱 MFA" : "✓ Configurable in OCI-Start"}</text>

        ${box(652, 224, 264, 270, {
          tag: "LAYER 03 · " + (zh ? "终极底牌" : "EMERGENCY"),
          title: zh ? "离线绕过码" : "Offline Bypass Code",
          sub: "Bypass Code (User Security)",
          warn: true
        })}
        <text x="670" y="338" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "域用户详情 → 安全 → 绕过码" : "Users → Security → Bypass"}</text>
        <text x="670" y="366" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "自定义次数与较长有效期" : "Set uses & long validity"}</text>
        <text x="670" y="394" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "存离线加密库，用完重签" : "Store offline, rotate anytime"}</text>
        <rect x="670" y="424" width="228" height="46" rx="6" fill="var(--bg-soft)"/>
        <text x="682" y="452" fill="#d97706" font-family="var(--mono)" font-size="12" font-weight="700">${zh ? "! 验证器+邮箱全挂时的门票" : "! Last-resort recovery ticket"}</text>
      `);
    }

    /* 05: Admin Root Key vs Scoped Least-Privilege API User + 401 Check */
    case "api-key-least-privilege": {
      const title = zh ? "OCI 管理员 API 密钥与最小权限专用 API 用户对比" : "OCI Admin API Key vs. Least-Privilege Scoped API User";
      return wrap(title, `
        ${pill(44, 34, 240, 30, zh ? "API 密钥权限最小化" : "LEAST-PRIVILEGE API KEY", true)}
        <text x="916" y="54" text-anchor="end" fill="var(--text-3)" font-family="var(--mono)" font-size="13">IAM POLICY + 401 CHECK</text>

        <!-- Left: Dangerous Admin Key -->
        <rect x="44" y="88" width="404" height="270" rx="12" fill="var(--bg-elv)" stroke="#c2410c" stroke-width="1.6"/>
        <rect x="45" y="89" width="402" height="6" rx="2" fill="#c2410c"/>
        <text x="68" y="122" fill="#c2410c" font-family="var(--mono)" font-size="12.5" font-weight="700">✕ ${zh ? "不推荐 · 直接导出管理员密钥" : "AVOID · EXPORTING ADMIN API KEY"}</text>
        <text x="68" y="152" fill="var(--text-1)" font-family="var(--sans)" font-size="18" font-weight="700">Administrators API Key</text>
        <text x="68" y="188" fill="var(--text-2)" font-family="var(--sans)" font-size="14">• ${zh ? "拥有租户全部权限（含管理 IAM）" : "Full tenancy control including IAM"}</text>
        <text x="68" y="218" fill="var(--text-2)" font-family="var(--sans)" font-size="14">• ${zh ? "一旦私钥泄露可新增管理员接管账号" : "Leaked .pem allows full account takeover"}</text>
        <text x="68" y="248" fill="var(--text-2)" font-family="var(--sans)" font-size="14">• ${zh ? "日常抢机 / 运维完全不需要 IAM 写权限" : "Compute & network ops never need IAM write"}</text>
        <rect x="68" y="278" width="356" height="58" rx="8" fill="var(--bg-soft)" stroke="var(--divider)"/>
        <text x="84" y="303" fill="#c2410c" font-family="var(--mono)" font-size="12" font-weight="700">manage all-resources in tenancy</text>
        <text x="84" y="324" fill="var(--text-3)" font-family="var(--sans)" font-size="12.5">${zh ? "爆炸半径过大，用完建议回官网删除" : "Huge blast radius — revoke after setup"}</text>

        <!-- Arrow -->
        <line x1="456" y1="223" x2="504" y2="223" stroke="var(--brand)" stroke-width="3" marker-end="url(#dg-arrow)"/>

        <!-- Right: Recommended Scoped User -->
        <rect x="512" y="88" width="404" height="270" rx="12" fill="var(--bg-elv)" stroke="#2e7d52" stroke-width="1.8"/>
        <rect x="513" y="89" width="402" height="6" rx="2" fill="#2e7d52"/>
        <text x="536" y="122" fill="#2e7d52" font-family="var(--mono)" font-size="12.5" font-weight="700">✓ ${zh ? "推荐 · 最小权限专用 API 用户" : "RECOMMENDED · SCOPED API USER"}</text>
        <text x="536" y="152" fill="var(--text-1)" font-family="var(--sans)" font-size="18" font-weight="700">oci-ops-api → oci-ops-group</text>
        <text x="536" y="188" fill="var(--text-2)" font-family="var(--mono)" font-size="12.5">+ manage instance-family</text>
        <text x="536" y="214" fill="var(--text-2)" font-family="var(--mono)" font-size="12.5">+ manage virtual-network-family / volume</text>
        <text x="536" y="240" fill="var(--text-2)" font-family="var(--mono)" font-size="12.5">+ read metrics / usage-reports</text>
        <text x="536" y="266" fill="#c2410c" font-family="var(--mono)" font-size="12.5" font-weight="700">- NO manage users / groups / policies</text>
        <rect x="536" y="284" width="356" height="52" rx="8" fill="var(--brand-soft)" stroke="var(--brand)"/>
        <text x="552" y="315" fill="var(--brand)" font-family="var(--sans)" font-size="13.5" font-weight="700">${zh ? "OCI-Start 支持导入时一键自动生成受限 API 用户" : "OCI-Start auto-creates this scoped user in 1 click"}</text>

        <!-- Bottom: 401 Troubleshooting Strip -->
        <rect x="44" y="384" width="872" height="114" rx="12" fill="var(--bg-elv)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="68" y="416" fill="var(--brand)" font-family="var(--mono)" font-size="12.5" font-weight="700">401 NOT AUTHENTICATED · ${zh ? "导入后一直报没权限？先查这两项" : "STUCK ON 401? CHECK THESE TWO FIRST"}</text>
        <rect x="68" y="432" width="402" height="48" rx="7" fill="var(--bg-soft)"/>
        <text x="84" y="461" fill="var(--text-1)" font-family="var(--sans)" font-size="13.5">1. ${zh ? "检查 .pem 私钥首尾完整 + fingerprint 一致" : "Verify full .pem key + matching fingerprint"}</text>
        <rect x="490" y="432" width="402" height="48" rx="7" fill="var(--bg-soft)"/>
        <text x="506" y="461" fill="var(--text-1)" font-family="var(--sans)" font-size="13.5">2. ${zh ? "检查宿主机系统时间同步（timedatectl set-ntp true）" : "Sync host clock (timedatectl set-ntp true)"}</text>
      `);
    }

    /* 06: Identity Domain Security Alerts Pipeline */
    case "domain-security-alerts": {
      const title = zh ? "OCI 身份域安全事件与实时告警链路" : "OCI Identity Domain Security Alerts Pipeline";
      return wrap(title, `
        ${pill(44, 34, 240, 30, zh ? "身份域安全通知链路" : "DOMAIN ALERT PIPELINE", true)}
        <text x="916" y="54" text-anchor="end" fill="var(--text-3)" font-family="var(--mono)" font-size="13">IDENTITY DOMAIN → AUDIT → NOTIFY</text>

        <!-- Column 1: Triggers -->
        <rect x="44" y="96" width="262" height="390" rx="12" fill="var(--bg-elv)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="66" y="130" fill="var(--brand)" font-family="var(--mono)" font-size="12" font-weight="700">01 · ${zh ? "关键敏感动作" : "SENSITIVE EVENTS"}</text>
        ${[
          zh ? "修改 / 重置密码" : "Password reset / change",
          zh ? "新增管理员用户" : "New Administrators user",
          zh ? "增删 MFA / 生成绕过码" : "MFA edit / Bypass code",
          zh ? "异常登录账户锁定" : "Account lockout trigger",
        ].map((item, i) => `
          <rect x="64" y="${152 + i * 78}" width="222" height="58" rx="8" fill="var(--bg-soft)" stroke="var(--divider)"/>
          <circle cx="84" cy="${181 + i * 78}" r="5" fill="var(--accent)"/>
          <text x="98" y="${186 + i * 78}" fill="var(--text-1)" font-family="var(--sans)" font-size="14" font-weight="600">${esc(item)}</text>
        `).join("")}

        <line x1="308" y1="290" x2="354" y2="290" stroke="var(--brand)" stroke-width="2.5" marker-end="url(#dg-arrow)"/>

        <!-- Column 2: Default Domain Notifications -->
        <rect x="358" y="144" width="244" height="292" rx="12" fill="var(--bg-elv)" stroke="var(--brand)" stroke-width="1.8"/>
        <rect x="359" y="145" width="242" height="6" rx="2" fill="var(--accent)"/>
        <text x="380" y="182" fill="var(--brand)" font-family="var(--mono)" font-size="12" font-weight="700">02 · DEFAULT DOMAIN</text>
        <text x="380" y="212" fill="var(--text-1)" font-family="var(--sans)" font-size="18" font-weight="700">${zh ? "域设置 · 通知中心" : "Domain Notifications"}</text>
        <text x="380" y="244" fill="var(--text-2)" font-family="var(--mono)" font-size="12">Domains → Default</text>
        <text x="380" y="266" fill="var(--text-2)" font-family="var(--mono)" font-size="12">→ Settings → Notifications</text>
        <rect x="380" y="294" width="200" height="52" rx="7" fill="var(--brand-soft)"/>
        <text x="394" y="325" fill="var(--brand)" font-family="var(--sans)" font-size="13.5" font-weight="700">${zh ? "✓ 秒级触发安全邮件" : "✓ Instant security email"}</text>
        <rect x="380" y="360" width="200" height="52" rx="7" fill="var(--bg-soft)"/>
        <text x="394" y="391" fill="var(--text-1)" font-family="var(--sans)" font-size="13.5">${zh ? "✓ 同步写入 Audit 日志" : "✓ Recorded in Audit Log"}</text>

        <line x1="604" y1="240" x2="650" y2="200" stroke="var(--brand)" stroke-width="2.2" marker-end="url(#dg-arrow)"/>
        <line x1="604" y1="340" x2="650" y2="380" stroke="var(--brand)" stroke-width="2.2" marker-end="url(#dg-arrow)"/>

        <!-- Column 3: Outputs -->
        ${box(654, 114, 262, 166, {
          tag: "03A · " + (zh ? "第一时间感知" : "IMMEDIATE ALERT"),
          title: zh ? "管理员安全邮箱" : "Admin Recovery Inbox",
          sub: zh ? "秒知密码、MFA 与权限改动" : "Immediate credential change alert",
          ok: true
        })}
        <text x="672" y="246" fill="var(--text-2)" font-family="var(--mono)" font-size="12">→ ${zh ? "立刻回审计查来源 IP" : "Trace caller IP in Audit"}</text>

        ${box(654, 306, 262, 180, {
          tag: "03B · OCI-START",
          title: zh ? "多租户集中监控告警" : "Multi-Tenant Guard",
          sub: zh ? "Cloud Guard + ONS + Events" : "Cloud Guard + ONS + Events",
          accent: true
        })}
        <text x="672" y="424" fill="var(--text-2)" font-family="var(--sans)" font-size="13">• ${zh ? "异常登录直推 TG / Bark / 飞书" : "Telegram / Bark / DingTalk"}</text>
        <text x="672" y="452" fill="var(--text-2)" font-family="var(--sans)" font-size="13">• ${zh ? "集中翻查各租户审计日志" : "Centralized Audit Log view"}</text>
      `);
    }

    /* 07: First 5 Minutes Instance Init Checklist */
    case "instance-init-checklist": {
      const title = zh ? "OCI 实例创建与初始化 5 分钟避坑流程" : "OCI Instance Launch & First 5 Minutes Checklist";
      return wrap(title, `
        ${pill(44, 34, 240, 30, zh ? "实例上线 5 分钟清单" : "FIRST 5 MINUTES CHECKLIST", true)}
        <text x="916" y="54" text-anchor="end" fill="var(--text-3)" font-family="var(--mono)" font-size="13">ARM A1.FLEX / AMD E2.1.MICRO</text>

        <!-- 4 sequential cards in 2x2 grid with arrows -->
        ${box(44, 92, 412, 182, {
          tag: "01 · CREATE INSTANCE",
          title: zh ? "开机页 3 项关键核对" : "3 Checks Before Clicking Create",
          sub: zh ? "镜像架构 + SSH 公钥 + 引导卷配额" : "Image arch + SSH key + Boot Volume cap",
          accent: true
        })}
        <text x="64" y="206" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "ARM 必须选 aarch64（推荐 Debian 12 / Ubuntu）" : "ARM requires aarch64 (Debian 12 / Ubuntu)"}</text>
        <text x="64" y="232" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "务必保存 SSH 私钥或粘贴 id_ed25519.pub" : "Save private key or paste id_ed25519.pub"}</text>
        <text x="64" y="258" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "按 200GB 总额度规划（单台留 50GB）" : "Budget your 200GB pool (50GB per VM)"}</text>

        <line x1="458" y1="183" x2="498" y2="183" stroke="var(--brand)" stroke-width="2.5" marker-end="url(#dg-arrow)"/>

        ${box(504, 92, 412, 182, {
          tag: "02 · NTP CLOCK SYNC",
          title: zh ? "首连 SSH 立刻校时 + 打补丁" : "Enable NTP Clock Sync & Updates",
          sub: "timedatectl set-ntp true",
          ok: true
        })}
        <text x="524" y="206" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "避免系统时间偏差导致 TLS / OCI API 401" : "Prevents TLS failures & OCI API 401 errors"}</text>
        <text x="524" y="232" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "apt update && apt upgrade 补齐安全更新" : "Run apt update && apt upgrade immediately"}</text>
        <text x="524" y="258" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "保持密钥登录，改端口前先开第二会话实测" : "Keep key-only SSH; test port changes first"}</text>

        ${box(44, 308, 412, 186, {
          tag: "03 · 1GB AMD ANTI-OOM",
          title: zh ? "1GB 小机必加 2GB Swap" : "Add 2GB Swap on 1GB Micro VMs",
          sub: "fallocate -l 2G /swapfile",
          warn: true
        })}
        <text x="64" y="422" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "AMD 免费机仅 1GB 内存，升级软件易卡死" : "1GB RAM easily freezes during apt or builds"}</text>
        <text x="64" y="448" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "写入 /etc/fstab 保证重启自动挂载" : "Persist in /etc/fstab across reboots"}</text>
        <text x="64" y="474" fill="#d97706" font-family="var(--mono)" font-size="12" font-weight="600">chmod 600 /swapfile && swapon /swapfile</text>

        <line x1="458" y1="401" x2="498" y2="401" stroke="var(--brand)" stroke-width="2.5" marker-end="url(#dg-arrow)"/>

        ${box(504, 308, 412, 186, {
          tag: "04 · 10TB EGRESS GUARD",
          title: zh ? "出站流量盯防与 OCI-Start 纳管" : "10TB Egress Guard & OCI-Start",
          sub: zh ? "每月 10TB 免费出站，防异常刷流量" : "10TB/mo free egress — guard PAYG bills",
          accent: true
        })}
        <text x="524" y="422" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "OCI-Start 可设月流量阈值自动关机" : "Auto-shutdown at monthly traffic cap"}</text>
        <text x="524" y="448" fill="var(--text-2)" font-family="var(--sans)" font-size="13.5">• ${zh ? "一键开启 Cloud Agent 监控 + Web SSH" : "1-click Cloud Agent monitoring & Web SSH"}</text>
        <text x="524" y="474" fill="var(--brand)" font-family="var(--mono)" font-size="12" font-weight="600">${zh ? "✓ 从开机到日常监控一步到位" : "✓ Boot tasks, SSH & telemetry unified"}</text>
      `);
    }

    /* 08: OCI Two-Layer Firewall (VCN Security List + OS iptables) */
    case "vcn-firewall-ports": {
      const title = zh ? "OCI 双层防火墙结构：VCN 安全列表 + 实例内部 iptables" : "OCI Two-Layer Firewall: VCN Security List + Guest OS iptables";
      return wrap(title, `
        ${pill(44, 34, 240, 30, zh ? "OCI 双层防火墙放行原理" : "OCI TWO-LAYER FIREWALL", true)}
        <text x="916" y="54" text-anchor="end" fill="var(--text-3)" font-family="var(--mono)" font-size="13">CLOUD VCN + GUEST OS</text>

        <!-- Client -->
        <rect x="44" y="160" width="136" height="190" rx="10" fill="var(--bg-elv)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="112" y="218" text-anchor="middle" fill="var(--brand)" font-family="var(--mono)" font-size="12" font-weight="700">PUBLIC</text>
        <text x="112" y="248" text-anchor="middle" fill="var(--text-1)" font-family="var(--sans)" font-size="16" font-weight="700">${zh ? "公网访问" : "Client"}</text>
        <text x="112" y="276" text-anchor="middle" fill="var(--text-2)" font-family="var(--mono)" font-size="12">TCP 80 / 443</text>
        <text x="112" y="298" text-anchor="middle" fill="var(--text-2)" font-family="var(--mono)" font-size="12">or 18423</text>

        <line x1="180" y1="255" x2="226" y2="255" stroke="var(--brand)" stroke-width="2.5" marker-end="url(#dg-arrow)"/>

        <!-- Gate 1: Cloud VCN Security List -->
        <rect x="232" y="106" width="224" height="298" rx="12" fill="var(--bg-elv)" stroke="var(--brand)" stroke-width="1.8"/>
        <rect x="233" y="107" width="222" height="6" rx="2" fill="var(--accent)"/>
        <text x="252" y="140" fill="var(--brand)" font-family="var(--mono)" font-size="12" font-weight="700">GATE 01 · ${zh ? "云端" : "CLOUD"}</text>
        <text x="252" y="168" fill="var(--text-1)" font-family="var(--sans)" font-size="17" font-weight="700">${zh ? "VCN 安全列表 / NSG" : "VCN Security List"}</text>
        <text x="252" y="196" fill="var(--text-2)" font-family="var(--sans)" font-size="13">${zh ? "默认仅放行 TCP 22 & ICMP" : "Defaults to TCP 22 & ICMP only"}</text>

        <rect x="252" y="220" width="184" height="66" rx="7" fill="var(--brand-soft)"/>
        <text x="264" y="246" fill="var(--brand)" font-family="var(--mono)" font-size="12" font-weight="700">Ingress Rule</text>
        <text x="264" y="268" fill="var(--text-1)" font-family="var(--mono)" font-size="11.5">0.0.0.0/0 → TCP 80,443</text>

        <text x="252" y="320" fill="var(--text-3)" font-family="var(--sans)" font-size="12.5">${zh ? "未放行结果：" : "If missing:"}</text>
        <text x="252" y="342" fill="#c2410c" font-family="var(--mono)" font-size="12.5" font-weight="700">✕ Connection timed out</text>
        <text x="252" y="378" fill="var(--brand)" font-family="var(--sans)" font-size="12.5" font-weight="600">${zh ? "→ OCI-Start 可视化增删规则" : "→ Editable in OCI-Start VCN"}</text>

        <line x1="456" y1="255" x2="502" y2="255" stroke="var(--brand)" stroke-width="2.5" marker-end="url(#dg-arrow)"/>

        <!-- Gate 2: OS Firewall -->
        <rect x="508" y="106" width="224" height="298" rx="12" fill="var(--bg-elv)" stroke="#d97706" stroke-width="1.8"/>
        <rect x="509" y="107" width="222" height="6" rx="2" fill="#d97706"/>
        <text x="528" y="140" fill="#d97706" font-family="var(--mono)" font-size="12" font-weight="700">GATE 02 · ${zh ? "系统内部" : "GUEST OS"}</text>
        <text x="528" y="168" fill="var(--text-1)" font-family="var(--sans)" font-size="17" font-weight="700">iptables / firewalld</text>
        <text x="528" y="196" fill="var(--text-2)" font-family="var(--sans)" font-size="13">${zh ? "官方镜像自带靠前 REJECT 规则" : "OCI images ship default REJECT"}</text>

        <rect x="528" y="220" width="184" height="66" rx="7" fill="var(--bg-soft)" stroke="var(--divider)"/>
        <text x="540" y="246" fill="var(--text-1)" font-family="var(--mono)" font-size="11.5" font-weight="700">iptables -I INPUT 6</text>
        <text x="540" y="268" fill="var(--text-2)" font-family="var(--mono)" font-size="11.5">--dports 80,443 ACCEPT</text>

        <text x="528" y="320" fill="var(--text-3)" font-family="var(--sans)" font-size="12.5">${zh ? "漏配结果：" : "If missed:"}</text>
        <text x="528" y="342" fill="#d97706" font-family="var(--mono)" font-size="12.5" font-weight="700">✕ Port still unreachable</text>
        <text x="528" y="378" fill="var(--text-2)" font-family="var(--mono)" font-size="11.5">netfilter-persistent save</text>

        <line x1="732" y1="255" x2="778" y2="255" stroke="#2e7d52" stroke-width="2.5" marker-end="url(#dg-arrow)"/>

        <!-- Service -->
        <rect x="784" y="160" width="132" height="190" rx="10" fill="var(--bg-elv)" stroke="#2e7d52" stroke-width="1.8"/>
        <text x="850" y="218" text-anchor="middle" fill="#2e7d52" font-family="var(--mono)" font-size="12" font-weight="700">REACHABLE</text>
        <text x="850" y="248" text-anchor="middle" fill="var(--text-1)" font-family="var(--sans)" font-size="16" font-weight="700">${zh ? "你的服务" : "Your App"}</text>
        <text x="850" y="278" text-anchor="middle" fill="var(--text-2)" font-family="var(--mono)" font-size="12">Nginx / Web</text>
        <text x="850" y="300" text-anchor="middle" fill="#2e7d52" font-family="var(--mono)" font-size="12" font-weight="700">✓ 200 OK</text>

        <!-- Bottom tip bar -->
        <rect x="44" y="432" width="872" height="62" rx="10" fill="var(--bg-soft)" stroke="var(--divider)"/>
        <text x="68" y="468" fill="var(--text-1)" font-family="var(--sans)" font-size="14" font-weight="600">${zh ? "安全底线：两层都按需放行指定端口，切勿把 3306 / 5432 / 6379 等数据库端口暴露给 0.0.0.0/0" : "Security rule: open only required ports on both layers — never expose 3306 / 5432 / 6379 to 0.0.0.0/0"}</text>
      `);
    }

    /* 09: IPv4 Rotation + 5-Step Native IPv6 Pipeline */
    case "public-ip-ipv6": {
      const title = zh ? "OCI 公网 IPv4 更换与原生 IPv6 五级打通链路" : "OCI Public IPv4 Rotation & 5-Step Native IPv6 Stack";
      return wrap(title, `
        ${pill(44, 34, 240, 30, zh ? "IPV4 更换与 IPV6 五步打通" : "IPV4 ROTATION & IPV6 STACK", true)}
        <text x="916" y="54" text-anchor="end" fill="var(--text-3)" font-family="var(--mono)" font-size="13">VCN → SUBNET → ROUTE → SL → VNIC</text>

        <!-- Left: IPv4 Ephemeral Rotation -->
        <rect x="44" y="90" width="332" height="408" rx="12" fill="var(--bg-elv)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="68" y="124" fill="var(--brand)" font-family="var(--mono)" font-size="12" font-weight="700">PART 01 · EPHEMERAL IPV4</text>
        <text x="68" y="152" fill="var(--text-1)" font-family="var(--sans)" font-size="17" font-weight="700">${zh ? "30 秒免重启换公网 IPv4" : "Rotate IPv4 (No Reboot)"}</text>

        ${[
          { n: "1", t: zh ? "实例 → 附加的 VNIC → 主 VNIC" : "Instance → Attached VNICs" },
          { n: "2", t: zh ? "IPv4 地址 → 右侧菜单「编辑」" : "IPv4 Addresses → Edit" },
          { n: "3", t: zh ? "改为「无公共 IP」并保存释放" : "Set No public IP → Save" },
          { n: "4", t: zh ? "再改回「临时公共 IP」领新 IP" : "Set Ephemeral public IP" },
        ].map((s, i) => `
          <rect x="68" y="${178 + i * 64}" width="284" height="48" rx="7" fill="var(--bg-soft)" stroke="var(--divider)"/>
          <text x="84" y="${207 + i * 64}" fill="var(--brand)" font-family="var(--mono)" font-size="13" font-weight="700">0${s.n}</text>
          <text x="114" y="${207 + i * 64}" fill="var(--text-1)" font-family="var(--sans)" font-size="13.5">${esc(s.t)}</text>
        `).join("")}

        <rect x="68" y="438" width="284" height="42" rx="7" fill="var(--brand-soft)"/>
        <text x="82" y="464" fill="var(--brand)" font-family="var(--sans)" font-size="12.5" font-weight="700">${zh ? "✓ OCI-Start 支持按 CIDR 筛选换 IP" : "✓ OCI-Start CIDR-filtered IP swap"}</text>

        <!-- Right: 5-Step IPv6 Stack -->
        <rect x="404" y="90" width="512" height="408" rx="12" fill="var(--bg-elv)" stroke="var(--brand)" stroke-width="1.6"/>
        <text x="428" y="124" fill="var(--brand)" font-family="var(--mono)" font-size="12" font-weight="700">PART 02 · NATIVE IPV6 (${zh ? "缺一不可" : "ALL 5 REQUIRED"})</text>
        <text x="428" y="152" fill="var(--text-1)" font-family="var(--sans)" font-size="17" font-weight="700">${zh ? "从 VCN 到网卡的 5 级打通顺序" : "Top-Down 5-Layer IPv6 Configuration"}</text>

        ${[
          { step: "01", left: "VCN CIDR", right: zh ? "添加 Oracle 分配的 IPv6 /56 前缀" : "Add Oracle-allocated /56 IPv6 prefix" },
          { step: "02", left: "Subnet", right: zh ? "为子网分配 /64 前缀（如 01）" : "Assign /64 prefix to subnet (e.g. 01)" },
          { step: "03", left: "Route Table", right: zh ? "目标 ::/0 → 指向 Internet Gateway" : "Destination ::/0 → Internet Gateway" },
          { step: "04", left: "Security List", right: zh ? "出站 ::/0 全放 + 入站 ::/0 按需放行" : "Egress ::/0 allow + needed Ingress ::/0" },
          { step: "05", left: "Primary VNIC", right: zh ? "IPv6 地址 → 分配地址 + 机内 dhclient -6" : "Assign IPv6 address + verify ip -6 addr" },
        ].map((row, i) => {
          const y = 176 + i * 62;
          return `
            <rect x="428" y="${y}" width="464" height="48" rx="7" fill="${i === 4 ? "var(--brand-soft)" : "var(--bg-soft)"}" stroke="${i === 4 ? "var(--brand)" : "var(--divider)"}"/>
            <text x="444" y="${y + 29}" fill="var(--brand)" font-family="var(--mono)" font-size="12.5" font-weight="700">${row.step}</text>
            <text x="476" y="${y + 29}" fill="var(--text-1)" font-family="var(--mono)" font-size="12.5" font-weight="700">${row.left}</text>
            <text x="588" y="${y + 29}" fill="var(--text-2)" font-family="var(--sans)" font-size="13">${esc(row.right)}</text>
          `;
        }).join("")}
      `);
    }

    /* 10: VNC Console vs Boot Volume Detach/Attach Rescue */
    case "vnc-rescue-recovery": {
      const title = zh ? "OCI 故障实例双路径救砖方案：VNC 控制台与挂载引导卷" : "OCI Dual-Path Instance Recovery: VNC Console & Boot Volume Mount";
      return wrap(title, `
        ${pill(44, 34, 240, 30, zh ? "故障实例双路径救砖" : "DUAL-PATH INSTANCE RESCUE", true)}
        <text x="916" y="54" text-anchor="end" fill="var(--text-3)" font-family="var(--mono)" font-size="13">VNC / SERIAL + BOOT VOLUME</text>

        <!-- Path A: Soft lockout -->
        <rect x="44" y="88" width="872" height="176" rx="12" fill="var(--bg-elv)" stroke="var(--brand)" stroke-width="1.6"/>
        <text x="68" y="120" fill="var(--brand)" font-family="var(--mono)" font-size="12.5" font-weight="700">PATH A · ${zh ? "系统能启动，仅 SSH / 防火墙锁死（最轻量）" : "OS BOOTS, ONLY SSH / FIREWALL LOCKED (FASTEST)"}</text>

        ${box(68, 138, 236, 104, { tag: "01", title: zh ? "控制台连接" : "Console Connection", sub: "Cloud Shell / VNC" })}
        <line x1="306" y1="190" x2="344" y2="190" stroke="var(--brand)" stroke-width="2.2" marker-end="url(#dg-arrow)"/>
        ${box(348, 138, 250, 104, { tag: "02", title: zh ? "直连串口或 GRUB" : "Serial Login / GRUB", sub: zh ? "按 e 进 init=/bin/bash" : "Single-user recovery" })}
        <line x1="600" y1="190" x2="638" y2="190" stroke="var(--brand)" stroke-width="2.2" marker-end="url(#dg-arrow)"/>
        ${box(642, 138, 250, 104, { tag: "03", title: zh ? "恢复规则 / 重置密码" : "Fix Config & Reboot", sub: zh ? "无需拆盘，分钟级恢复" : "No disk detach needed", ok: true })}

        <!-- Path B: Hard boot failure -->
        <rect x="44" y="288" width="872" height="212" rx="12" fill="var(--bg-elv)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="68" y="320" fill="#d97706" font-family="var(--mono)" font-size="12.5" font-weight="700">PATH B · ${zh ? "内核 / GRUB 损坏或重装失败 → 拆引导卷挂载救砖" : "BROKEN BOOT / REINSTALL FAILED → MOUNT BOOT VOLUME ON HEALTHY VM"}</text>

        ${box(68, 340, 184, 136, { tag: "01", title: zh ? "停止故障机" : "Stop Broken VM", sub: zh ? "保留 Boot Volume" : "Keep Boot Volume", warn: true })}
        <line x1="254" y1="408" x2="282" y2="408" stroke="var(--brand)" stroke-width="2.2" marker-end="url(#dg-arrow)"/>

        ${box(286, 340, 198, 136, { tag: "02 · SAME AD", title: zh ? "挂到同 AD 正常机" : "Attach to Healthy VM", sub: "Paravirtualized" })}
        <line x1="486" y1="408" x2="514" y2="408" stroke="var(--brand)" stroke-width="2.2" marker-end="url(#dg-arrow)"/>

        ${box(518, 340, 184, 136, { tag: "03", title: zh ? "挂载修文件" : "Mount & Repair", sub: "mount /mnt/rescue" })}
        <line x1="704" y1="408" x2="732" y2="408" stroke="var(--brand)" stroke-width="2.2" marker-end="url(#dg-arrow)"/>

        ${box(736, 340, 156, 136, { tag: "04", title: zh ? "卸载并挂回" : "Reattach & Boot", sub: zh ? "顺手做快照备份" : "Snapshot after!", ok: true })}
      `);
    }

    default:
      return "";
  }
}
