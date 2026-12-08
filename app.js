(() => {
  const STORAGE_KEY = "rfm_segmentation_studio_v1";

  // Preloaded 4,275-buyer cohort baseline represented via 36 realistic customer cohort records
  // Each sample record represents a scaled cohort slice so totals align with the 4,275-buyer dataset summary.
  const DEFAULT_BUYER_SCALE = 118.75; // 36 * 118.75 = 4,275 buyers in preloaded mode

  const DEFAULT_CUSTOMERS = [
    { id: "C-1001", name: "Raka Wijaya", region: "Jakarta", recency: 4, frequency: 22, monetary: 3420 },
    { id: "C-1002", name: "Nadia Kusuma", region: "Bandung", recency: 7, frequency: 19, monetary: 2980 },
    { id: "C-1003", name: "Dimas Hartono", region: "Surabaya", recency: 3, frequency: 24, monetary: 4150 },
    { id: "C-1004", name: "Sinta Permata", region: "Jakarta", recency: 9, frequency: 16, monetary: 2540 },
    { id: "C-1005", name: "Fajar Nugroho", region: "Semarang", recency: 12, frequency: 15, monetary: 2180 },
    { id: "C-1006", name: "Ayu Lestari", region: "Yogyakarta", recency: 5, frequency: 20, monetary: 3120 },
    { id: "C-1007", name: "Bagas Santoso", region: "Jakarta", recency: 14, frequency: 14, monetary: 1920 },
    { id: "C-1008", name: "Clarissa Tan", region: "Medan", recency: 6, frequency: 17, monetary: 2790 },
    { id: "C-1009", name: "Hendra Gunawan", region: "Surabaya", recency: 19, frequency: 12, monetary: 1640 },
    { id: "C-1010", name: "Mila Anggraini", region: "Bandung", recency: 24, frequency: 11, monetary: 1490 },
    { id: "C-1011", name: "Rizky Ramadhan", region: "Bekasi", recency: 18, frequency: 13, monetary: 1720 },
    { id: "C-1012", name: "Putri Handayani", region: "Semarang", recency: 29, frequency: 10, monetary: 1380 },
    { id: "C-1013", name: "Kevin Setiawan", region: "Jakarta", recency: 21, frequency: 9, monetary: 1580 },
    { id: "C-1014", name: "Dina Kartika", region: "Denpasar", recency: 33, frequency: 11, monetary: 1410 },
    { id: "C-1015", name: "Yoga Saputra", region: "Tangerang", recency: 16, frequency: 10, monetary: 1860 },
    { id: "C-1016", name: "Tania Halim", region: "Surabaya", recency: 27, frequency: 8, monetary: 1290 },
    { id: "C-1017", name: "Arif Maulana", region: "Makassar", recency: 35, frequency: 9, monetary: 1180 },
    { id: "C-1018", name: "Sari Wulandari", region: "Bandung", recency: 22, frequency: 12, monetary: 1540 },
    { id: "C-1019", name: "Lutfi Hakim", region: "Jakarta", recency: 11, frequency: 5, monetary: 680 },
    { id: "C-1020", name: "Dewi Puspita", region: "Yogyakarta", recency: 15, frequency: 4, monetary: 590 },
    { id: "C-1021", name: "Galih Prasetyo", region: "Semarang", recency: 8, frequency: 6, monetary: 840 },
    { id: "C-1022", name: "Intan Maharani", region: "Malang", recency: 28, frequency: 5, monetary: 740 },
    { id: "C-1023", name: "Naufal Akbar", region: "Depok", recency: 17, frequency: 3, monetary: 520 },
    { id: "C-1024", name: "Vina Oktavia", region: "Bogor", recency: 39, frequency: 6, monetary: 910 },
    { id: "C-1025", name: "Reza Kurniawan", region: "Jakarta", recency: 44, frequency: 4, monetary: 640 },
    { id: "C-1026", name: "citra Melati", region: "Bekasi", recency: 25, frequency: 5, monetary: 780 },
    { id: "C-1027", name: "Alvin Wijaya", region: "Medan", recency: 52, frequency: 4, monetary: 610 },
    { id: "C-1028", name: "Maya Salsabila", region: "Bandung", recency: 88, frequency: 3, monetary: 410 },
    { id: "C-1029", name: "Taufik Hidayat", region: "Surabaya", recency: 112, frequency: 2, monetary: 290 },
    { id: "C-1030", name: "Rina Marlina", region: "Semarang", recency: 136, frequency: 2, monetary: 240 },
    { id: "C-1031", name: "Bayu Segara", region: "Denpasar", recency: 95, frequency: 4, monetary: 530 },
    { id: "C-1032", name: "Eko Susanto", region: "Solo", recency: 148, frequency: 1, monetary: 165 },
    { id: "C-1033", name: "Fitri Rahayu", region: "Tangerang", recency: 104, frequency: 3, monetary: 380 },
    { id: "C-1034", name: "Ilham Syahputra", region: "Makassar", recency: 129, frequency: 2, monetary: 215 },
    { id: "C-1035", name: "Nia Kurniawati", region: "Yogyakarta", recency: 76, frequency: 3, monetary: 460 },
    { id: "C-1036", name: "Doni Pratama", region: "Jakarta", recency: 162, frequency: 1, monetary: 140 }
  ].map((c) => ({ ...c, name: c.name.replace(/^c/, "C") }));

  const PLAYBOOKS = {
    Champions: {
      action: "Early-access VIP drops, tiered referral rewards, and dedicated account concierge.",
      channel: "WhatsApp VIP + Personalized Email",
      goal: "Maximize LTV & Referral"
    },
    Loyal: {
      action: "Bundle cross-sell offers, loyalty points accelerator, and quarterly milestone perks.",
      channel: "Lifecycle Email + App Push",
      goal: "Increase Basket Size"
    },
    Potential: {
      action: "Second-purchase incentive voucher, onboarding education, and curated category nudges.",
      channel: "Triggered Email + Retargeting",
      goal: "Convert to Repeat Buyer"
    },
    "At-Risk": {
      action: "Time-bound win-back credit, churn-reason pulse survey, and free-shipping reactivation.",
      channel: "SMS / Direct Outreach",
      goal: "Prevent Churn"
    }
  };

  const SEGMENT_COLORS = {
    Champions: "#16587B",
    Loyal: "#2A7B6F",
    Potential: "#B7791F",
    "At-Risk": "#A8383B"
  };

  const TEMPLATE_CSV = [
    "CUST-201,Anisa Rahman,Jakarta,3,21,3650",
    "CUST-202,Budi Santoso,Surabaya,18,12,1520",
    "CUST-203,Clara Wijaya,Bandung,9,5,740",
    "CUST-204,Dedi Prasetyo,Semarang,124,2,210",
    "CUST-205,Elena Putri,Denpasar,6,18,2890",
    "CUST-206,Farhan Hakim,Medan,34,7,960",
    "CUST-207,Gita Lestari,Yogyakarta,142,1,155",
    "CUST-208,Hadi Kusuma,Tangerang,14,13,1890"
  ].join("\n");

  const defaultState = () => ({
    weights: { r: 1.2, f: 1.0, m: 1.4 },
    customers: DEFAULT_CUSTOMERS,
    isCustomCsv: false,
    rawCsv: "",
    activeSegment: "All",
    search: ""
  });

  let state = loadState();
  let selectedCustomerId = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.customers) || parsed.customers.length === 0) {
        return defaultState();
      }
      return {
        weights: {
          r: Number(parsed.weights?.r) || 1.2,
          f: Number(parsed.weights?.f) || 1.0,
          m: Number(parsed.weights?.m) || 1.4
        },
        customers: parsed.customers,
        isCustomCsv: Boolean(parsed.isCustomCsv),
        rawCsv: typeof parsed.rawCsv === "string" ? parsed.rawCsv : "",
        activeSegment: parsed.activeSegment || "All",
        search: parsed.search || ""
      };
    } catch {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues in restricted environments
    }
  }

  function quantileScore(values, value, invert = false) {
    const sorted = [...values].sort((a, b) => a - b);
    const idx = sorted.findIndex((v) => v >= value);
    const rank = idx === -1 ? sorted.length - 1 : idx;
    const pct = sorted.length <= 1 ? 1 : rank / (sorted.length - 1);
    const normalized = invert ? 1 - pct : pct;
    return Math.min(5, Math.max(1, Math.round(normalized * 4) + 1));
  }

  function scoreAndCluster(customers, weights) {
    const rVals = customers.map((c) => c.recency);
    const fVals = customers.map((c) => c.frequency);
    const mVals = customers.map((c) => c.monetary);

    const wSum = weights.r + weights.f + weights.m || 1;
    const nr = weights.r / wSum;
    const nf = weights.f / wSum;
    const nm = weights.m / wSum;

    // Normalize continuous [0..1] vectors for 1D K-Means-style centroid assignment across weighted RFM space
    const rMin = Math.min(...rVals);
    const rMax = Math.max(...rVals);
    const fMin = Math.min(...fVals);
    const fMax = Math.max(...fVals);
    const mMin = Math.min(...mVals);
    const mMax = Math.max(...mVals);

    const scored = customers.map((c) => {
      const rScore = quantileScore(rVals, c.recency, true);
      const fScore = quantileScore(fVals, c.frequency, false);
      const mScore = quantileScore(mVals, c.monetary, false);

      const rNorm = rMax === rMin ? 0.5 : 1 - (c.recency - rMin) / (rMax - rMin);
      const fNorm = fMax === fMin ? 0.5 : (c.frequency - fMin) / (fMax - fMin);
      const mNorm = mMax === mMin ? 0.5 : (c.monetary - mMin) / (mMax - mMin);

      const weightedIndex = rNorm * nr + fNorm * nf + mNorm * nm;
      const weightedScore = Number(((rScore * nr + fScore * nf + mScore * nm) * 20).toFixed(1));

      return {
        ...c,
        rScore,
        fScore,
        mScore,
        rNorm,
        fNorm,
        mNorm,
        weightedIndex,
        weightedScore
      };
    });

    // Deterministic 4-centroid K-Means over weightedIndex & (rNorm, fNorm, mNorm)
    let centroids = [0.85, 0.62, 0.40, 0.16];
    const labels = ["Champions", "Loyal", "Potential", "At-Risk"];

    for (let iter = 0; iter < 8; iter++) {
      const groups = [[], [], [], []];
      for (const item of scored) {
        let bestIdx = 0;
        let bestDist = Infinity;
        for (let k = 0; k < 4; k++) {
          const d = Math.abs(item.weightedIndex - centroids[k]);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = k;
          }
        }
        groups[bestIdx].push(item.weightedIndex);
      }
      centroids = centroids.map((c, idx) =>
        groups[idx].length ? groups[idx].reduce((a, b) => a + b, 0) / groups[idx].length : c
      );
    }

    // Sort centroids descending so index 0 is always Champions
    const rankedCentroids = centroids
      .map((val, idx) => ({ val, idx }))
      .sort((a, b) => b.val - a.val);

    return scored.map((item) => {
      let bestRank = 0;
      let bestDist = Infinity;
      rankedCentroids.forEach((cObj, rankIdx) => {
        const d = Math.abs(item.weightedIndex - cObj.val);
        if (d < bestDist) {
          bestDist = d;
          bestRank = rankIdx;
        }
      });
      return {
        ...item,
        segment: labels[bestRank],
        centroidDist: Number(bestDist.toFixed(3))
      };
    });
  }

  function formatCurrency(val) {
    return "$" + Math.round(val).toLocaleString("en-US");
  }

  function parseCsv(text) {
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const parsed = [];
    for (let i = 0; i < lines.length; i++) {
      const parts = lines[i].split(",").map((p) => p.trim());
      if (parts.length < 6) continue;
      if (i === 0 && parts[0].toLowerCase().includes("customer")) continue;
      const recency = Number(parts[3]);
      const frequency = Number(parts[4]);
      const monetary = Number(parts[5]);
      if (!Number.isFinite(recency) || !Number.isFinite(frequency) || !Number.isFinite(monetary)) {
        continue;
      }
      parsed.push({
        id: parts[0] || `CUST-${i + 1}`,
        name: parts[1] || `Buyer ${i + 1}`,
        region: parts[2] || "National",
        recency: Math.max(0, recency),
        frequency: Math.max(1, frequency),
        monetary: Math.max(1, monetary)
      });
    }
    return parsed;
  }

  function render() {
    const recInput = document.getElementById("recencyWeight");
    const freqInput = document.getElementById("frequencyWeight");
    const monInput = document.getElementById("monetaryWeight");

    recInput.value = state.weights.r;
    freqInput.value = state.weights.f;
    monInput.value = state.weights.m;

    document.getElementById("recencyWeightVal").textContent = `${state.weights.r.toFixed(1)}x`;
    document.getElementById("frequencyWeightVal").textContent = `${state.weights.f.toFixed(1)}x`;
    document.getElementById("monetaryWeightVal").textContent = `${state.weights.m.toFixed(1)}x`;

    const wTotal = state.weights.r + state.weights.f + state.weights.m;
    const rPct = Math.round((state.weights.r / wTotal) * 100);
    const fPct = Math.round((state.weights.f / wTotal) * 100);
    const mPct = 100 - rPct - fPct;
    document.getElementById("weightSumTag").textContent = `R ${rPct}% / F ${fPct}% / M ${mPct}%`;

    const scored = scoreAndCluster(state.customers, state.weights);
    const scale = state.isCustomCsv ? 1 : DEFAULT_BUYER_SCALE;
    const totalBuyers = state.isCustomCsv ? scored.length : 4275;

    document.getElementById("datasetModeBadge").textContent = state.isCustomCsv
      ? `Custom CSV Mode: ${scored.length} Active Records`
      : "Preloaded Cohort: 4,275 Buyers (36 Sample Records Active)";

    const totalSpend = scored.reduce((sum, c) => sum + c.monetary * scale, 0);
    const champs = scored.filter((c) => c.segment === "Champions");
    const atRisk = scored.filter((c) => c.segment === "At-Risk");
    const champsBuyers = Math.round(champs.length * scale);
    const atRiskBuyers = Math.round(atRisk.length * scale);
    const atRiskSpend = atRisk.reduce((sum, c) => sum + c.monetary * scale, 0);

    document.getElementById("kpiTotalBuyers").textContent = totalBuyers.toLocaleString("en-US");
    document.getElementById("kpiSampleNote").textContent = state.isCustomCsv
      ? "Uploaded CSV records"
      : `${scored.length} weighted cohort profiles`;
    document.getElementById("kpiTotalSpend").textContent = formatCurrency(totalSpend);
    document.getElementById("kpiAvgSpend").textContent = `Avg ${formatCurrency(totalSpend / Math.max(1, totalBuyers))} / buyer`;
    document.getElementById("kpiChampionsPct").textContent = `${Math.round((champs.length / scored.length) * 100)}%`;
    document.getElementById("kpiChampionsCount").textContent = `${champsBuyers.toLocaleString("en-US")} buyers`;
    document.getElementById("kpiAtRiskSpend").textContent = formatCurrency(atRiskSpend);
    document.getElementById("kpiAtRiskCount").textContent = `${atRiskBuyers.toLocaleString("en-US")} buyers`;

    renderChart(scored);
    renderPlaybooks(scored, scale);
    renderTable(scored);
    syncFilterUI();
  }

  function renderChart(scored) {
    const svg = document.getElementById("rfmClusterSvg");
    const width = 680;
    const height = 380;
    const pad = { top: 24, right: 24, bottom: 48, left: 66 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const maxF = Math.max(25, ...scored.map((d) => d.frequency)) * 1.08;
    const maxM = Math.max(4000, ...scored.map((d) => d.monetary)) * 1.08;

    const xScale = (f) => pad.left + (f / maxF) * plotW;
    const yScale = (m) => pad.top + plotH - (m / maxM) * plotH;

    const sortedF = [...scored].map((d) => d.frequency).sort((a, b) => a - b);
    const sortedM = [...scored].map((d) => d.monetary).sort((a, b) => a - b);
    const medF = sortedF[Math.floor(sortedF.length / 2)] || 1;
    const medM = sortedM[Math.floor(sortedM.length / 2)] || 1;

    const parts = [];
    parts.push(`<rect x="${pad.left}" y="${pad.top}" width="${plotW}" height="${plotH}" fill="#FFFFFF" stroke="#E2E8F0" />`);

    // Subtle horizontal gridlines
    for (let i = 1; i <= 4; i++) {
      const mVal = Math.round((maxM / 5) * i);
      const y = yScale(mVal);
      parts.push(`<line x1="${pad.left}" y1="${y}" x2="${pad.left + plotW}" y2="${y}" stroke="#F1F5F9" stroke-width="1" />`);
      parts.push(`<text x="${pad.left - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#4A5D70">$${mVal.toLocaleString("en-US")}</text>`);
    }

    for (let i = 1; i <= 4; i++) {
      const fVal = Math.round((maxF / 5) * i);
      const x = xScale(fVal);
      parts.push(`<line x1="${x}" y1="${pad.top}" x2="${x}" y2="${pad.top + plotH}" stroke="#F1F5F9" stroke-width="1" />`);
      parts.push(`<text x="${x}" y="${pad.top + plotH + 18}" text-anchor="middle" font-size="11" fill="#4A5D70">${fVal}</text>`);
    }

    // Median quadrant crosshairs
    const mx = xScale(medF);
    const my = yScale(medM);
    parts.push(`<line x1="${mx}" y1="${pad.top}" x2="${mx}" y2="${pad.top + plotH}" stroke="#94A3B8" stroke-dasharray="4 4" stroke-width="1.2" />`);
    parts.push(`<line x1="${pad.left}" y1="${my}" x2="${pad.left + plotW}" y2="${my}" stroke="#94A3B8" stroke-dasharray="4 4" stroke-width="1.2" />`);

    // Axis titles
    parts.push(`<text x="${pad.left + plotW / 2}" y="${height - 10}" text-anchor="middle" font-size="12" font-weight="600" fill="#12263A">Order Frequency (Orders)</text>`);
    parts.push(`<text x="16" y="${pad.top + plotH / 2}" text-anchor="middle" font-size="12" font-weight="600" fill="#12263A" transform="rotate(-90 16 ${pad.top + plotH / 2})">Monetary Value ($)</text>`);

    // Cluster bubbles
    scored.forEach((d) => {
      const cx = xScale(d.frequency);
      const cy = yScale(d.monetary);
      const r = 4.5 + (d.weightedScore / 100) * 5.5;
      const color = SEGMENT_COLORS[d.segment] || "#16587B";
      const isSelected = selectedCustomerId === d.id;
      const dimmed = state.activeSegment !== "All" && state.activeSegment !== d.segment;
      parts.push(
        `<circle class="cluster-node" data-id="${escapeHtml(d.id)}" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${color}" fill-opacity="${dimmed ? "0.22" : "0.78"}" stroke="${isSelected ? "#12263A" : "#FFFFFF"}" stroke-width="${isSelected ? "2.4" : "1.4"}" style="cursor:pointer"></circle>`
      );
    });

    // Cluster Centroids (diamond markers)
    ["Champions", "Loyal", "Potential", "At-Risk"].forEach((seg) => {
      const group = scored.filter((d) => d.segment === seg);
      if (!group.length) return;
      const avgF = group.reduce((s, d) => s + d.frequency, 0) / group.length;
      const avgM = group.reduce((s, d) => s + d.monetary, 0) / group.length;
      const cx = xScale(avgF);
      const cy = yScale(avgM);
      const color = SEGMENT_COLORS[seg];
      parts.push(
        `<polygon points="${cx},${cy - 7} ${cx + 7},${cy} ${cx},${cy + 7} ${cx - 7},${cy}" fill="#FFFFFF" stroke="${color}" stroke-width="2.5" />`
      );
    });

    svg.innerHTML = parts.join("");

    svg.querySelectorAll(".cluster-node").forEach((node) => {
      node.addEventListener("mouseenter", () => inspectNode(node.getAttribute("data-id"), scored));
      node.addEventListener("click", () => {
        selectedCustomerId = node.getAttribute("data-id");
        inspectNode(selectedCustomerId, scored);
        renderChart(scored);
      });
    });
  }

  function inspectNode(id, scored) {
    const item = scored.find((d) => d.id === id);
    if (!item) return;
    document.getElementById("chartInspector").innerHTML =
      `<strong>${escapeHtml(item.id)} &middot; ${escapeHtml(item.name)}</strong> (${escapeHtml(item.region)}) &mdash; ` +
      `Recency: <strong>${item.recency}d</strong> (R=${item.rScore}), Frequency: <strong>${item.frequency}</strong> (F=${item.fScore}), ` +
      `Monetary: <strong>${formatCurrency(item.monetary)}</strong> (M=${item.mScore}) &rarr; ` +
      `Score: <strong>${item.weightedScore}</strong> &middot; Cluster: <strong>${item.segment}</strong> (centroid &Delta; ${item.centroidDist})`;
  }

  function renderPlaybooks(scored, scale) {
    const grid = document.getElementById("playbookGrid");
    const totalRev = scored.reduce((s, d) => s + d.monetary, 0) || 1;
    const segments = ["Champions", "Loyal", "Potential", "At-Risk"];

    grid.innerHTML = segments
      .map((seg) => {
        const items = scored.filter((d) => d.segment === seg);
        const buyers = Math.round(items.length * scale);
        const revPct = Math.round((items.reduce((s, d) => s + d.monetary, 0) / totalRev) * 100);
        const pb = PLAYBOOKS[seg];
        const selected = state.activeSegment === seg ? "selected" : "";
        return `
          <button type="button" class="playbook-card ${selected}" data-segment="${seg}">
            <div class="playbook-head">
              <span class="playbook-title">${seg}</span>
              <span class="playbook-count">${buyers.toLocaleString("en-US")} buyers (${revPct}% rev)</span>
            </div>
            <p class="playbook-action">${pb.action}</p>
            <div class="playbook-meta">
              <span>${pb.channel}</span>
              <strong>${pb.goal}</strong>
            </div>
          </button>
        `;
      })
      .join("");

    grid.querySelectorAll(".playbook-card").forEach((card) => {
      card.addEventListener("click", () => {
        const seg = card.getAttribute("data-segment");
        state.activeSegment = state.activeSegment === seg ? "All" : seg;
        saveState();
        render();
      });
    });
  }

  function getFilteredRecords(scored) {
    const q = state.search.trim().toLowerCase();
    return scored
      .filter((d) => (state.activeSegment === "All" ? true : d.segment === state.activeSegment))
      .filter((d) => {
        if (!q) return true;
        return (
          d.id.toLowerCase().includes(q) ||
          d.name.toLowerCase().includes(q) ||
          d.region.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.weightedScore - a.weightedScore);
  }

  function renderTable(scored) {
    const rows = getFilteredRecords(scored);
    document.getElementById("tableCountLabel").textContent = `Showing ${rows.length} of ${scored.length} records`;

    const tbody = document.getElementById("cohortTableBody");
    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;color:#4A5D70;padding:24px;">No customer records match the current filter.</td></tr>`;
      return;
    }

    tbody.innerHTML = rows
      .map(
        (d) => `
      <tr>
        <td style="font-family:ui-monospace,Consolas,monospace;font-weight:600;">${escapeHtml(d.id)}</td>
        <td>${escapeHtml(d.name)}</td>
        <td>${escapeHtml(d.region)}</td>
        <td class="num">${d.recency}</td>
        <td class="num">${d.frequency}</td>
        <td class="num">${formatCurrency(d.monetary)}</td>
        <td class="num" style="font-family:ui-monospace,Consolas,monospace;">${d.rScore}-${d.fScore}-${d.mScore}</td>
        <td class="num"><strong>${d.weightedScore.toFixed(1)}</strong></td>
        <td><span class="seg-tag seg-${d.segment}">${d.segment}</span></td>
      </tr>`
      )
      .join("");
  }

  function syncFilterUI() {
    document.getElementById("searchInput").value = state.search;
    document.querySelectorAll(".segment-pills .pill").forEach((pill) => {
      pill.classList.toggle("active", pill.getAttribute("data-segment") === state.activeSegment);
    });
    if (state.rawCsv) {
      document.getElementById("csvInput").value = state.rawCsv;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function exportCsv() {
    const scored = getFilteredRecords(scoreAndCluster(state.customers, state.weights));
    const header = ["customer_id", "name", "region", "recency_days", "frequency", "monetary", "r_score", "f_score", "m_score", "weighted_score", "segment"];
    const lines = [header.join(",")].concat(
      scored.map((d) =>
        [
          d.id,
          `"${d.name.replace(/"/g, '""')}"`,
          `"${d.region.replace(/"/g, '""')}"`,
          d.recency,
          d.frequency,
          d.monetary,
          d.rScore,
          d.fScore,
          d.mScore,
          d.weightedScore,
          d.segment
        ].join(",")
      )
    );
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "rfm_segmented_cohorts.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  // Event wiring
  ["recencyWeight", "frequencyWeight", "monetaryWeight"].forEach((id) => {
    document.getElementById(id).addEventListener("input", (e) => {
      const val = Number(e.target.value);
      if (id === "recencyWeight") state.weights.r = val;
      if (id === "frequencyWeight") state.weights.f = val;
      if (id === "monetaryWeight") state.weights.m = val;
      saveState();
      render();
    });
  });

  document.getElementById("searchInput").addEventListener("input", (e) => {
    state.search = e.target.value;
    saveState();
    render();
  });

  document.querySelectorAll(".segment-pills .pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.activeSegment = pill.getAttribute("data-segment");
      saveState();
      render();
    });
  });

  document.getElementById("loadTemplateCsvBtn").addEventListener("click", () => {
    document.getElementById("csvInput").value = TEMPLATE_CSV;
    document.getElementById("csvStatusMsg").textContent = "Template loaded. Click Apply Custom CSV.";
  });

  document.getElementById("applyCsvBtn").addEventListener("click", () => {
    const raw = document.getElementById("csvInput").value;
    const parsed = parseCsv(raw);
    if (!parsed.length) {
      document.getElementById("csvStatusMsg").textContent = "Invalid CSV rows. Need 6 comma-separated columns.";
      return;
    }
    state.customers = parsed;
    state.isCustomCsv = true;
    state.rawCsv = raw;
    state.activeSegment = "All";
    selectedCustomerId = null;
    saveState();
    document.getElementById("csvStatusMsg").textContent = `Applied ${parsed.length} custom rows.`;
    render();
  });

  document.getElementById("resetDemoBtn").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    state = defaultState();
    selectedCustomerId = null;
    document.getElementById("csvInput").value = "";
    document.getElementById("csvStatusMsg").textContent = "Demo reset to 4,275-buyer baseline.";
    render();
  });

  document.getElementById("exportCsvBtn").addEventListener("click", exportCsv);

  render();
})();
