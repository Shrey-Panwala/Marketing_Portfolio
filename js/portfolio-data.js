/* ==========================================================================
   PORTFOLIO DATA STORE — CLEAN, CLUTTER-FREE (ZERO SAMPLE TEMPLATES)
   Contains only verified user work: "Beyond the Herbal Label: Nat Habit vs. Just Herbs"
   Add new works by editing this file. The public site does not allow visitor edits.
   ========================================================================== */

window.PortfolioData = {
  defaultProfile: {
    ownerName: "Shrey Panwala",
    degreeBadge: "First-year student at the Institute of Management, Nirma University (IMNU)",
    heroSubtitle:
      "Bridging software engineering, machine learning (ML), natural language processing (NLP), and digital analytics with consumer psychology and evidence-led brand strategy.",
    bio:
      "I study an integrated Bachelor of Technology (B.Tech) in Computer Science and Engineering (CSE) with a Master of Business Administration (MBA) at Nirma University.",
    email: "",
    linkedin: "",
    github: "https://github.com/Shrey-Panwala"
  },

  aboutMe: {
    kicker: "ABOUT ME · CODE × CONSUMER STRATEGY",
    headline: "Engineer by Training. Marketer by Choice.",
    roleBadges: [
      "Institute of Management, Nirma University (IMNU)",
      "Integrated B.Tech (CSE) + MBA"
    ],
    tabs: [
      {
        id: "overview",
        label: "01 · Approach",
        title: "Where Computer Science Meets Brand Strategy",
        lead:
          "I study an integrated Bachelor of Technology (B.Tech) in Computer Science and Engineering (CSE) with a Master of Business Administration (MBA) at Nirma University. I am in my first year at IMNU, with a Marketing major and a minor in Digital Transformation & Analytics. I look at brands from both sides of the digital economy: how products are built with code and artificial intelligence (AI), and why people trust, choose, and stay with them.",
        highlights: [
          {
            label: "What I bring",
            value: "I translate technical data, ML models, and product mechanics into clear consumer positioning."
          },
          {
            label: "How I work",
            value: "Primary evidence — live pages, pack labels, and regulation — not slogan-level brand stories."
          },
          {
            label: "Published research",
            value: "Co-author of FedQ-Fraud, a federated-learning paper on financial fraud detection."
          }
        ]
      },
      {
        id: "engineering",
        label: "02 · Technical Work",
        title: "Machine Learning, Deep Learning, and Software",
        lead:
          "My CSE coursework built hands-on depth across machine learning (ML), deep learning, natural language processing (NLP), and full-lifecycle software development — the same rigor I now bring to brand evidence.",
        skills: [
          "Machine Learning",
          "Deep Learning",
          "Natural Language Processing",
          "Software Development",
          "Federated Learning & Analytics"
        ],
        projects: [
          {
            name: "smart-traffic-intelligence",
            tag: "GitHub Repository",
            desc: "Applied machine learning and intelligent automated systems engineering for traffic analysis."
          },
          {
            name: "Digital_Farming",
            tag: "GitHub Repository",
            desc: "Data-driven soil health analysis and fertilizer optimization system."
          },
          {
            name: "FedQ-Fraud (MobiHoc Publication)",
            tag: "Research Co-Author",
            desc: "Co-authored 'FedQ-Fraud: A Quantum-Enforced Federated Learning Framework for Financial Fraud Detection'."
          }
        ]
      },
      {
        id: "marketing",
        label: "03 · Marketing Work",
        title: "How Engineering Rigor Elevates Brand Audits",
        lead:
          "Modern marketing is evidence triangulation, stock-keeping unit (SKU) analytics, regulatory literacy, and digital funnel execution. Every study here pairs creative brand thinking with analytical proof.",
        pillars: [
          {
            title: "Evidence-First Brand Audits",
            desc: "Cross-checking official direct-to-consumer (D2C) product pages against physical labels, International Nomenclature of Cosmetic Ingredients (INCI) databases, and Central Consumer Protection Authority (CCPA) / Central Drugs Standard Control Organisation (CDSCO) rules."
          },
          {
            title: "Digital Transformation Lens",
            desc: "Evaluating quick-commerce SKU footprints, marketplace discovery and user experience (UX), quizzes, and omnichannel scaling."
          },
          {
            title: "Creative Brand Storytelling",
            desc: "Deconstructing category color codes, Farm-to-Face positioning, and ingredient-led differentiation."
          }
        ]
      }
    ],
    capabilityMeters: [
      { label: "Brand Strategy & Positioning", pct: 92 },
      { label: "Digital Transformation & Analytics", pct: 94 },
      { label: "ML · Deep Learning · NLP", pct: 90 },
      { label: "Software & Web Engineering", pct: 88 }
    ]
  },

  works: [
    {
      id: "work-soulflower-evolution",
      isSample: false,
      featured: true,
      opensSoulflowerTab: true,
      category: "Brand Analysis",
      brands: "Soulflower",
      title: "Soulflower: From Aromatherapy to Modern Beauty Science",
      concept: "Brand Evolution, Product Innovation & Formulation Transparency",
      spotlightScope: "45 Hair Oils · 6 Quick-Commerce Channels · 3 Label Audits",
      impactScore: 96,
      date: "2026-12-11",
      summary:
        "A brand-evolution study tracing how Soulflower (founded 2001 by Natasha Tuli and Amit Sarda) expanded from essential oils and handmade soaps into clinically studied haircare, K-beauty-inspired actives such as polydeoxyribonucleotide (PDRN) and exosomes, tiered pricing, quick commerce, and Amazon Global Selling.",
      alternativeMove:
        "Resolve the claim-clarity gap between 'India's first preservative-free brand' messaging and photographed labels showing Euxyl K712 (0.8%) and phenoxyethanol, while balancing frequent 30–40% promotional discounting against mid-premium equity.",
      analyticsLens:
        "Audited 45 hair-oil stock-keeping units (SKUs), 40 aromatherapy SKUs, six-platform quick-commerce listings (133 on Zepto, 120 Instamart, 105 BigBasket, 83 Blinkit), a Cureus 120-day open-label study, and tiered maximum retail price (MRP) versus offer pricing.",
      futureImpact:
        "By anchoring modern cosmetic actives (Redensyl, PDRN, exosomes, 20% urea) onto authentic botanical and Farm-to-Face heritage, Soulflower is evolving from a niche oil specialist into a multi-occasion beauty and home-wellness ecosystem.",
      tags: ["Formulation Transparency", "Brand Evolution", "Clean Science", "Product Innovation", "Amazon Global Selling"]
    },
    {
      id: "work-beyond-herbal-label",
      isSample: false,
      featured: false,
      opensComparisonTab: true,
      category: "Brand Comparison",
      brands: "Nat Habit vs. Just Herbs",
      title: "Beyond the Herbal Label: Ingredient Transparency & Manufacturing Communication at Nat Habit and Just Herbs",
      concept: "Ingredient Disclosure, Claim Consistency & Greenwashing Scrutiny",
      impactScore: 95,
      date: "2026-12-09",
      summary:
        "A primary evidence audit comparing Nat Habit's Brightening Ubtan Tikta Face Wash (100g) and Just Herbs' Vitamin C Brightening Face Wash (100ml) across online ingredient disclosure, manufacturing visibility, and claim consistency under India's Cosmetics Rules 2020 and the Central Consumer Protection Authority (CCPA) 2024 Greenwashing Guidelines.",
      alternativeMove:
        "Just Herbs should publish complete, searchable ingredient lists on its official product pages and clarify batch discrepancies (sodium laureth sulfate (SLES) on the label versus a sulphate-free claim). Nat Habit should substantiate absolute '100% natural' and 'harm-free' binaries and disclose preservative blend specifics.",
      analyticsLens:
        "Triangulated live product pages (9 December 2026), Amazon verified-purchase back-label evidence, and independent International Nomenclature of Cosmetic Ingredients (INCI) databases (INKEEdecoder and CureSkin) alongside financial year 2025 scale (Nat Habit ₹106 crore vs. Just Herbs about ₹98 crore).",
      futureImpact:
        "As CCPA 2024 Greenwashing enforcement tightens and Indian consumers grow ingredient-literate, competitive advantage shifts from hero botanical storytelling to verifiable, SKU-level formulation transparency.",
      tags: ["Nat Habit", "Just Herbs", "Transparency Audit", "CCPA 2024", "Cosmetics Rules 2020"]
    },
    {
      id: "work-beyond-the-fizz",
      isSample: false,
      featured: false,
      opensFizzTab: true,
      category: "Product & Future Impact",
      brands: "Coca-Cola India (Gold Spot · Zero Zero · Fanta)",
      title: "Beyond the Fizz: Coca-Cola's Gold Spot Revival & Zero Zero Launch in India",
      concept: "Nostalgia Marketing, Consumption Occasions & Portfolio Cannibalisation",
      impactScore: 97,
      date: "2026-12-12",
      summary:
        "Evaluates Coca-Cola India's dual November–December 2026 launch playbook: reviving Parle's iconic Gold Spot after 26 years in a 330ml low-sugar can (about 2g versus Fanta's 13.7g per 100ml) alongside caffeine-free, sugar-free Coca-Cola Zero Zero (₹100 maximum retail price / ₹85 introductory) via quick commerce and mystery digital out-of-home (DOOH) advertising.",
      alternativeMove:
        "Monitor Fanta-to-Gold Spot switching rigorously instead of assuming zero cannibalisation; prove repeat purchase velocity at ₹60 (Gold Spot) and ₹100 (Zero Zero) beyond initial urban quick-commerce trial buzz.",
      analyticsLens:
        "Tracks sugar-reduction gap (~85% lower than Fanta), Fanta's >50% orange Carbonated Soft Drink (CSD) share (May 2025), quick-commerce-first launch telemetry (Zepto, Blinkit, Instamart, Flipkart Minutes, Amazon Now), and repeat-rate vs. curiosity trial metrics.",
      futureImpact:
        "Gold Spot and Fanta will likely coexist with partial cannibalisation among sugar-conscious adults, while Zero Zero tests whether Indian consumers pay a premium for evening caffeine-free cola occasions.",
      tags: ["Coca-Cola India", "Gold Spot", "Zero Zero", "Cannibalisation", "Quick Commerce"]
    }
  ],

  comparisons: [
    {
      id: "nathabit-justherbs",
      label: "Nat Habit vs. Just Herbs",
      dimensions: [
        "Online Disclosure",
        "Source Clarity",
        "Process Visibility",
        "Claim Consistency",
        "Brand Momentum"
      ],
      brandA: {
        name: "Nat Habit",
        archetype: "Full-List Product Disclosure · Ayurvedic Kitchen → Breathe Life",
        scores: [92, 86, 90, 74, 91],
        strengths: [
          "Publishes Full Ingredient List on product page across botanicals, extracts, functional surfactants, Geogard & aqua",
          "Explains functional ingredient origins (Capryl glucoside from corn, CAPB from coconut, Decyl glucoside from olive)",
          "Qualification needed: '100% natural' & 'harm-free' absolute claims require CCPA 2024 substantiation"
        ]
      },
      brandB: {
        name: "Just Herbs",
        archetype: "Hero Storytelling · Behind-the-Scenes Process · Marico Subsidiary",
        scores: [52, 58, 86, 48, 76],
        strengths: [
          "Strong visual behind-the-scenes video covering herbs, formulation, testing visuals & packaging",
          "Physical pack carries statutory declaration, and Plant Salicylic SKU explicitly states SLS/SLES-free",
          "Key gap: official product page highlights only 3 hero herbs, plus unresolved SLES back-label vs. sulphate-free claim discrepancy"
        ]
      },
      verdict:
        "Provisional Winner for accessible online ingredient transparency: Nat Habit (on examined SKUs). However, neither brand establishes full batch-level traceability, and Nat Habit's absolute '100% natural' binaries warrant the same regulatory scrutiny applied to Just Herbs."
    }
  ],

  /* Dynamic optional sections remain empty until user publishes entries */
  decisions: [],
  analogies: [],
  productReviews: [],

  comparisonStudy: {
    kicker: "PRIMARY CASE STUDY · INDIA NATURAL BEAUTY MARKET",
    title: "Beyond the Herbal Label",
    subtitle:
      "A Comparative Study of Ingredient Transparency and Manufacturing Communication at Nat Habit and Just Herbs",
    leadContext:
      "The beauty industry increasingly uses botanical ingredients and Ayurveda-inspired positioning. But how much do consumers actually know about what goes into the products they buy?",
    researchQuestion:
      "Do Nat Habit and Just Herbs communicate their actual product formulations and manufacturing processes as transparently as they communicate their natural and Ayurvedic identity?",
    threePillars: [
      {
        num: "01",
        title: "Ingredient Transparency",
        desc: "What does the brand actually put in its products, and how easily can consumers find out online?"
      },
      {
        num: "02",
        title: "Manufacturing Visibility",
        desc: "How much of the production process does the brand allow consumers to see—and where does visibility stop short of traceability?"
      },
      {
        num: "03",
        title: "Marketing Integrity",
        desc: "Do the brand's claims, product-page information, and actual packaging labels tell a consistent story?"
      }
    ],

    /* PILLAR 1: INGREDIENT TRANSPARENCY */
    ingredientAudit: {
      kicker: "EVALUATION AREA 01 / INGREDIENT TRANSPARENCY",
      title: "Complete Formula Disclosure vs. Hero Ingredient Storytelling",
      natHabitSku: {
        brand: "Nat Habit",
        product: "Brightening Ubtan Tikta Face Wash (100 g)",
        verdictTag: "STRONG ONLINE DISCLOSURE",
        intro:
          "Nat Habit does not stop at promoting turmeric, besan, and sandalwood. Its official product page publishes a complete 'Full Ingredient List' across five functional categories—directly by the brand, not reconstructed from third-party databases.",
        groups: [
          {
            group: "Traditional botanical & Ayurvedic materials",
            items: "Wild kasturi, rakht chandan, besan, moong, rose petals, multani, mustard"
          },
          {
            group: "Plant-based & nourishing ingredients",
            items: "Aloe vera pulp and juice, honey, sesame, rosemary"
          },
          {
            group: "Botanical extracts & aromatic ingredients",
            items: "Lemon, geranium, lavender, cedarwood, orange, amyris, juniper, ylang ylang, clove, bergamot, sandalwood, galbanum, neroli, vetiver"
          },
          {
            group: "Functional formulation ingredients",
            items: "Citric acid, xanthan gum, Geogard (ECOCERT), capryl glucoside, CAPB, decyl glucoside"
          },
          {
            group: "Solvent",
            items: "Aqua"
          }
        ],
        highlights: [
          "<strong>Disclosure beyond hero ingredients:</strong> Consumers can inspect the full formulation rather than assuming the wash contains only 3–4 highlighted Ayurvedic herbs.",
          "<strong>Source explanations for functional ingredients:</strong> Explicitly identifies <em>Capryl glucoside</em> (corn), <em>CAPB</em> (coconut), and <em>Decyl glucoside</em> (olive)—demystifying cosmetic chemistry for everyday buyers.",
          "<strong>Does not conceal functional mechanics:</strong> Surfactants, a preservative system, and viscosity/pH modifiers are openly visible alongside Ayurvedic materials."
        ],
        qualificationTitle: "Necessary Qualification: Transparency ≠ 'Chemically Pure'",
        qualificationText:
          "CAPB, Decyl glucoside, and Capryl glucoside are surfactants; Xanthan gum controls viscosity; Citric acid adjusts pH; and 'Geogard' is a preservative trade name that does not reveal individual blend components or exact percentages. Transparency proves openness—not that the product is 100% raw, harmless, or superior."
      },
      justHerbsSku: {
        brand: "Just Herbs",
        product: "Vitamin C, Amla & Liquorice Root Brightening Face Wash (100 ml)",
        verdictTag: "STORYTELLING WITHOUT FULL WEB DISCLOSURE",
        intro:
          "Two live versions of Just Herbs' official product page (checked Dec 9, 2026) separate two concepts often confused in beauty marketing: Ingredient Storytelling vs. Ingredient Disclosure.",
        storytellingVsDisclosure: [
          {
            label: "Ingredient Storytelling (Strong)",
            detail:
              "Promotes Amla, Liquorice Root, and Neem alongside clear botanical benefit narratives for consumer appeal."
          },
          {
            label: "Ingredient Disclosure (Gap)",
            detail:
              "The main searchable Ingredients section stops at those 3 botanicals—omitting the cleansing surfactants, preservatives, and stabilizers required to make a face wash."
          }
        ],
        fairNuance:
          "Balanced Assessment: Just Herbs does NOT completely hide its ingredients—physical bottles include an ingredient declaration on the back label. The accurate, defensible critique is poor online discoverability: shoppers should not have to hunt for rear-label photos or third-party INCI sites before purchasing."
      }
    },

    /* PILLAR 2 & 3: MARKETING INTEGRITY, DISCREPANCY EVIDENCE & SCRUTINY */
    integrityAudit: {
      kicker: "EVALUATION AREA 02 & 03 / MARKETING INTEGRITY & REGULATORY SCRUTINY",
      title: "The Formulation Discrepancy, Scientific Context & Balanced Critique",
      evidenceCards: [
        {
          id: "ev-facewash",
          tag: "CRITICAL FINDING · BRIGHTENING FACE WASH (100 ML)",
          frontTitle: "Website Claims 'Free From Sulphates' — Back Label Photo Shows SLES",
          frontSummary:
            "Two official page versions (Dec 9, 2026) state 'FREE FROM SULPHATES, PARABENS & SILICONES', yet an Amazon verified-purchase bottle photo (Oct 11, 2026) lists Sodium Laureth Sulphate.",
          backTitle: "Evidence Triangulation & Responsible Framing",
          evidenceRows: [
            { source: "Official Page (Dec 9, 2026)", finding: "Claims 'FREE FROM SULPHATES, PARABENS & SILICONES'" },
            { source: "Consumer Back-Label Photo (Oct 11, 2026)", finding: "Lists Aqua, Sodium Laureth Sulphate, Cocamidopropyl Betaine, Glycerin..." },
            { source: "INKEEdecoder (Dec 13, 2025) & CureSkin", finding: "Both record non-SLES surfactants (Sodium Methyl Cocoyl Taurate, CAPB, Caprylyl Glucoside)" }
          ],
          backTakeaway:
            "Verdict: Unresolved formulation-version & claim discrepancy—NOT proven deliberate deception. Needs batch number/mfg-date verification and written brand clarification on what changed and when.",
          xrayNote:
            "FLASHLIGHT AUDIT: If a formula changes, consumers deserve to know what changed, why, and from which manufacturing date the old sulphate-free claim no longer applies."
        },
        {
          id: "ev-shampoo",
          tag: "SKU-BY-SKU AUDIT · ROSEMARY & AMLA SHAMPOO (200 ML)",
          frontTitle: "Herbal Positioning Alongside SLES — Plus the SLS vs. SLES Distinction",
          frontSummary:
            "Submitted back-label photo and Amazon review (June 3, 2026) show Sodium Laureth Sulphate (SLES) inside a rosemary-and-amla-led herbal shampoo.",
          backTitle: "Why SKU-Level Precision Matters",
          evidenceRows: [
            { source: "Terminology Accuracy", finding: "Labels show SLES (Sodium Laureth Sulphate), whereas reviewers imprecisely write 'SLS' (Sodium Lauryl Sulphate)." },
            { source: "Contrast SKU (Plant Salicylic Wash)", finding: "Carries an explicit 'SLS/SLES-free' claim—proving one SKU cannot be generalized across the whole brand." },
            { source: "CIR Expert Panel (2010) Science", finding: "SLES has raw irritation potential, yet is not regularly irritating in well-designed rinse-off formulas; the issue is transparency, not toxicity." }
          ],
          backTakeaway:
            "Mature Marketing Critique: Using conventional surfactants alongside botanicals is not inherently wrong—failing to clearly bridge botanical identity with functional disclosure is.",
          xrayNote:
            "FLASHLIGHT AUDIT: Avoid fear-mongering toxicology. Frame criticism strictly around consumer expectation, label clarity, and claim accuracy."
        },
        {
          id: "ev-nathabit-claims",
          tag: "BALANCED SCRUTINY · NAT HABIT ABSOLUTE CLAIMS & LAW",
          frontTitle: "Nat Habit's '100% Natural' & 'Harm-Free' Binaries Also Need Scrutiny",
          frontSummary:
            "Nat Habit's live product page labels Tikta Ubtan Face Wash '100% natural', 'non-drying', 'non-damaging', 'clean & harm-free' vs. conventional 'chemicals'.",
          backTitle: "Scientific Rigor + CCPA 2024 & Cosmetics Rules 2020",
          evidenceRows: [
            { source: "Chemistry Reality", finding: "Botanicals and Aqua are also chemicals; 'natural vs. chemical' is scientifically misleading and natural origin ≠ automatic safety." },
            { source: "CCPA 2024 Greenwashing Guidelines", finding: "Terms like 'natural', 'clean', 'pure', and '100% natural' require clear qualification and verifiable testing substantiation." },
            { source: "Cosmetics Rules, 2020 — Rule 34(7)", finding: "Packs >60ml (JH 100ml) or >30g (NH 100g) must list >1% ingredients descending; exact percentages remain undisclosed online or on pack." }
          ],
          backTakeaway:
            "Independent Standard: Praising Nat Habit for publishing its full online list while challenging its absolute claims keeps this audit objective—not promotional.",
          xrayNote:
            "FLASHLIGHT AUDIT: Ingredient disclosure ≠ complete formulation transparency (exact % ratios, supplier audits & batch QC remain undisclosed)."
        }
      ]
    },

    /* MANUFACTURING VISIBILITY */
    manufacturingAudit: {
      kicker: "MANUFACTURING & PROCESS VISIBILITY",
      title: "Strong Visual Process Storytelling — Short of End-to-End Traceability",
      brands: [
        {
          name: "Nat Habit — Ayurvedic Kitchen",
          badge: "Product-Linked Process Storytelling",
          detail:
            "Connects individual product pages directly to botanical preparation footage inside its Ayurvedic kitchen—linking ingredients listed on-screen with tangible handling and making scenes."
        },
        {
          name: "Just Herbs — Behind the Scenes / In the Making",
          badge: "Brand-Level Formulation & Testing Story",
          detail:
            "Showcases herbs, botanical preparation, formulation labs, testing-related visuals, and filling/packaging lines—effectively pairing traditional roots with modern manufacturing."
        }
      ],
      traceabilityChecklist: [
        "Where every raw botanical or surfactant batch was sourced",
        "Whether raw-material suppliers undergo independent third-party audits",
        "Whether the exact formula filmed matches the batch currently sold in retail",
        "Batch-specific quality-control (QC) lab reports accessible to consumers"
      ]
    },

    /* FAIR 8-PARAMETER COMPARISON TABLE & VERDICT */
    comparisonMatrix: {
      kicker: "SIDE-BY-SIDE EVALUATION MATRIX",
      title: "Where Each Brand Stands Across All 8 Transparency Parameters",
      rows: [
        {
          param: "Full ingredient list on selected product page",
          natHabit: "Clearly published in searchable text across 5 ingredient groups",
          justHerbs: "Not readily available in the main product-page Ingredients section examined"
        },
        {
          param: "Botanical ingredient explanation",
          natHabit: "Present (promotes turmeric, besan, sandalwood + full list)",
          justHerbs: "Present (prominently explains Amla, Liquorice Root & Neem)"
        },
        {
          param: "Functional ingredient disclosure",
          natHabit: "Includes named surfactants, Geogard, xanthan gum, citric acid & source notes",
          justHerbs: "Visible on physical packaging, but less discoverable via main webpage"
        },
        {
          param: "Explanation of ingredient origins",
          natHabit: "Source descriptors provided (corn, coconut, olive)",
          justHerbs: "Botanical focus is more prominent than full-formula origin explanation"
        },
        {
          param: "Manufacturing videos",
          natHabit: "Yes — Ayurvedic kitchen preparation footage",
          justHerbs: "Yes — Behind-the-scenes formulation, testing visuals & filling footage"
        },
        {
          param: "Product-linked process communication",
          natHabit: "Strong — kitchen making visuals tied directly to product pages",
          justHerbs: "Good brand-level process storytelling"
        },
        {
          param: "Consistency of formulation messaging",
          natHabit: "Broad '100% natural' & 'harm-free' claims also require CCPA substantiation",
          justHerbs: "Unresolved discrepancy between sulphate-free web claim & SLES back-label photo"
        },
        {
          param: "Evidence of full batch traceability",
          natHabit: "Not established (concentrations & batch QC reports not public)",
          justHerbs: "Not established (concentrations & batch QC reports not public)"
        }
      ],
      provisionalVerdict: {
        winner: "Provisional Winner: Nat Habit (Accessible Product-Level Online Disclosure)",
        qualification:
          "This verdict applies specifically to online ingredient accessibility on the examined SKUs—not a blanket declaration that Nat Habit is safer, more effective, or universally transparent.",
        pillars: [
          {
            label: "Ingredient Disclosure",
            winner: "Nat Habit Leads",
            note: "Full searchable ingredient list + functional origin explanations; Just Herbs must improve web discoverability."
          },
          {
            label: "Manufacturing Visibility",
            winner: "Shared Credit",
            note: "Both visualize making processes well; neither publishes verifiable batch-level QC or supplier traceability."
          },
          {
            label: "Claim Consistency",
            winner: "Both Need Verification",
            note: "Just Herbs needs batch clarification on Brightening Face Wash; Nat Habit must substantiate '100% natural' binaries under CCPA 2024."
          }
        ]
      }
    },

    /* CONTEXT FOUNDATION: BRAND BACKGROUND & INDIA BPC LANDSCAPE (DIMENSIONS 1 & 2) */
    contextFoundation: {
      kicker: "STRATEGIC CONTEXT / BUSINESS IDENTITY & MARKET LANDSCAPE",
      title: "Ownership, Evolution & India's $24B–$28B Natural Beauty Arena",
      brands: [
        {
          name: "Nat Habit (Est. 2019 · Independent VC-Backed)",
          points: [
            "Co-founded by Swagatika Das & Gaurav Agarwal; backed by Fireside Ventures, Peak XV/Surge, Bertelsmann & Trident Growth Partners (₹142 Cr Series C at ~₹800 Cr valuation).",
            "Pivoted from 'Fresh Ayurveda' (short shelf-life kitchen pastes) to Nat Habit 2.0 ('Breathe Life') to scale beyond niche hair masks into daily skincare, baby care (Maakhni), and 20,000 → 200,000 offline outlets.",
            "Financial year 2025 operating revenue ₹106 crore (+47% Year-over-Year (YoY), ₹29 crore loss); 2026 annualized gross Annual Recurring Revenue (ARR) run-rate ~₹330 crore."
          ]
        },
        {
          name: "Just Herbs (Est. 2013–14 · 100% Marico Subsidiary)",
          points: [
            "Founded as Apcos Naturals by Arush Chopra, Megha Sabhlok & Dr. Neena Chopra on crowdsourced clean beauty & full ingredient disclosure.",
            "Marico acquired 60% in July 2021 and completed 100% buyout in Sept 2024 (founders exited operations).",
            "Scaled ~5x post-investment to ~₹98 crore in FY25 (~₹100+ crore ARR), yet trailed sister Marico brands Plix (₹864 crore FY26) and Beardo (~₹300 crore FY26)—placed on an 18-month Earnings Before Interest, Taxes, Depreciation, and Amortization (EBITDA) break-even optimization sprint."
          ]
        }
      ],
      marketStats: [
        { value: "$24B–$28B", label: "India BPC Market (10–11% CAGR)" },
        { value: "~35%", label: "Skincare & Suncare Growth Lead" },
        { value: "₹200–₹900", label: "Crowded Masstige Battleground" },
        { value: "Rule 34(7)", label: "Cosmetics Rules 2020 (>60ml / >30g)" }
      ],
      positioningMapPoints: [
        { name: "Biotique", x: 18, y: 20, role: "competitor", note: "Mass Heritage · ₹150–400" },
        { name: "Mamaearth", x: 64, y: 28, role: "competitor", note: "Mass-Masstige Digital · ₹200–800" },
        { name: "Nat Habit", x: 74, y: 46, role: "brandA", note: "Fresh Rituals → Breathe Life" },
        { name: "Just Herbs", x: 66, y: 54, role: "brandB", note: "Hero Clean + Herbal Makeup" },
        { name: "T.A.C (Wound Down)", x: 78, y: 38, role: "caution", note: "Over-expanded D2C" },
        { name: "Kama Ayurveda", x: 42, y: 84, role: "competitor", note: "Clinical Luxury (Puig)" },
        { name: "Forest Essentials", x: 26, y: 92, role: "competitor", note: "Heritage Luxury (ELC)" }
      ]
    }
  },

  soulflowerStudy: {
    kicker: "BRAND ANALYSIS · EVOLUTION, INNOVATION & STRATEGY CASE STUDY",
    title: "Soulflower",
    subtitle: "From Aromatherapy to Modern Beauty Science — A Brand Evolution, Product Innovation & Marketing Strategy Case Study",
    centralQuestion:
      "How has a brand that originally introduced consumers to essential oils and natural aromatherapy evolved into a modern beauty brand that sells clinically tested hair-growth and skincare solutions?",
    workingInterpretation:
      "Soulflower is evolving from a nature-led personal-care brand into a broader, problem-solving beauty and wellness brand, using botanical heritage as its foundation and modern formulation science as a differentiator. (Analytical working interpretation, not a formal corporate repositioning announcement.)",
    researchObjectives: [
      "Origins, founders & evolution (2001 → present)",
      "Expansion from aromatherapy to 5 business areas",
      "Visual identity, colour coding & website UX",
      "Ingredient, format & routine product innovation",
      "Label-level ingredient & clinical claim audit",
      "Tiered pricing & promotional discounting tension",
      "Target segments, quick commerce & Amazon Global Selling",
      "Independent strategic interpretation of brand pillars"
    ],
    kpis: [
      { value: "2001", label: "Founded (Natasha Tuli & Amit Sarda)" },
      { value: "5 Areas", label: "Beauty, Hair, Soap, Aroma & Home Wellness" },
      { value: "45 SKUs", label: "Hair-Oils Collection Checked" },
      { value: "40 SKUs", label: "Aroma Collection (Oils, Candles, Incense)" },
      { value: "559", label: "Third-Party Q-Commerce Listings (Dec 2026)" }
    ],

    /* PILLAR 1: BRAND HISTORY, TIMELINE, IDENTITY & WEBSITE UX */
    historyAndIdentity: {
      kicker: "01 / BRAND ORIGINS, TIMELINE & VISUAL EXPERIENCE",
      title: "From Bangkok Inspirations to 'Farm to Face Cleanbeauty'",
      founderNote:
        "Co-founded in 2001 by Natasha Tuli and Amit Sarda when natural plant-based beauty was still niche in India. Natasha's visit to Thailand shaped the aesthetic goal—making natural products look attractive, thoughtfully packaged, and desirable—while her personal experience with hair loss following a brain haemorrhage deeply influenced her focus on haircare formulations.",
      timeline: [
        { year: "2001", phase: "Foundation", detail: "Established by Natasha Tuli & Amit Sarda focusing on essential oils, natural beauty, and aromatherapy; initially operated from Bangkok." },
        { year: "Early Years", phase: "Aromatherapy Pioneer", detail: "Introduced Indian consumers to pure essential oils, carrier oils, handmade soaps, and aromatic spa wellness products." },
        { year: "2011", phase: "Production Shift", detail: "Moved production from Thailand to India for sustainability reasons, deepening local sourcing." },
        { year: "2016", phase: "Global E-Commerce", detail: "Entered international markets via Amazon Global Selling (US, UK, UAE, Singapore, Japan)." },
        { year: "2020s", phase: "Omnichannel & Portfolio Scale", detail: "Pandemic retail disruption accelerated D2C e-commerce; expanded across rosemary haircare, serums, skincare, and home fragrance." },
        { year: "Current", phase: "Clean Science & Routines", detail: "Pairs 'Farm to Face Cleanbeauty' heritage with clinically studied actives (Redensyl, Anagain), PDRN/exosomes, and complete hair/skin routines." }
      ],
      transitionVisual: [
        {
          stage: "2001 · PHASE 01",
          title: "Natural Beauty & Aromatherapy",
          items: ["Essential oils", "Carrier oils", "Handmade soaps", "Spa & aromatic products"]
        },
        {
          stage: "EXPANSION · PHASE 02",
          title: "Haircare, Skincare & Personal Care",
          items: ["Hair oils & rosemary", "Targeted skin products", "Concern-based solutions", "Home wellness & aroma"]
        },
        {
          stage: "CURRENT · PHASE 03",
          title: "Clean Beauty Meets Science",
          items: ["Clinically studied actives", "PDRN & Exosome formulas", "Routine bundles", "Global & Q-commerce scale"]
        }
      ],
      visualIdentity: {
        tagline: "Farm to Face Cleanbeauty",
        colorSystem: [
          { label: "Vibrant Pink", swatch: "#EC4899", role: "Haircare hero products & energetic youth campaigns" },
          { label: "Orange & Red", swatch: "#EA580C", role: "Fruit-inspired soaps (Tomato, Carrot) for instant shelf pop" },
          { label: "Botanical Green", swatch: "#15803D", role: "Rosemary-led hair growth & herbal scalp ranges" },
          { label: "Soft Floral Lavender", swatch: "#8B5CF6", role: "Calming aromatherapy, lavender soaps & reed diffusers" }
        ],
        uxHighlights: [
          "Dual Discovery Architecture: Category-led navigation (Hair Oils, Soaps, Essential Oils, Home & Aroma) paired with concern-led hair & skin quizzes.",
          "Contemporary Lifestyle Feel: Breaks away from predictable earthy green/brown herbal clichés—feeling like a modern beauty destination rather than a traditional oil apothecary."
        ]
      }
    },

    /* PILLAR 2: 5 BUSINESS AREAS, PRODUCT INNOVATION & HANDMADE SOAPS */
    portfolioAndInnovation: {
      kicker: "02 / ECOSYSTEM EXPANSION, INNOVATION & THE SOAP PLAYBOOK",
      title: "Five Business Areas & Three-Layered Product Innovation",
      businessAreas: [
        {
          num: "01",
          name: "Haircare (Core Growth Engine)",
          stat: "45 Hair-Oil Products Listed",
          desc: "Anchors a recognizable Rosemary product family—pure essential oil, blended hair oil, rosemary water, growth serums, shampoos, conditioners & masks."
        },
        {
          num: "02",
          name: "Skincare (Active & Concern-Led)",
          stat: "Targeted Routines",
          desc: "Face washes, serums, creams, face oils & exfoliants targeting pigmentation, acne, uneven tone, hydration, and ageing."
        },
        {
          num: "03",
          name: "Soaps & Personal Care",
          stat: "Everyday Treatment Entry",
          desc: "Handmade soaps, bath salts, body care & targeted foot care converting commodity cleansing into ingredient-led self-care."
        },
        {
          num: "04",
          name: "Essential & Carrier Oils",
          stat: "Original Differentiator",
          desc: "Steam-distilled single essential oils (Rosemary, Lavender, Tea Tree, Peppermint) alongside carrier oils (Castor, Olive, Coconut, Argan, Jojoba)—educating consumers on diluting pure oils vs. ready blends."
        },
        {
          num: "05",
          name: "Home Fragrance & Wellness",
          stat: "40 Aroma Products Snapshot",
          desc: "13 aroma oils, 12 candles, 3 diffusers, 12 incense sticks + Puja Diya Oil—capturing post-work relaxation, yoga, meditation, festive rituals & gifting."
        }
      ],
      innovationPillars: [
        {
          type: "INGREDIENT INNOVATION",
          product: "Korean PDRN + Exosome Spotless Capsule Cream",
          price: "₹1,000 MRP · ₹600 Offer",
          highlights: [
            "Combines Rose PDRN, ginseng-derived vesicles (exosomes), vegan collagen, ectoin, tranexamic acid, hyaluronic acid & ceramides (14% active complex).",
            "Dual-formulation capsule + transparent gel allows consumers to adjust capsule-to-gel ratio for lighter or richer texture."
          ],
          caveat:
            "Critical Distinction: India is the listed country of origin—'Korean' is trend-led positioning, not Korean manufacturing. Ingredient descriptions are brand claims, not independent clinical proof."
        },
        {
          type: "FORMAT INNOVATION",
          product: "Rough Heel Repair Foot Roll-On",
          price: "₹350 MRP · ₹210 Offer",
          highlights: [
            "Highlights 20% urea, lactic acid, salicylic acid, lavender oil & olive oil in a mess-free roll-on applicator.",
            "Targets a specific non-facial pain point (cracked heels) with higher convenience than traditional tub creams."
          ],
          caveat:
            "Formulation Clarity Flag: Ingredient list includes phenoxyethanol while the general product-page promise mentions no preservatives—worth verifying."
        },
        {
          type: "ROUTINE INNOVATION",
          product: "Three-Step Rosemary Hair Sandwich Routine",
          price: "₹1,400 MRP · ₹910 Offer",
          highlights: [
            "Bundles shampoo, conditioner & hair mask—promoting visible results from month one while driving cross-selling, Average Order Value (AOV) & replenishment.",
            "Paired with recent active-botanical launches: Vegan PDRN Gel Cleanser, Rosemary Smooth Hair Serum (rice water + Aquaxyl), Kumkumadi + Kojic Face Wash & Rosemary Mask (niacinamide + squalane)."
          ],
          caveat:
            "Strategic Shift: Moves Soulflower from single-SKU selling to guided solution-based regimen marketing."
        }
      ],
      soapsShowcase: {
        insight:
          "Turns a commodity cleansing bar into 8 ingredient-named, colour-coded micro-treatments—making consumers choose by skin concern rather than fragrance alone (noting pigmentation/acne claims still require clinical substantiation).",
        variants: [
          { name: "Juicy Red Tomato", color: "#DC2626", actives: "Tomato, Beetroot & Vit E", benefit: "Tan care & brightness" },
          { name: "Orange Carrot", color: "#EA580C", actives: "Orange, Carrot & Vit C", benefit: "Glow positioning" },
          { name: "Sandalwood Scrub", color: "#B45309", actives: "Sandalwood, Walnut & Turmeric", benefit: "Exfoliation & cleansing" },
          { name: "Strawberry Candy", color: "#EC4899", actives: "Botanical Fruit Notes", benefit: "Playful sensory appeal" },
          { name: "Kumkumadi Kojic Bar", color: "#D97706", actives: "Kumkumadi + Kojic Acid", benefit: "Traditional-meets-brightening" },
          { name: "Rice Water + Niacinamide", color: "#64748B", actives: "Rice Water + Niacinamide", benefit: "Skin glass positioning" },
          { name: "Glycolic Acid Acne Bar", color: "#059669", actives: "Glycolic + Salicylic Acid", benefit: "Targeted acne & zits care" },
          { name: "Calming Lavender", color: "#7C3AED", actives: "Lavender Essential Oil", benefit: "Moisturizing & calming" }
        ]
      }
    },

    /* PILLAR 3: FORMULATION SCIENCE, CLINICAL NUANCE & PRICING */
    scienceAndPricing: {
      kicker: "03 / FORMULATION AUDIT, CLINICAL EVIDENCE & PRICING ARCHITECTURE",
      title: "High Percentage Transparency — With Crucial Scientific & Claim Caveats",
      flagshipAudits: [
        {
          id: "sf-shampoo",
          tag: "PACKAGING AUDIT 01 · HAIR CLEANSER",
          product: "Rosemary Tea Tree Shampoo",
          frontClaim: "Publishes exact active & surfactant percentages directly on the physical bottle label—using a non-SLS/SLES cleansing base.",
          ingredients: [
            "Sodium Cocoyl Isethionate: 15%",
            "Amla Extract: 11%",
            "Lauryl Glucoside: 10%",
            "Cocoyl Glucoside: 8%",
            "Aloe Vera Extract: 4%",
            "Salicylic Acid: 2% · Niacinamide: 1%",
            "Euxyl K712 (preservative blend): 0.8%"
          ],
          xrayAudit:
            "FLASHLIGHT AUDIT: Percentage disclosure is impressive, yet the presence of Euxyl K712 (0.8%) creates a claim-clarity conflict with Soulflower's Environmental, Social, and Governance (ESG) claim of 'India's first preservative-free brand'."
        },
        {
          id: "sf-oil",
          tag: "PACKAGING AUDIT 02 · BOTANICAL BLEND",
          product: "Rosemary Lavender Hair Oil",
          frontClaim: "Ready-to-use multi-oil nourishment blend combining carrier oils, essential oils, and Vitamin E (225ml: ₹1,350 MRP / ₹810 offer).",
          ingredients: [
            "Carrier Base: Castor, Sesame, Coconut, Olive, Jojoba",
            "Active Botanicals: Rosemary, Amla, Lavender, Juniper Berry",
            "Antioxidant Support: Vitamin E",
            "Key Distinction: Ready-to-apply blend vs. 100% Pure Rosemary Essential Oil (which requires dilution)"
          ],
          xrayAudit:
            "FLASHLIGHT AUDIT: Discloses all botanical oil names clearly, though individual oil percentage ratios are not stated on pack."
        },
        {
          id: "sf-serum",
          tag: "PACKAGING AUDIT 03 · CLINICAL STUDY AUDIT",
          product: "Rosemary Redensyl Hair Growth Serum",
          frontClaim: "Modern formulation science bringing trademarked actives into an essential-oil brand—backed by a published 120-day study in Cureus.",
          ingredients: [
            "Aqua: 81.65% · Glycerin: 2%",
            "Anagain: 4% · Redensyl: 3%",
            "Rosemary Oil: 1% · MelanoGray: 1% · Rice Water Extract: 1%",
            "Caffeine: 0.5% · Biotin: 0.1%",
            "Plus functional conditioning & preservative components"
          ],
          xrayAudit:
            "FLASHLIGHT AUDIT: Cureus study was open-label, single-arm, company-funded, with founder Natasha Tuli disclosing employment/financial ties—not an independent Randomized Controlled Trial (RCT), nor proof across the entire catalog."
        }
      ],
      pricingTiers: [
        { product: "100 g Handmade Soap (8-soap bundle)", mrp: "₹175", offer: "₹122.50 effective", tier: "Accessible Entry" },
        { product: "Rough Heel Repair Foot Roll-On", mrp: "₹350", offer: "₹210", tier: "Accessible Problem-Solver" },
        { product: "Pure Rosemary Essential Oil (30 ml)", mrp: "₹650", offer: "₹455", tier: "Mid-Premium Specialist" },
        { product: "Korean PDRN + Exosome Capsule Cream", mrp: "₹1,000", offer: "₹600", tier: "Mid-Premium Active" },
        { product: "Rosemary Lavender Hair Oil (225 ml)", mrp: "₹1,350", offer: "₹810", tier: "Mid-Premium Core" },
        { product: "Three-Step Rosemary Hair Sandwich", mrp: "₹1,400", offer: "₹910", tier: "Routine Bundle" }
      ],
      pricingTension:
        "Strategic Question: Website snapshots frequently show 30–40% discounts and bundle pricing. Does promotional frequency accelerate trial and basket size—or gradually erode perceived premium value?"
    },

    /* PILLAR 4: CUSTOMERS, DISTRIBUTION, GLOBAL SELLING & OVERALL POSITIONING */
    distributionAndPositioning: {
      kicker: "04 / AUDIENCE, OMNICHANNEL, GLOBAL EXPORTS & POSITIONING",
      title: "Five Target Segments, 6 Q-Commerce Channels & Amazon Global Selling",
      targetGroups: [
        { name: "Haircare-Conscious", desc: "Targeting hair fall, thinning, dandruff, dry scalp & frizz with Indian hair-focused rosemary + Redensyl solutions." },
        { name: "Ingredient-Conscious", desc: "Evaluating clean beauty labels, botanical inputs & disclosed active percentages." },
        { name: "Modern Skincare Enthusiasts", desc: "Drawn to trending actives like PDRN, exosomes, tranexamic acid & capsule creams." },
        { name: "Wellness & Aromatherapy", desc: "Seeking essential oils, diffusers, incense & calming home rituals." },
        { name: "Lifestyle & Gifting", desc: "Buying aesthetic soap collections, hampers & compassionate animal-welfare purpose." }
      ],
      qcommerceListings: [
        { platform: "Zepto", skus: 133 },
        { platform: "Swiggy Instamart", skus: 120 },
        { platform: "BigBasket", skus: 105 },
        { platform: "Blinkit (Eternal Group)", skus: 83 },
        { platform: "Flipkart Minutes", skus: 71 },
        { platform: "DMart Ready", skus: 47 }
      ],
      qcommerceNote:
        "Third-party quick-commerce catalogue snapshot (Dec 9, 2026) — estimates, not official Soulflower figures. Note: Blinkit operates within Eternal (formerly Zomato Ltd). Contrast with 2013 historical exhibitions/Shoppers Stop retail before 2020 pandemic D2C acceleration.",
      globalSelling: [
        "Joined Amazon Global Selling in 2016 — expanding into US, UK, UAE, Singapore & Japan without building local physical retail networks.",
        "Launched in Amazon UAE (2019), reached #1 in Essential Oils (2021), and reported 1,300% Year-over-Year (YoY) Prime Day / White Friday growth (company-reported in Amazon 2022 Exports Digest)."
      ],
      brandPillars: [
        { num: "01", title: "Botanical Heritage", desc: "Essential oils, carrier oils, herbs & Farm-to-Face origin." },
        { num: "02", title: "Modern Formulation Science", desc: "Clinically studied actives, Redensyl, PDRN & capsule delivery." },
        { num: "03", title: "Concern-Based Solutions", desc: "Hair growth, acne, pigmentation, cracked heels & frizz." },
        { num: "04", title: "Wellness & Compassion", desc: "Home fragrance, aromatherapy & stray animal feeding purpose." }
      ],
      transformationMatrix: [
        { dim: "Ingredient Focus", earlier: "Natural ingredients", expanded: "Natural personal care", current: "Modern clean beauty + actives" },
        { dim: "Category Core", earlier: "Aromatherapy", expanded: "Haircare & skincare", current: "Targeted concern solutions" },
        { dim: "Merchandising", earlier: "Individual essential oils", expanded: "Product combinations", current: "Complete treatment routines" },
        { dim: "Role in Life", earlier: "Traditional wellness", expanded: "Everyday self-care", current: "Beauty + lifestyle wellness" },
        { dim: "Channel Reach", earlier: "Niche physical retail", expanded: "Online marketplaces & D2C", current: "Quick commerce + Global exports" }
      ]
    }
  },

  beyondFizzStudy: {
    kicker: "PRODUCT LAUNCH & PORTFOLIO STRATEGY · INDIA BEVERAGE MARKET",
    title: "Beyond the Fizz",
    subtitle: "Coca-Cola's Gold Spot Revival and Zero Zero Launch: Nostalgia, Changing Consumer Preferences and the Future of Beverage Innovation in India",
    intro:
      "Coca-Cola's twin late-2026 Indian launches reveal two contrasting responses to shifting beverage preferences: reviving an iconic 1952 Indian heritage brand after 26 years (Gold Spot) while extending its flagship cola into a zero-sugar, zero-caffeine evening proposition (Zero Zero).",
    contrastingStrategies: [
      {
        label: "STRATEGY A · HERITAGE REVIVAL",
        title: "Gold Spot (Low-Sugar Nostalgia)",
        desc: "Reintroduced Nov 25, 2026 after a 26-year hiatus in a 330ml can (₹60) with ~2g sugar/100ml—bridging 1980s 'The Zing Thing' memory holders and curious Gen-Z buyers."
      },
      {
        label: "STRATEGY B · OCCASION EXTENSION",
        title: "Coca-Cola Zero Zero (0 Sugar + 0 Caffeine)",
        desc: "Introduced Nov 2026 (formal announcement Dec 2, 2026) at ₹100 MRP (₹85 intro) for 330ml—targeting guilt-free evening, movie, and after-work cola occasions."
      }
    ],
    kpis: [
      { value: "26 Yrs", label: "Gold Spot Comeback (2000 → Nov 2026)" },
      { value: "~85%", label: "Less Sugar vs. Fanta (2g vs 13.7g/100ml)" },
      { value: ">50%", label: "Fanta's Orange CSD Share (May 2025)" },
      { value: "₹60 / ₹100", label: "330ml Can MRP (Gold Spot / Zero Zero)" },
      { value: "3-Day", label: "'0000' Mystery DOOH Countdown" },
      { value: "Q-Comm", label: "Digital-First Urban Launch Channels" }
    ],

    /* PILLAR 1: GOLD SPOT REVIVAL */
    goldSpot: {
      kicker: "01 / THE 26-YEAR COMEBACK",
      title: "Gold Spot: Nostalgia Meets Low-Sugar Differentiation",
      timeline: [
        { year: "1952", phase: "Parle Origin", detail: "Launched in India by Parle; grew into one of the country's most recognizable orange carbonated beverages." },
        { year: "1980s", phase: "'The Zing Thing'", detail: "Cemented youthful, colourful advertising recall and strong cultural identity across Indian households." },
        { year: "1993", phase: "Coca-Cola Acquisition", detail: "Acquired by The Coca-Cola Company alongside Thums Up, Limca, and Maaza." },
        { year: "2000", phase: "Discontinued for Fanta", detail: "Retired due to overlapping orange-CSD positioning as Coca-Cola prioritized its global Fanta brand." },
        { year: "Nov 19, 2026", phase: "Sakshi & MS Dhoni Teaser", detail: "Birthday photos shared by Sakshi Dhoni (with WLDD social-agency curiosity strategy) sparked viral 'Did Gold Spot return?' chatter—without establishing a formal Dhoni ambassador contract." },
        { year: "Nov 25, 2026", phase: "Official Relaunch", detail: "Returned after 26 years in a contemporary 330ml can format (₹60) with a low-sugar formulation (~2g/100ml)." }
      ],
      drivers: [
        {
          title: "Shifting Sugar Preferences",
          desc: "Low- and no-sugar drinks hit a 5-year sales high in 2025 alongside surging Diet Coke demand."
        },
        {
          title: "Pre-Built Nostalgia Equity",
          desc: "Leverages deep multi-generational familiarity rather than spending years building brand awareness from scratch."
        },
        {
          title: "Intensifying Competition",
          desc: "Responds to Reliance's Campa and agile regional challengers by reclaiming an authentic Indian heritage asset."
        }
      ],
      sugarComparison: {
        goldSpotGrams: 2.0,
        fantaGrams: 13.7,
        reductionText: "~85% less sugar per 100 ml (reduced-sugar, not zero-sugar)",
        nuance:
          "Important Qualification: Reviving Gold Spot does NOT mean Fanta is failing. In May 2025, Coca-Cola India reported Fanta held >50% of India's orange CSD market with 5 consecutive years of double-digit growth. Gold Spot extends the orange portfolio toward sugar-conscious adults."
      },
      teaserPrinciples: [
        { label: "Nostalgia", desc: "Reconnecting older consumers with childhood memories." },
        { label: "Curiosity Marketing", desc: "Organic birthday-photo placement made scrollers ask: 'Wait, is that Gold Spot?'" },
        { label: "Social Amplification", desc: "Earned online speculation built awareness before paid launch ads." },
        { label: "Two-Generation Bridge", desc: "Familiarity creates value for parents; retro novelty sparks curiosity for Gen-Z." }
      ]
    },

    /* PILLAR 2: ZERO ZERO & GURUGRAM CAMPAIGN */
    zeroZero: {
      kicker: "02 / OCCASION EXTENSION & LAUNCH ACTIVATION",
      title: "Coca-Cola Zero Zero: Selling What Was Removed at a Premium",
      productFacts: [
        { label: "Proposition", value: "Zero Sugar · Zero Caffeine · Zero Calories (formal announcement Dec 2, 2026)" },
        { label: "Target Occasion", value: "Evening & nighttime consumption—relaxing after work, movies, family time & social catch-ups" },
        { label: "Formulation Reality", value: "Not 'just water': carbonated water, caramel colour, acidity regulators, sucralose, acesulfame potassium, preservatives & flavourings" },
        { label: "Pricing Test", value: "330 ml can at ~₹100 MRP (₹85 introductory online price)—sitting at the premium end of Coke's cola range" }
      ],
      campaignSequence: [
        {
          step: "STAGE 01 · MYSTERY DOOH",
          title: "3-Day '0000' Countdown",
          detail: "Displayed four cryptic zeros on digital outdoor screens across Delhi, Gurugram & Mumbai with EssenceMediacom & Lemma's programmatic DOOH tech before revealing the product."
        },
        {
          step: "STAGE 02 · EXPERIENTIAL",
          title: "Worldmark Gurugram Reveal",
          detail: "Culminated in a nighttime activation featuring a live countdown reveal, pyrotechnics, confetti, brand installations, tasting & creator participation (Diksha Rawat)."
        },
        {
          step: "STAGE 03 · DIGITAL TRAVEL",
          title: "Creator & Social Echo",
          detail: "Creator reels and shared videos extended the physical reveal across India—turning curiosity into digital-first Zepto discovery."
        }
      ],
      valueChallenge:
        "Core Marketing Question: Will general Coca-Cola drinkers pay ₹85–₹100 simply because both sugar and caffeine were removed, or will Zero Zero remain a niche evening choice for caffeine-sensitive buyers? Repeat purchases at full ₹100 MRP—not curiosity trial—will decide."
    },

    /* PILLAR 3: QUICK COMMERCE & THE FANTA CANNIBALISATION DILEMMA */
    cannibalisationAndChannels: {
      kicker: "03 / QUICK-COMMERCE ROLLOUT & THE FANTA DILEMMA",
      title: "Digital-First Velocity vs. Internal Portfolio Cannibalisation",
      qcommStrategy: [
        {
          brand: "Gold Spot Rollout",
          channels: "Blinkit, Swiggy Instamart, Zepto, Flipkart Minutes & Amazon Now",
          note: "Quick-commerce-first strategy built for instant urban discovery."
        },
        {
          brand: "Zero Zero Rollout",
          channels: "Initial Zepto launch (Nov 27, 2026) in Bengaluru, Mumbai, Hyderabad & Delhi National Capital Region (NCR)",
          note: "Controlled metro launch enabling rapid rating, pricing & repeat-order telemetry before mass retail."
        }
      ],
      qcommCaveat:
        "Analytical Limitation: Urban quick-commerce buyers represent early digital adopters, not the full Indian beverage market. Long-term scale still depends on broader retail beyond 330ml metro cans.",
      auditCards: [
        {
          id: "fizz-card-1",
          tag: "STRATEGIC DEBATE 01 · OFFICIAL VIEW VS. REALITY",
          frontTitle: "Can Low-Sugar Positioning Truly Prevent Fanta Cannibalisation?",
          frontSummary:
            "An industry executive quoted by The Economic Times argued low/no-sugar positioning prevents Gold Spot from eating into Fanta. Yet both compete as orange carbonated drinks.",
          xrayNote:
            "FLASHLIGHT AUDIT: Positioning intent ≠ consumer segmentation. A sugar-conscious adult who drank Fanta yesterday can switch directly to Gold Spot's 2g/100ml can today.",
          backTitle: "4 Drivers Making Partial Cannibalisation Likely",
          points: [
            "Overlapping Occasions: Both serve parties, meals, outings & everyday orange refreshment.",
            "85% Sugar Gap: 2g/100ml vs. Fanta's 13.7g/100ml makes Gold Spot an obvious swap for calorie watchers.",
            "Trusted Parent Umbrella: Consumers switch comfortably between familiar brands inside Coca-Cola's stable.",
            "Adult Migration: Existing Fanta buyers aging into lower-sugar habits represent direct internal transfer."
          ]
        },
        {
          id: "fizz-card-2",
          tag: "STRATEGIC DEBATE 02 · COEXISTENCE OUTCOME",
          frontTitle: "Will Gold Spot Replace Fanta After Returning 26 Years Later?",
          frontSummary:
            "In 2000, Coca-Cola discontinued Gold Spot specifically to clear the runway for Fanta. Could history reverse in 2026?",
          xrayNote:
            "FLASHLIGHT AUDIT: Replacement is unlikely near-term—Fanta owns >50% orange CSD share and mass pack formats, while Gold Spot starts in ₹60 330ml cans.",
          backTitle: "Most Likely Outcome: Coexistence + Trade-Off",
          points: [
            "Fanta defends mass-market youth volume across affordable pack sizes.",
            "Gold Spot captures lapsed adults & former fans who quit high-sugar sodas.",
            "Strategic Reframe: Partial cannibalisation is an intentional portfolio trade-off to keep sugar-conscious drinkers inside Coca-Cola rather than losing them to rivals."
          ]
        },
        {
          id: "fizz-card-3",
          tag: "STRATEGIC DEBATE 03 · INCREMENTAL DEMAND TEST",
          frontTitle: "Why Launch Buzz & Day-1 Orders Aren't Enough",
          frontSummary:
            "Both Sakshi Dhoni's viral photos and Zero Zero's '0000' Gurugram countdown generated massive social media curiosity.",
          xrayNote:
            "FLASHLIGHT AUDIT: Trial driven by ₹85 promo offers or nostalgia curiosity fades unless ₹60 (Gold Spot) and ₹100 (Zero Zero) earn habitual repeat orders.",
          backTitle: "The True Success Metric: Incremental Demand",
          points: [
            "Gold Spot must convert nostalgic curiosity into young-consumer repeat habit despite ₹60 can price sensitivity.",
            "Zero Zero must overcome taste skepticism and premium ₹100 price resistance for evening occasions.",
            "Success = net category expansion, not merely reshuffling existing Coca-Cola buyers."
          ]
        }
      ]
    },

    /* PILLAR 4: FUTURE SCENARIOS, KPIS & REFERENCES */
    futureAndReferences: {
      kicker: "04 / NEAR-FUTURE OUTLOOK, KPIS & RESEARCH SOURCES",
      title: "Three Possible Scenarios & What Coca-Cola Must Track Next",
      scenarios: [
        {
          product: "Gold Spot (330ml · ₹60)",
          positive: "Nostalgia converts into habitual repeat demand and the ~85% reduced-sugar proposition attracts lapsed/new adult buyers.",
          risk: "Partial cannibalisation of Fanta alongside limited adoption among younger consumers and ₹60 pack price friction.",
          monitor: [
            "Repeat purchase rate post-trial",
            "New vs. returning lapsed consumers",
            "Fanta-to-Gold Spot switching share",
            "Expansion beyond Q-commerce cans",
            "Adoption split across age cohorts"
          ]
        },
        {
          product: "Coca-Cola Zero Zero (330ml · ₹100 / ₹85)",
          positive: "Caffeine-conscious urban consumers adopt it as a dedicated premium evening/nighttime cola ritual.",
          risk: "Price resistance at ₹100 MRP and weak perceived differentiation vs. regular Zero Sugar or Diet Coke.",
          monitor: [
            "Repeat orders at full ₹100 MRP",
            "Taste acceptance scores",
            "Evening/nighttime occasion share",
            "Price elasticity vs. Zero Sugar",
            "Traction outside metro launch cities"
          ]
        }
      ],
      conclusionHeadline: "Portfolio Expansion vs. Demand Reshuffling",
      conclusionText:
        "Beyond the Fizz shows two distinct innovation playbooks inside one company: Gold Spot revives heritage through reduced-sugar nostalgia, while Zero Zero innovates by subtraction (zero sugar, zero caffeine) to unlock nighttime occasions. Their long-term value hinges not on launch publicity, but on generating repeat purchases and genuinely incremental demand while managing Fanta coexistence.",
      references: [
        { title: "Coca-Cola India — Gold Spot Is Back: The Zing Thing, Now in a Can", url: "https://www.coca-cola.com/in/en/media-center/gold-spot-is-back-the-zing-thing-now-in-a-can" },
        { title: "Business Standard — Coca-Cola India Brings Back Gold Spot in Low-Sugar Variant After 26 Years", url: "https://www.business-standard.com/companies/news/coca-cola-india-brings-back-gold-spot-in-low-sugar-variant-after-26-years-126112501128_1.html" },
        { title: "Economic Times — Return of the Zing: Why Is Coke Bringing Gold Spot Back?", url: "https://economictimes.indiatimes.com/industry/cons-products/food/return-of-the-zing-why-is-coke-bringing-gold-spot-back/articleshow/136408212.cms" },
        { title: "Economic Times — Coca-Cola's Fanta-stic Move and Gold Spot's Revival", url: "https://economictimes.indiatimes.com/industry/cons-products/food/coca-cola-plans-a-fanta-stic-move-to-hit-the-gold-spot-in-fight-with-reliances-campa/articleshow/136092935.cms" },
        { title: "Economic Times — MS Dhoni & Sakshi's Viral Gold Spot Photographs", url: "https://economictimes.indiatimes.com/magazines/panache/ms-dhoni-takes-his-car-out-for-a-hill-drive-sakshi-shares-photo-with-gold-spot-cans-what-connects-the-two-viral-pictures/articleshow/136126278.cms" },
        { title: "Coca-Cola India — Fanta Product & Nutritional Information", url: "https://www.coca-cola.com/in/en/brands/fanta" },
        { title: "Business Standard (ANI) — Coca-Cola Introduces Zero Zero in India", url: "https://www.business-standard.com/amp/content/press-releases-ani/coca-cola-introduces-zero-zero-in-india-to-widen-consumer-choice-126120200489_1.html" },
        { title: "Adgully — Why Coca-Cola Made the Internet Play Detective", url: "https://www.adgully.com/post/24430/trendspotting-samay-rainas-youtube-feat-coke-keeps-india-guessing-the-bisleri-row" },
        { title: "Media4Growth — Three-Day DOOH Countdown for Coca-Cola Zero Zero", url: "https://www.media4growth.com/dooh/campaigns-dooh/coca-cola-turns-mumbai-and-gurugram-into-a-three-day-teaser-for-coke-zero-zero-87837" },
        { title: "NDTV Profit — Coca-Cola Zero Zero: Consumer & Retailer Reactions", url: "https://www.ndtvprofit.com/business/coca-cola-s-new-caffeine-free-drink-gets-mixed-responses-from-mumbai-retailers-12417722" },
        { title: "Economic Times — India's Growing Low- and No-Sugar Beverage Market", url: "https://economictimes.indiatimes.com/industry/cons-products/food/indians-say-no-to-sweet-talk-carbonated-caffeinated-or-squeezed-more-more-people-prefer-low-or-no-sugar-drinks/articleshow/128273119.cms" },
        { title: "Moneycontrol — Coca-Cola Bottler SLMG on Zero-Calorie Beverage Growth", url: "https://www.moneycontrol.com/news/business/coca-cola-bottler-slmg-sees-zero-calorie-drinks-contributing-up-to-6-of-sales-as-demand-surges-13947925.html" }
      ]
    }
  }
};
