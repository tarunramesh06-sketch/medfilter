const universities = [
  {
    name: "University of Oxford",
    region: "england",
    regionLabel: "England",
    type: ["traditional"],
    test: ["bmat"],
    desc: "One of the most competitive medical courses in the world. Pre-clinical and clinical years are split (3+3). Strong research focus with a compulsory intercalated year.",
    intake: 150,
    ratio: "~10:1",
    avgUcat: "N/A",
    widening: false,
    tags: ["BMAT", "Traditional", "Intercalated"],
  },
  {
    name: "University of Cambridge",
    region: "england",
    regionLabel: "England",
    type: ["traditional"],
    test: ["bmat"],
    desc: "Pre-clinical / clinical split (3+3). Extremely research-heavy. Interviews via individual colleges. All students intercalate.",
    intake: 260,
    ratio: "~6:1",
    avgUcat: "N/A",
    widening: false,
    tags: ["BMAT", "Traditional", "Intercalated"],
  },
  {
    name: "Imperial College London",
    region: "london",
    regionLabel: "London",
    type: ["traditional"],
    test: ["bmat"],
    desc: "Science-intensive course based in London. Spiral curriculum with early clinical exposure. Research opportunities at one of the world's top science institutions.",
    intake: 280,
    ratio: "~7:1",
    avgUcat: "N/A",
    widening: false,
    tags: ["BMAT", "Traditional"],
  },
  {
    name: "UCL (University College London)",
    region: "london",
    regionLabel: "London",
    type: ["integrated"],
    test: ["ucat"],
    desc: "Integrated PBL-influenced curriculum. One of the few London schools using UCAT. Strong emphasis on research and critical thinking.",
    intake: 330,
    ratio: "~8:1",
    avgUcat: "2700+",
    widening: true,
    tags: ["UCAT", "Integrated", "Widening Access"],
  },
  {
    name: "King's College London (GKT)",
    region: "london",
    regionLabel: "London",
    type: ["integrated"],
    test: ["ucat"],
    desc: "Large intake across three campuses (Guy's, King's Denmark Hill, Golden Jubilee). Integrated curriculum with early patient contact.",
    intake: 480,
    ratio: "~6:1",
    avgUcat: "2680+",
    widening: true,
    tags: ["UCAT", "Integrated", "Widening Access"],
  },
  {
    name: "St George's, University of London",
    region: "london",
    regionLabel: "London",
    type: ["integrated"],
    test: ["ucat"],
    desc: "The UK's only dedicated health sciences university. Problem-based learning in small groups. Highly diverse student body, strong widening access programme.",
    intake: 250,
    ratio: "~5:1",
    avgUcat: "2620+",
    widening: true,
    tags: ["UCAT", "Integrated", "Widening Access"],
  },
  {
    name: "Queen Mary, University of London (BARTS)",
    region: "london",
    regionLabel: "London",
    type: ["integrated"],
    test: ["ucat"],
    desc: "Based in East London with a diverse patient population. Integrated curriculum with early clinical contact. Strong contextual admissions programme.",
    intake: 300,
    ratio: "~7:1",
    avgUcat: "2650+",
    widening: true,
    tags: ["UCAT", "Integrated", "Widening Access"],
  },
  {
    name: "University of Bristol",
    region: "england",
    regionLabel: "England",
    type: ["integrated"],
    test: ["ucat"],
    desc: "Well-regarded integrated course with early clinical placements across the South West. Active student community and strong graduate outcomes.",
    intake: 220,
    ratio: "~6:1",
    avgUcat: "2720+",
    widening: true,
    tags: ["UCAT", "Integrated"],
  },
  {
    name: "University of Birmingham",
    region: "england",
    regionLabel: "England",
    type: ["integrated"],
    test: ["ucat"],
    desc: "Large integrated MBChB with early patient contact from year 1. Also offers a 4-year graduate entry programme (MBChB).",
    intake: 350,
    ratio: "~5:1",
    avgUcat: "2660+",
    widening: true,
    tags: ["UCAT", "Integrated", "Graduate Entry"],
  },
  {
    name: "University of Manchester",
    region: "england",
    regionLabel: "England",
    type: ["integrated"],
    test: ["ucat"],
    desc: "One of the largest medical schools in the UK. Integrated curriculum with early community placements. Strong widening participation ethos.",
    intake: 380,
    ratio: "~5:1",
    avgUcat: "2640+",
    widening: true,
    tags: ["UCAT", "Integrated", "Widening Access"],
  },
  {
    name: "University of Leeds",
    region: "england",
    regionLabel: "England",
    type: ["integrated"],
    test: ["ucat"],
    desc: "Integrated curriculum with problem-based elements. Placements across Yorkshire. Known for strong student support.",
    intake: 250,
    ratio: "~6:1",
    avgUcat: "2700+",
    widening: true,
    tags: ["UCAT", "Integrated"],
  },
  {
    name: "University of Sheffield",
    region: "england",
    regionLabel: "England",
    type: ["integrated"],
    test: ["ucat"],
    desc: "Integrated MBChB with spiral curriculum. Early patient contact; placements in South Yorkshire and beyond. High student satisfaction.",
    intake: 240,
    ratio: "~5:1",
    avgUcat: "2680+",
    widening: true,
    tags: ["UCAT", "Integrated"],
  },
  {
    name: "Newcastle University",
    region: "england",
    regionLabel: "England",
    type: ["pbl"],
    test: ["ucat"],
    desc: "Problem-based learning at its core. One of the pioneers of PBL in UK medicine. Placements across the North East.",
    intake: 240,
    ratio: "~6:1",
    avgUcat: "2700+",
    widening: true,
    tags: ["UCAT", "PBL"],
  },
  {
    name: "University of Liverpool",
    region: "england",
    regionLabel: "England",
    type: ["pbl"],
    test: ["ucat"],
    desc: "PBL-based curriculum. Strong clinical placements in Merseyside. Joint programme with University of Chester available.",
    intake: 290,
    ratio: "~5:1",
    avgUcat: "2640+",
    widening: true,
    tags: ["UCAT", "PBL", "Widening Access"],
  },
  {
    name: "University of Leicester",
    region: "england",
    regionLabel: "England",
    type: ["integrated"],
    test: ["ucat"],
    desc: "Integrated curriculum with early patient contact. Diverse city and patient population. Also offers a graduate entry programme.",
    intake: 220,
    ratio: "~5:1",
    avgUcat: "2660+",
    widening: true,
    tags: ["UCAT", "Integrated", "Graduate Entry"],
  },
  {
    name: "University of Nottingham",
    region: "england",
    regionLabel: "England",
    type: ["traditional"],
    test: ["ucat"],
    desc: "Traditional-style curriculum, known for strong basic science teaching. Graduate entry programme (4 years) is among the most popular in the UK.",
    intake: 290,
    ratio: "~6:1",
    avgUcat: "2720+",
    widening: true,
    tags: ["UCAT", "Traditional", "Graduate Entry"],
  },
  {
    name: "University of Exeter",
    region: "england",
    regionLabel: "England",
    type: ["integrated"],
    test: ["ucat"],
    desc: "Newer medical school with a modern, integrated curriculum. Significant emphasis on widening access. Placements across Devon and Cornwall.",
    intake: 175,
    ratio: "~5:1",
    avgUcat: "2600+",
    widening: true,
    tags: ["UCAT", "Integrated", "Widening Access"],
  },
  {
    name: "University of Plymouth (Peninsula)",
    region: "england",
    regionLabel: "England",
    type: ["pbl"],
    test: ["ucat"],
    desc: "PBL-based curriculum shared with the University of Exeter historically. Strong rural and community medicine focus.",
    intake: 165,
    ratio: "~5:1",
    avgUcat: "2580+",
    widening: true,
    tags: ["UCAT", "PBL", "Widening Access"],
  },
  {
    name: "Hull York Medical School",
    region: "england",
    regionLabel: "England",
    type: ["pbl"],
    test: ["ucat"],
    desc: "Joint school between University of Hull and University of York. PBL curriculum. Unique split-campus model and strong community focus.",
    intake: 145,
    ratio: "~5:1",
    avgUcat: "2620+",
    widening: true,
    tags: ["UCAT", "PBL", "Widening Access"],
  },
  {
    name: "Norwich Medical School (UEA)",
    region: "england",
    regionLabel: "England",
    type: ["pbl"],
    test: ["ucat"],
    desc: "PBL-based course. Strong widening access ethos. Placements in Norfolk and Suffolk — good exposure to rural medicine.",
    intake: 145,
    ratio: "~5:1",
    avgUcat: "2600+",
    widening: true,
    tags: ["UCAT", "PBL", "Widening Access"],
  },
  {
    name: "Brighton and Sussex Medical School (BSMS)",
    region: "england",
    regionLabel: "England",
    type: ["integrated"],
    test: ["ucat"],
    desc: "Joint school between University of Brighton and University of Sussex. Integrated curriculum with early clinical contact.",
    intake: 145,
    ratio: "~6:1",
    avgUcat: "2650+",
    widening: false,
    tags: ["UCAT", "Integrated"],
  },
  {
    name: "Keele University",
    region: "england",
    regionLabel: "England",
    type: ["integrated"],
    test: ["ucat"],
    desc: "Integrated MBChB with a strong humanistic medicine focus. Smaller cohort means a close-knit community feel.",
    intake: 160,
    ratio: "~5:1",
    avgUcat: "2620+",
    widening: true,
    tags: ["UCAT", "Integrated", "Widening Access"],
  },
  {
    name: "Aston Medical School",
    region: "england",
    regionLabel: "England",
    type: ["integrated"],
    test: ["ucat"],
    desc: "Newer medical school in Birmingham's city centre. Strong widening access mission. Integrated curriculum with emphasis on social determinants of health.",
    intake: 100,
    ratio: "~5:1",
    avgUcat: "2580+",
    widening: true,
    tags: ["UCAT", "Integrated", "Widening Access"],
  },
  {
    name: "Warwick Medical School",
    region: "england",
    regionLabel: "England",
    type: ["graduate"],
    test: ["ucat"],
    desc: "Graduate entry only (4-year MBChB). Requires a prior degree (2:1 minimum). UCAT used for shortlisting. Fast-paced and intensive.",
    intake: 170,
    ratio: "~8:1",
    avgUcat: "2750+",
    widening: false,
    tags: ["UCAT", "Graduate Entry"],
  },
  {
    name: "University of Edinburgh",
    region: "scotland",
    regionLabel: "Scotland",
    type: ["integrated"],
    test: ["ucat"],
    desc: "6-year MBChB (or 5 for Scottish students). Strong academic reputation with excellent research links. Vibrant city with a large medical student community.",
    intake: 260,
    ratio: "~7:1",
    avgUcat: "2720+",
    widening: false,
    tags: ["UCAT", "Integrated"],
  },
  {
    name: "University of Glasgow",
    region: "scotland",
    regionLabel: "Scotland",
    type: ["integrated"],
    test: ["ucat"],
    desc: "Integrated MBChB with early patient contact. Large and diverse clinical placements across Greater Glasgow and Clyde.",
    intake: 260,
    ratio: "~6:1",
    avgUcat: "2680+",
    widening: true,
    tags: ["UCAT", "Integrated", "Widening Access"],
  },
  {
    name: "University of Dundee",
    region: "scotland",
    regionLabel: "Scotland",
    type: ["integrated"],
    test: ["ucat"],
    desc: "Integrated curriculum with a reputation for innovative medical education. Smaller city but high quality teaching hospitals.",
    intake: 190,
    ratio: "~5:1",
    avgUcat: "2640+",
    widening: true,
    tags: ["UCAT", "Integrated"],
  },
  {
    name: "University of Aberdeen",
    region: "scotland",
    regionLabel: "Scotland",
    type: ["integrated"],
    test: ["ucat"],
    desc: "5-year integrated MBChB. Strong rural medicine placements. Smaller cohort, close community. Accepts Highland & Islands students preferentially.",
    intake: 170,
    ratio: "~5:1",
    avgUcat: "2620+",
    widening: true,
    tags: ["UCAT", "Integrated", "Widening Access"],
  },
  {
    name: "University of St Andrews",
    region: "scotland",
    regionLabel: "Scotland",
    type: ["traditional"],
    test: ["ucat"],
    desc: "3-year pre-clinical BSc (Hons) followed by clinical training at a partner school. Unique model — students apply separately for clinical years.",
    intake: 175,
    ratio: "~6:1",
    avgUcat: "2700+",
    widening: false,
    tags: ["UCAT", "Traditional"],
  },
  {
    name: "Cardiff University",
    region: "wales",
    regionLabel: "Wales",
    type: ["integrated"],
    test: ["ucat"],
    desc: "The only medical school in Wales. Integrated MBChB with placements across Welsh NHS. Graduate Medicine programme also available.",
    intake: 290,
    ratio: "~6:1",
    avgUcat: "2660+",
    widening: true,
    tags: ["UCAT", "Integrated", "Graduate Entry", "Widening Access"],
  },
  {
    name: "Swansea University",
    region: "wales",
    regionLabel: "Wales",
    type: ["graduate"],
    test: ["ucat"],
    desc: "Graduate entry only (4-year MBBCh). Requires a prior degree. Small cohort with close staff-student relationships. Placements in South and West Wales.",
    intake: 70,
    ratio: "~6:1",
    avgUcat: "2640+",
    widening: true,
    tags: ["UCAT", "Graduate Entry", "Widening Access"],
  },
  {
    name: "Queen's University Belfast",
    region: "ni",
    regionLabel: "N. Ireland",
    type: ["integrated"],
    test: ["ucat"],
    desc: "The only medical school in Northern Ireland. Integrated MBBCh BAO. Strong community placements. Priority given to NI-domiciled applicants.",
    intake: 240,
    ratio: "~5:1",
    avgUcat: "2660+",
    widening: true,
    tags: ["UCAT", "Integrated", "Widening Access"],
  },
];

function tagClass(tag) {
  const map = {
    "UCAT": "tag-ucat",
    "BMAT": "tag-bmat",
    "PBL": "tag-pbl",
    "Traditional": "tag-trad",
    "Integrated": "tag-integ",
    "Graduate Entry": "tag-grad",
    "Widening Access": "tag-wa",
    "Intercalated": "tag-integ",
  };
  return map[tag] || "";
}

function renderCards(list) {
  const grid = document.getElementById("uniGrid");
  const count = document.getElementById("resultsCount");
  count.textContent = `${list.length} school${list.length !== 1 ? "s" : ""} found`;

  if (list.length === 0) {
    grid.innerHTML = `<div class="no-results">No schools match your filters. Try adjusting the search.</div>`;
    return;
  }

  grid.innerHTML = list.map(u => `
    <div class="uni-card">
      <div class="uni-card-header">
        <div class="uni-name">${u.name}</div>
        <div class="uni-region">${u.regionLabel}</div>
      </div>
      <div class="uni-desc">${u.desc}</div>
      <div class="uni-meta">
        ${u.tags.map(t => `<span class="tag ${tagClass(t)}">${t}</span>`).join("")}
      </div>
      <div class="uni-stats">
        <div class="uni-stat">
          <span class="uni-stat-val">${u.intake}</span>
          <span class="uni-stat-key">Intake/yr</span>
        </div>
        <div class="uni-stat">
          <span class="uni-stat-val">${u.ratio}</span>
          <span class="uni-stat-key">Apps:place</span>
        </div>
        <div class="uni-stat">
          <span class="uni-stat-val">${u.avgUcat}</span>
          <span class="uni-stat-key">Avg UCAT</span>
        </div>
      </div>
    </div>
  `).join("");
}

function applyFilters() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const region = document.getElementById("filterRegion").value;
  const type   = document.getElementById("filterType").value;
  const test   = document.getElementById("filterTest").value;

  const filtered = universities.filter(u => {
    if (search && !u.name.toLowerCase().includes(search) && !u.desc.toLowerCase().includes(search)) return false;
    if (region && u.region !== region) return false;
    if (type) {
      const typeMap = { traditional: "traditional", pbl: "pbl", integrated: "integrated", graduate: "graduate" };
      if (!u.type.includes(typeMap[type])) return false;
    }
    if (test && !u.test.includes(test)) return false;
    return true;
  });

  renderCards(filtered);
}

document.getElementById("searchInput").addEventListener("input", applyFilters);
document.getElementById("filterRegion").addEventListener("change", applyFilters);
document.getElementById("filterType").addEventListener("change", applyFilters);
document.getElementById("filterTest").addEventListener("change", applyFilters);

// Initial render
renderCards(universities);
