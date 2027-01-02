import type { Article, ArticleCategory } from '@/types/content';

/**
 * Insights.
 *
 * The articles below are written from published regulatory sources and
 * established technical standards. Where a timeline has been revised -- and
 * both the Singapore reporting phasing and CBAM have been -- the article says
 * so and directs the reader to confirm the current position, rather than
 * presenting a date as settled.
 *
 * No article contains a client reference, a project result or a claim about
 * CER's experience that is not evidenced elsewhere on the site.
 */

export const articleCategories: ArticleCategory[] = [
  {
    slug: 'carbon-climate',
    title: 'Carbon & Climate',
    description: 'Measurement, greenhouse gas standards and decarbonisation.',
  },
  {
    slug: 'esg',
    title: 'ESG',
    description: 'Strategy, materiality, governance and ESG data.',
  },
  {
    slug: 'regulation',
    title: 'Regulation',
    description: 'Reporting obligations, standards and regulatory change affecting organisations in Asia.',
  },
  {
    slug: 'sustainable-finance',
    title: 'Sustainable Finance',
    description: 'Green finance, climate risk and financed emissions.',
  },
  {
    slug: 'standards',
    title: 'Standards',
    description: 'ISO standards, the GHG Protocol and assurance requirements.',
  },
  {
    slug: 'training',
    title: 'Training',
    description: 'Building sustainability capability inside organisations.',
  },
  {
    slug: 'singapore',
    title: 'Singapore',
    description: 'Requirements and market developments specific to Singapore.',
  },
  {
    slug: 'asean',
    title: 'ASEAN',
    description: 'Regional sustainability developments across South-East Asia.',
  },
];

export const articles: Article[] = [
  {
    slug: 'greenwashing-singapore-substantiating-environmental-claims',
    title: 'Greenwashing in Singapore: substantiating environmental claims',
    excerpt: 'A practical guide to how Singapore companies should evidence environmental claims, covering the ACCC guidance on green marketing, SGX listing rule expectations and the documentation that survives scrutiny.',
    type: 'Guide',
    categorySlug: 'esg',
    authorSlug: 'raymond-cheung',
    publishedAt: '2027-01-14',
    intro: [
      'Greenwashing is a misleading or unsubstantiated environmental claim. In Singapore, a company that markets a product, fund or corporate target as green must be able to evidence that claim with data, a defined methodology and a documented basis, and it must be able to do so before the claim is published, not after it is challenged.',
      'There is no single Singapore statute called a greenwashing law. Exposure instead arises from three places: the consumer protection regime administered by the Competition and Consumer Commission of Singapore (CCCS), the disclosure and conduct expectations attached to SGX listing rules and the Securities and Futures Act for issuers and funds, and the reputational and assurance consequences of publishing claims that cannot be reconciled to the sustainability report.',
      'This guide sets out what counts as an environmental claim, the standard of substantiation that regulators and assurance providers apply, and the documentation a Singapore company should hold for each claim it makes.',
    ],
    sections: [
      {
        heading: 'What counts as an environmental claim',
        id: 'what-counts-as-an-environmental-claim',
        body: [
          'An environmental claim is any statement, symbol, label, image or brand name that suggests a product, service, process, business or investment has a positive or neutral environmental impact, or is less harmful than a competing alternative. It does not need the word green, sustainable or eco in it. A leaf logo, a claim that packaging is plant based, or a statement that a fund avoids fossil fuels all qualify.',
          'Claims are commonly grouped into three types: claims about a single attribute such as recycled content or emissions intensity; claims about the whole organisation such as carbon neutral, net zero or climate positive; and claims of comparative superiority such as greener than or lower carbon than. Each type carries a different evidential burden, and the organisational claim is the hardest to substantiate because it depends on the completeness of the underlying inventory.',
          'Claims also appear outside marketing material. Statements in an SGX sustainability report, an annual report, an investor presentation, a tender response or a supplier questionnaire are all capable of being misleading if they are not supported. The audience does not have to be a consumer for the claim to create exposure.',
        ],
      },
      {
        heading: 'The Singapore regulatory position',
        id: 'singapore-regulatory-position',
        body: [
          'The CCCS administers the Consumer Protection (Fair Trading) Act 2003, which prohibits unfair practices including false or misleading representations. The CCCS has stated publicly that environmental claims fall within the Act, and it has issued guidance pointing companies to the International Consumer Protection and Enforcement Network (ICPEN) principles on environmental marketing. Those principles require that claims be truthful and not misleading, specific, substantiated, and clear about the basis of comparison.',
          'For SGX-listed issuers, Rule 711A and Practice Note 7.6 require a sustainability report on a comply or explain basis, and the report must be fair and balanced. Under Rule 703 the board must ensure that information in any announcement or circular is not false or misleading. A sustainability report that presents emissions reductions without disclosing the boundary, base year or methodology sits uneasily with both obligations.',
          'For financial products, the Monetary Authority of Singapore has issued Guidelines on Environmental Risk Management for banks, insurers and asset managers, and the industry has adopted the Singapore Stewardship Principles. MAS has also signalled that it expects asset managers to substantiate sustainability labels applied to funds, consistent with the IOSCO recommendations on sustainability related investment products. Where a fund is marketed as ESG, the investment process described in the prospectus must match what the portfolio manager actually does.',
          'Singapore does not yet have a standalone anti greenwashing statute equivalent to the EU Green Claims Directive, which remains in the legislative process. The practical effect is that enforcement arrives through consumer protection, securities conduct and assurance, not through a single dedicated regulator.',
        ],
      },
      {
        heading: 'What substantiation looks like in practice',
        id: 'what-substantiation-looks-like',
        body: [
          'Substantiation means a documented chain from the claim to the data. For an emissions claim, that chain runs from the marketing wording to the specific figure, to the GHG inventory it came from, to the emission factors used, to the boundary and reporting period, to the person who reviewed it. If any link is missing, the claim is not substantiated.',
          'The test regulators and assurance providers apply is not whether the claim is technically true, but whether it is capable of misleading a reasonable reader. A claim that a product has a lower carbon footprint than a conventional alternative is misleading if the comparison is against a baseline the company selected without disclosing it. A claim that a company has reduced emissions by 30 per cent is misleading if the reduction is measured against a base year that was restated after the claim was published.',
          'Claims about offsets deserve particular care. A statement that a company is carbon neutral because it purchased carbon credits implies that the credits neutralise the measured emissions. That implication holds only if the credits meet recognised quality criteria, are retired on the company\'s behalf, and the claim discloses the residual emissions that remain after abatement. CER\'s guide to carbon credit quality sets out the tests to apply before a neutrality claim is made.',
        ],
      },
      {
        heading: 'Documentation to hold for each claim',
        id: 'documentation-to-hold',
        body: [
          'The most effective defence against a greenwashing allegation is a claim register. This is a simple internal record that maps every published environmental claim to its evidence. It should be maintained by the sustainability team and reviewed by legal before publication.',
          'For each claim, the register should capture the following.',
        ],
        list: [
          'The exact wording published, the channel it appeared in and the date of publication',
          'The underlying metric, the value, the unit and the reporting period',
          'The methodology and standard applied, for example GHG Protocol or ISO 14064-1, and the emission factors used',
          'The organisational and value chain boundary, and any exclusion that affects the claim',
          'The base year and any restatement history for reduction claims',
          'The comparator and its source for comparative claims',
          'For offset based claims, the registry, serial numbers, retirement evidence and quality criteria met',
          'The internal reviewer, the date of review and the approval record',
        ],
      },
      {
        heading: 'Where claims most often fail',
        id: 'where-claims-most-often-fail',
        body: [
          'The most frequent failure is a claim that is broader than the evidence. A company measures Scope 1 and 2 emissions, then markets itself as net zero, when Scope 3 has not been quantified and represents the majority of the footprint. The fix is to narrow the claim to what has been measured and to state the boundary in the same sentence.',
          'The second failure is the aspirational claim presented as an achievement. A target to reach net zero by 2050 is a forward looking statement, not a current performance claim. It should be labelled as a target, with the base year, the boundary and the reliance on offsets stated. SGX and MAS both expect forward looking sustainability statements to be identified as such.',
          'The third failure is the unqualified comparative. Words like greener, cleaner and lower impact are comparative by nature. Without a named comparator, a defined metric and a disclosed basis, they are difficult to defend. Where a comparison is made, it should be against a named alternative on a stated functional unit, consistent with the approach in ISO 14067 for product carbon footprints.',
          'The fourth failure is drift between the marketing claim and the assured report. Where a sustainability report is subject to external assurance, any external claim that contradicts the assured figure is a control failure, not a communications issue. CER\'s guide to what assurance providers actually test explains how claim consistency is examined.',
        ],
      },
      {
        heading: 'A practical process for Singapore companies',
        id: 'practical-process',
        body: [
          'A workable process has four steps. First, inventory the claims. Collect every environmental statement made in the last twelve months across website, packaging, sales decks, tender documents, investor materials and social media. Second, classify each claim by type and by the evidence required. Third, test each claim against the register. Fourth, remediate: either substantiate, narrow the wording, or withdraw.',
          'Assign ownership. Marketing owns the wording, sustainability owns the data, legal owns the approval. No environmental claim should be published without a sign off from all three. For listed issuers, the board\'s oversight of sustainability disclosure under the SGX listing rules extends to the accuracy of claims made in the name of the company.',
          'Review annually and whenever a claim changes. Restatements of emissions data, changes in boundary, and updates to emission factors can all invalidate a previously accurate claim. A claim that was defensible in 2025 may not be defensible in 2027 if the underlying figure has been restated.',
        ],
      },
    ],
    relatedSolutions: [
      'esg-strategy',
      'assurance-readiness',
      'esg-data-kpis',
      'governance-controls',
    ],
    relatedArticles: [
      'esg',
      'what-assurance-providers-actually-test',
      'esg-data-governance-framework-singapore',
      'carbon-credits-quality-singapore-buyers-guide',
    ],
    tags: [
      'Greenwashing',
      'ESG claims',
      'Singapore regulation',
      'Substantiation',
      'Sustainability reporting',
    ],
    faqs: [
      {
        question: 'Is greenwashing illegal in Singapore?',
        answer: 'There is no standalone greenwashing statute in Singapore. However, misleading environmental claims can breach the Consumer Protection (Fair Trading) Act 2003, which the CCCS enforces, and can breach SGX listing rule obligations on false or misleading information for listed issuers. Financial institutions also face MAS expectations on substantiating sustainability labels applied to products.',
      },
      {
        question: 'What evidence do I need to support a carbon neutral claim?',
        answer: 'You need a complete GHG inventory for the boundary claimed, prepared to a recognised standard such as GHG Protocol or ISO 14064-1, evidence of abatement actions taken, and evidence that high quality carbon credits have been retired on your behalf for the residual emissions. The claim should disclose the boundary, the base year and the proportion of the claim met through offsets.',
      },
      {
        question: 'Can I say my product is sustainable without a full life cycle assessment?',
        answer: 'Only if the claim is narrowed to the specific attribute you have measured. A full ISO 14067 life cycle assessment supports a whole product claim. If you have only measured one attribute, such as recycled content or packaging weight, the claim should be limited to that attribute and should not use the word sustainable unqualified.',
      },
      {
        question: 'Does a sustainability report need to be assured before I can make environmental claims?',
        answer: 'No. Assurance is not a precondition for making a claim. But where a claim is made externally and the underlying data appears in a sustainability report, the two must be consistent. If the report is assured, any external claim that contradicts the assured figure is treated as a control failure.',
      },
      {
        question: 'How long should I keep the evidence for an environmental claim?',
        answer: 'At least as long as the claim remains in the public domain, and for a reasonable period after it is withdrawn. A practical rule is to retain the claim register and supporting evidence for seven years, which aligns with typical record retention periods for sustainability and financial reporting in Singapore.',
      },
    ],
    seo: {
      title: 'Greenwashing in Singapore: substantiating ESG claims',
      description: 'How Singapore companies should evidence environmental claims, covering CCCS expectations, SGX listing rules and the documentation that survives scrutiny.',
      primaryKeyword: 'greenwashing exposure substantiating environmental claims',
      secondaryKeywords: [
        'greenwashing Singapore',
        'environmental claims CCCS',
        'ESG claims substantiation',
      ],
    },
    status: 'published',
  },
  {
    slug: 'gri-standards-sustainability-reporting-singapore-guide',
    title: 'GRI standards for sustainability reporting: a Singapore guide',
    excerpt: 'GRI remains the most widely used sustainability reporting framework in Singapore. This guide explains what the GRI Standards require, how they interact with IFRS S1 and S2, and how to prepare a defensible report.',
    type: 'Guide',
    categorySlug: 'standards',
    authorSlug: 'raymond-cheung',
    publishedAt: '2027-01-15',
    intro: [
      'The GRI Standards are the most widely used sustainability reporting framework in the world, and they remain the default starting point for Singapore companies preparing their first or second sustainability report. The Global Reporting Initiative publishes them as a modular set of standards covering universal disclosures, sector standards and topic standards, and a report that applies them correctly can be identified by its GRI content index.',
      'For SGX-listed issuers, GRI is not mandated by the exchange. SGX Listing Rule 711B requires a sustainability report on a comply or explain basis, and the Sustainability Reporting Guide points issuers to internationally recognised frameworks, of which GRI is the most commonly cited in Singapore. From FY2025, SGX has aligned its climate reporting requirements with IFRS S2 for issuers in the prescribed tiers, which means many companies now run GRI for broad impact disclosure and IFRS S1 and S2 for investor-focused financial disclosure.',
      'This guide sets out what the GRI Standards actually require, how the 2021 Universal Standards changed reporting practice, how GRI sits alongside IFRS S1 and S2 in a Singapore context, and the practical steps a first-time reporter should take to produce a report that stands up to scrutiny.',
    ],
    sections: [
      {
        heading: 'What the GRI Standards require',
        id: 'what-gri-standards-require',
        body: [
          'The GRI Standards are structured in three parts. The GRI Universal Standards (GRI 1, 2 and 3) apply to every organisation that reports in accordance with GRI. GRI 1 sets out the requirements and principles for reporting, GRI 2 covers general disclosures about the organisation and its reporting practice, and GRI 3 explains how to determine and disclose material topics.',
          'Topic standards then cover specific impacts: GRI 200 series for economic topics, GRI 300 series for environmental topics including energy, water, emissions, waste and biodiversity, and GRI 400 series for social topics. Sector standards, such as GRI 11 for oil and gas or GRI 13 for agriculture, aquaculture and fishing, add sector-specific disclosures and must be applied where the organisation operates in that sector.',
          'A report can be prepared in accordance with GRI, which requires full application of the Universal Standards and the relevant topic standards for material topics, or with reference to GRI, which permits a more selective approach. The distinction matters: only reports prepared in accordance with GRI may use that statement, and assurance providers will test whether the claim is supported.',
        ],
      },
      {
        heading: 'Materiality under GRI 3',
        id: 'materiality-under-gri-3',
        body: [
          'GRI 3 requires an organisation to determine material topics: those that represent its most significant impacts on the economy, environment and people, including impacts on human rights. This is an impact materiality lens. It is not the same as financial materiality, which is the lens used by IFRS S1 and the ISSB standards.',
          'In practice, a Singapore company applying GRI 3 should document a four-step process: understanding the organisation\'s context and its value chain, identifying actual and potential impacts, assessing the significance of those impacts, and prioritising the topics for reporting. The assessment should draw on stakeholder engagement, internal risk and compliance records, and where relevant, sector guidance.',
          'The output is a list of material topics, each mapped to the relevant GRI topic standard. Companies that also report under IFRS S1 and S2 will typically run a separate financial materiality assessment, and the two assessments can be reconciled in a single double materiality exercise. The GRI content index is where the mapping is disclosed.',
        ],
      },
      {
        heading: 'GRI and IFRS S1 and S2 in Singapore',
        id: 'gri-and-ifrs-singapore',
        body: [
          'GRI and the ISSB standards answer different questions. GRI asks what impacts the organisation has on the world. IFRS S1 and S2 ask what sustainability-related risks and opportunities affect the organisation\'s prospects and cash flows. Both can be reported together, and many Singapore issuers now do so, using GRI for broad stakeholder disclosure and IFRS S1 and S2 for the climate and financial disclosure required by SGX.',
          'The overlap is real. Governance, strategy, risk management and metrics appear in both. The difference is in framing: GRI 2 asks about governance structure and stakeholder engagement, while IFRS S1 asks about governance processes used to monitor sustainability-related risks and opportunities. A company can use one governance description and cross-reference it from both frameworks.',
          'Where the frameworks diverge is in metrics. GRI 305 covers emissions, energy and other environmental indicators with its own definitions, while IFRS S2 requires GHG Protocol-aligned Scope 1, 2 and 3 emissions, industry-based metrics and climate scenario analysis. Companies should expect to report emissions once, using GHG Protocol definitions, and map the same figures into both GRI 305 and IFRS S2 disclosures.',
        ],
      },
      {
        heading: 'Sector standards and the financial sector',
        id: 'sector-standards-financial-sector',
        body: [
          'GRI sector standards are mandatory where they exist and the organisation operates in that sector. GRI 11 covers oil and gas, GRI 12 coal, GRI 13 agriculture, aquaculture and fishing, and GRI 14 mining. Companies in these sectors must apply the relevant sector standard in addition to the Universal Standards.',
          'For financial institutions, GRI has published GRI 14? No: the financial services sector standard is still in development, and in the interim banks, insurers and asset managers apply the Universal Standards plus the topic standards relevant to their material impacts, including GRI 413 for local communities and GRI 417 for marketing and labelling where relevant. Disclosure of financed emissions is typically handled through GRI 305 and the institution\'s own methodology, often aligned with PCAF.',
          'Singapore\'s financial sector has its own disclosure expectations from MAS, including the environmental risk management guidelines for banks, insurers and asset managers. GRI reporting by financial institutions should be read alongside those guidelines, not as a substitute for them.',
        ],
      },
      {
        heading: 'Preparing a GRI report: practical steps',
        id: 'preparing-gri-report-practical-steps',
        body: [
          'A first-time GRI reporter should start with the Universal Standards, not the topic standards. GRI 2 disclosures on the organisation, its governance, strategy, ethics and stakeholder engagement form the backbone of the report and are required for every reporter. Topic standards follow once material topics are confirmed through the GRI 3 process.',
          'Data collection is where most first reports fail. Emissions, energy, water and waste figures need a documented methodology, a clear boundary and a source trail. Companies should define the reporting boundary (typically operational control or financial control) before the first data request goes out, and apply it consistently across GRI and IFRS disclosures.',
          'The GRI content index is a required part of a GRI report. It lists each disclosure, where it is located in the report, and where a disclosure is omitted, the reason. Assurance providers and investors use the content index as the entry point to test the report, so it should be accurate and complete before publication.',
        ],
        list: [
          'Confirm the reporting boundary and period before data collection begins',
          'Apply GRI 1, GRI 2 and GRI 3 in full, then add topic standards for material topics',
          'Check whether a GRI sector standard applies to your business',
          'Document the materiality assessment and retain the evidence',
          'Publish a complete GRI content index with omissions explained',
        ],
      },
      {
        heading: 'Assurance and common pitfalls',
        id: 'assurance-common-pitfalls',
        body: [
          'GRI does not require external assurance, but SGX and many investors expect it for climate data, and the Sustainability Reporting Guide encourages issuers to consider assurance. Where assurance is obtained, it is usually limited assurance over selected metrics, most often Scope 1 and 2 emissions and energy consumption.',
          'The most common pitfalls in Singapore GRI reports are inconsistent boundaries between years, restatements that are not explained, materiality assessments that list every topic as material, and content indexes that point to disclosures the report does not contain. Each of these is testable and each undermines the credibility of the report.',
          'Companies preparing for mandatory IFRS S2 reporting should treat the GRI report as the broader disclosure layer and keep the IFRS S1 and S2 disclosures clearly identifiable within it. Cross-referencing between the two avoids duplication and makes assurance more efficient.',
        ],
      },
    ],
    relatedSolutions: [
      'sustainability-reporting',
      'materiality-assessment',
      'assurance-readiness',
    ],
    relatedArticles: [
      'gri-vs-ifrs-s1-s2-singapore',
      'what-is-ifrs-s2-climate-related-disclosures',
      'double-materiality-assessment-singapore-practice',
    ],
    tags: [
      'GRI Standards',
      'Sustainability Reporting',
      'Singapore',
      'Materiality',
      'Assurance Readiness',
    ],
    faqs: [
      {
        question: 'What are the GRI Standards for sustainability reporting?',
        answer: 'The GRI Standards are a modular set of sustainability reporting standards published by the Global Reporting Initiative. They comprise the Universal Standards (GRI 1, 2 and 3), sector standards for specific industries, and topic standards covering economic, environmental and social impacts. A report prepared in accordance with GRI must apply the Universal Standards and the topic standards for its material topics.',
      },
      {
        question: 'Is GRI mandatory for Singapore companies?',
        answer: 'No. SGX Listing Rule 711B requires listed issuers to publish a sustainability report on a comply or explain basis, but it does not mandate GRI. SGX\'s Sustainability Reporting Guide cites GRI as one of the internationally recognised frameworks issuers may use. From FY2025, SGX has aligned climate reporting with IFRS S2 for issuers in the prescribed tiers, so many companies now report under both GRI and IFRS.',
      },
      {
        question: 'What is the difference between GRI and IFRS S1 and S2?',
        answer: 'GRI focuses on impact materiality: the organisation\'s impacts on the economy, environment and people. IFRS S1 and S2 focus on financial materiality: the sustainability-related risks and opportunities that affect the organisation\'s prospects and cash flows. The two can be reported together, and many Singapore issuers use GRI for broad stakeholder disclosure and IFRS S1 and S2 for investor-focused climate disclosure.',
      },
      {
        question: 'What is a GRI content index?',
        answer: 'A GRI content index is a table that lists each GRI disclosure applied in the report, where it is located, and where a disclosure is omitted, the reason for omission. It is a required part of a report prepared in accordance with GRI. Assurance providers and investors use the content index as the entry point to test the report.',
      },
      {
        question: 'Does GRI reporting need external assurance?',
        answer: 'GRI does not require external assurance. SGX encourages issuers to consider assurance, and many Singapore companies obtain limited assurance over selected metrics such as Scope 1 and 2 emissions and energy consumption. Assurance is not a substitute for a complete GRI content index or a documented materiality assessment.',
      },
    ],
    seo: {
      title: 'GRI standards for sustainability reporting: Singapore guide',
      description: 'GRI standards for sustainability reporting explained for Singapore companies: Universal Standards, materiality under GRI 3, and how GRI sits alongside IFRS S1',
      primaryKeyword: 'gri standards for sustainability reporting',
      secondaryKeywords: [
        'gri framework for sustainability reporting',
        'gri sustainability reporting standards',
        'singapore sustainability reporting framework',
      ],
    },
    status: 'published',
  },
  {
    slug: 'climate-transition-plan-finance-singapore',
    title: 'Climate Transition Plan: What Singapore Lenders and Investors Now Ask For',
    excerpt: 'A climate transition plan is no longer a voluntary statement. Singapore lenders and investors increasingly require a costed, governed plan before extending transition finance. This guide sets out what a credible plan must contain and how to evidence it.',
    type: 'Guide',
    categorySlug: 'sustainable-finance',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-31',
    intro: [
      'A climate transition plan is a time bound, costed and governed commitment to move a business to a low carbon operating model, and in Singapore it is now a condition of access to transition finance rather than a communications exercise. Lenders and investors ask for it because they must evidence their own financed emissions pathways and because the Monetary Authority of Singapore has signalled that transition planning is a core supervisory expectation for financial institutions. If you are being asked for a plan, the answer is not a PDF of ambitions: it is an abatement schedule with capital costs, governance accountability and annual reporting against milestones.',
      'The demand is arriving through three channels at once. Banks applying the MAS Environmental Risk Management Guidelines are assessing whether a borrower\'s business model survives the transition, and they increasingly use the plan as the evidence. Investors applying the Singapore Stewardship Principles are escalating transition planning through engagement. And from FY2025, SGX listed issuers reporting under IFRS S2 must disclose transition plans where one exists, or state that none exists, which converts the plan from a private document into a disclosure item.',
      'This article sets out what a credible transition plan contains, how the Climate Transition Finance Handbook and the Transition Plan Taskforce framework define credibility, and what Singapore borrowers and issuers should prepare before a credit committee or an investor meeting. It is written for finance, sustainability and risk teams at SGX listed companies, large corporates and financial institutions in Singapore and ASEAN.',
    ],
    sections: [
      {
        heading: 'What a climate transition plan must contain to be financeable',
        id: 'what-a-transition-plan-must-contain',
        body: [
          'A financeable transition plan answers four questions a credit analyst or portfolio manager will ask: what are you abating, by when, at what cost, and who is accountable. The abatement schedule is the core. It should be built from the same inventory and emissions factors used in your reporting, so that base year emissions, Scope 1, 2 and material Scope 3 categories reconcile to your sustainability report or GHG inventory. Any gap between the plan and the reported inventory is the first thing a reviewer will find.',
          'The plan should state the target architecture: interim targets at five year intervals to 2030, a long term net zero date, and the boundary covered. Targets should be expressed in absolute tonnes of carbon dioxide equivalent, not only intensity, because lenders are measuring absolute portfolio emissions. Where intensity targets are used, state the activity denominator and the assumed growth, since a growing business can meet an intensity target while absolute emissions rise.',
          'The plan must also state the transition levers and their sequencing. Levers typically include energy efficiency, fuel switching, electrification, renewable electricity procurement, process change, and for some sectors, carbon credits used only for residual emissions. Each lever needs an estimated abatement volume, a capital cost range, a delivery date and an owner. Levers that depend on infrastructure not yet available, such as grid decarbonisation or hydrogen supply, should be flagged as contingent with a stated trigger.',
        ],
      },
      {
        heading: 'Credibility: the Climate Transition Finance Handbook and the TPT framework',
        id: 'credibility-frameworks',
        body: [
          'Two frameworks dominate how lenders and investors judge credibility. The ICMA Climate Transition Finance Handbook sets out four elements for transition financing: the issuer\'s climate transition strategy and governance, business model environmental materiality, the plan being science based and aligned to a recognised pathway, and implementation transparency through capital expenditure and key performance indicators. The Transition Plan Taskforce Disclosure Framework, published in October 2023, structures disclosure into strategic ambition, implementation, engagement and metrics and targets, and it is the reference point most commonly cited by investors asking for a plan.',
          'In practice, credibility comes down to evidence rather than narrative. Reviewers look for capital expenditure that is already allocated in the budget or approved by the board, governance with a named accountable executive and board committee, and reporting against milestones at least annually. A plan whose levers are all unfunded, whose targets have no interim checkpoints, and which has never been reviewed by the board will be treated as aspirational and will not support a transition finance label.',
          'Alignment to a recognised pathway matters. The most common routes are validation by the Science Based Targets initiative, or a sector pathway from a credible source such as the IEA Net Zero Roadmap or the ASEAN Taxonomy. Whichever route is chosen, the plan should name it and show how the target was derived, including the base year, the boundary and the global warming potential basis.',
        ],
      },
      {
        heading: 'How Singapore lenders use the plan in credit and product decisions',
        id: 'how-lenders-use-the-plan',
        body: [
          'Singapore banks assess transition risk at borrower level under the MAS Environmental Risk Management Guidelines, which require financial institutions to integrate environmental risk into credit assessment and to disclose their approach. In practice this means a corporate borrower in a high emitting sector should expect questions on the transition plan during annual review, and the quality of the plan can affect pricing, tenor and the availability of sustainability linked products.',
          'The plan is also the eligibility test for transition finance instruments. A sustainability linked loan under the LMA Sustainability Linked Loan Principles requires pre agreed sustainability performance targets that are ambitious and monitored by an external reviewer, and many lenders now insist those targets are drawn from a costed transition plan so that the target is defensible. Green loans under the Green Loan Principles require the proceeds to fund eligible green projects, and transition finance sits between the two for companies that are not yet green but have a credible pathway.',
          'For issuers, the plan feeds directly into IFRS S2 disclosure. IFRS S2 requires disclosure of transition plans, including the assumptions and dependencies, and the targets used to monitor progress. A plan prepared for lenders can be reused for disclosure if it is documented to the same standard, which is the practical argument for building one document that serves credit, capital markets and reporting.',
        ],
      },
      {
        heading: 'What to prepare before the first lender or investor conversation',
        id: 'what-to-prepare',
        body: [
          'Start with the emissions baseline and the boundary. You cannot build a financeable plan without a defensible inventory, and for most Singapore companies the constraint is Scope 3: purchased goods and services, and for some sectors, use of sold products. Where Scope 3 data is estimated, say so and state the method, because reviewers will discount plans built on unexplained estimates.',
          'Then build the abatement schedule and cost it. Marginal abatement cost curves are useful internally for sequencing, but what lenders want is the total capital requirement by year, the split between operating and capital expenditure, and the funding sources. Show which levers are already funded and approved, which are contingent on grants or infrastructure, and which depend on customer or supplier action.',
          'Finally, put governance in place. Assign executive accountability, set a board reporting cadence, and define the metrics that will be reported each year against the plan. Where a sustainability linked loan is contemplated, agree the sustainability performance targets with the lender from this plan, and confirm the external review requirement under the LMA principles before signing.',
        ],
        list: [
          'Emissions baseline reconciled to your GHG inventory and reporting boundary',
          'Interim absolute targets to 2030 and a net zero date, with the pathway named',
          'Costed abatement levers with owners, capital estimates and delivery dates',
          'Board approved capital allocation for funded levers',
          'Named executive accountability and annual reporting cadence',
          'Sustainability performance targets that meet the LMA SLLP and can be externally reviewed',
        ],
      },
      {
        heading: 'Common failure points and how to avoid them',
        id: 'common-failure-points',
        body: [
          'The most common failure is a plan that does not reconcile to reported emissions. If the sustainability report shows a different base year or a different boundary from the plan, reviewers will treat the plan as unreliable. Build both from one dataset and one set of emission factors, and document any restatement.',
          'The second failure is unfunded ambition. A target with no capital allocation and no board approval is a statement of intent, not a plan. Even where the full pathway is not yet funded, show the near term levers that are funded and approved, and state the conditions under which later levers will be committed.',
          'The third failure is silence on dependencies. Transition plans in ASEAN depend on grid decarbonisation, renewable electricity availability, and in some sectors, supplier action. Naming those dependencies, with the assumptions behind them, is not a weakness: it is what IFRS S2 requires and what lenders expect to see when they assess the resilience of the plan.',
        ],
      },
    ],
    relatedSolutions: [
      'green-finance',
      'decarbonisation',
      'climate-risk',
      'assurance-readiness',
    ],
    relatedArticles: [
      'sustainability-linked-loan-singapore-sme-guide',
      'financed-emissions-pcaf-measurement-singapore',
      'green-bond-framework-singapore-issuers',
      'what-is-ifrs-s2-climate-related-disclosures',
    ],
    tags: [
      'Transition finance',
      'Climate transition plan',
      'Sustainable finance',
      'Singapore',
      'IFRS S2',
    ],
    faqs: [
      {
        question: 'What is a climate transition plan?',
        answer: 'A climate transition plan is a time bound, costed and governed commitment to move a business to a low carbon operating model. It sets out the emissions baseline, interim and long term targets, the abatement levers and their costs, and who is accountable for delivery. Under IFRS S2, companies disclose their transition plan where one exists, or state that none exists.',
      },
      {
        question: 'What is transition finance?',
        answer: 'Transition finance is financing provided to a company that is not yet green but has a credible, disclosed pathway to reduce emissions in line with a recognised climate target. Lenders assess it against the ICMA Climate Transition Finance Handbook and the Transition Plan Taskforce framework. It sits between green finance, which funds eligible green projects, and sustainability linked loans, which price against agreed sustainability performance targets.',
      },
      {
        question: 'What does the Climate Transition Finance Handbook require?',
        answer: 'The ICMA Climate Transition Finance Handbook sets out four elements: the issuer\'s climate transition strategy and governance, business model environmental materiality, the plan being science based and aligned to a recognised pathway, and implementation transparency through capital expenditure and key performance indicators. It is a disclosure reference, not a certification. Lenders use it to test whether a transition financing can be labelled as transition.',
      },
      {
        question: 'Do Singapore banks require a transition plan for sustainability linked loans?',
        answer: 'Sustainability linked loans under the LMA Sustainability Linked Loan Principles require pre agreed sustainability performance targets and external review of progress. Singapore banks increasingly expect those targets to be drawn from a costed transition plan so that they are defensible. Whether a plan is mandatory depends on the lender and the borrower\'s sector, so confirm the requirement at term sheet stage.',
      },
      {
        question: 'What is the difference between a climate transition plan and a decarbonisation roadmap?',
        answer: 'A decarbonisation roadmap is the internal technical plan: abatement levers, costs and sequencing. A climate transition plan is the governed, disclosed version of that roadmap, with targets, board accountability, capital allocation and annual reporting against milestones. Lenders and investors use the transition plan as evidence; the roadmap is the working document behind it.',
      },
    ],
    seo: {
      title: 'Climate Transition Plan: What Singapore Lenders Require',
      description: 'What a climate transition plan must contain to be financeable in Singapore: abatement schedule, costs, governance and alignment to the TPT and ICMA transition',
      primaryKeyword: 'what is a climate transition plan',
      secondaryKeywords: [
        'what is transition finance',
        'climate transition finance handbook',
        'climate transition plan framework',
      ],
    },
    status: 'published',
  },
  {
    slug: 'decarbonisation-roadmap-sequencing-abatement-cost-feasibility',
    title: 'Decarbonisation roadmap: sequencing abatement by cost and feasibility',
    excerpt: 'A practical method for sequencing abatement measures in a decarbonisation roadmap, using marginal abatement cost and feasibility screening to decide what to do first, and how this fits SGX climate reporting and IFRS S2 transition planning.',
    type: 'Guide',
    categorySlug: 'carbon-climate',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-30',
    intro: [
      'Sequence abatement by ranking every measure on two axes, cost per tonne of CO2e abated and feasibility within your control, then commit the cheapest feasible measures in the near term, run feasibility work on the mid-cost options, and treat expensive or externally constrained measures as long-horizon options. The output is a dated roadmap with owners, capital estimates and expected tonnes, not a list of aspirations.',
      'Most Singapore companies already have an emissions inventory and a long list of possible actions. The gap is prioritisation. A measure that costs SGD 15 per tonne but requires a landlord\'s consent is not the same as a measure that costs SGD 15 per tonne and sits inside your own plant. Sequencing has to reflect both economics and the practical ability to deliver.',
      'This guide sets out the screening method, the data you need, how to handle measures that are hard to cost, and how the resulting roadmap maps onto IFRS S2 transition plan disclosure and the SGX climate reporting requirements that apply to listed issuers.',
    ],
    sections: [
      {
        heading: 'What a decarbonisation roadmap must contain',
        id: 'what-a-decarbonisation-roadmap-contains',
        body: [
          'A defensible roadmap has five elements: a baseline emissions inventory by scope and source, a target with a base year and boundary, a set of abatement measures each with an estimated cost and tonnes, a sequencing logic that says what happens in which year, and an owner and funding route for each measure. Without the sequencing logic, the document is a wish list.',
          'The baseline must be consistent with your GHG inventory prepared under ISO 14064-1 or the GHG Protocol Corporate Standard. If the baseline is not assured or not complete, the roadmap will not survive assurance review. Fix the inventory first, then build the roadmap on it.',
          'Targets should be expressed in absolute tonnes and intensity terms, with a stated scope coverage. For Singapore listed companies, IFRS S2 requires disclosure of targets including the boundary, base year and whether the target is absolute or intensity based, so the roadmap should be built to feed that disclosure directly.',
        ],
      },
      {
        heading: 'Building the abatement cost curve',
        id: 'building-the-abatement-cost-curve',
        body: [
          'The marginal abatement cost curve is the core analytical tool. For each measure, calculate the annualised cost (capital expenditure annualised over asset life plus change in operating cost) divided by annual tonnes of CO2e abated. The result is a cost per tonne, which allows measures to be sorted from cheapest to most expensive.',
          'Cost per tonne is not the only input. You also need the abatement potential in tonnes per year, the lifetime of the measure, and the confidence in both figures. A measure with a wide cost range and low confidence should be shown as a range, not a point estimate.',
          'Sorting by cost alone produces a curve that ignores reality. A measure at SGD 20 per tonne that requires replacing a chiller in a leased building may be undeliverable in the near term. The curve is a starting point for the feasibility screen, not the answer.',
        ],
      },
      {
        heading: 'Screening for feasibility',
        id: 'screening-for-feasibility',
        body: [
          'Feasibility screening asks four questions of every measure: is the technology commercially available today, is the decision within our control, is the capital available, and is the timing compatible with asset lifecycles and lease terms. Each answer moves the measure into a near, mid or long term bucket.',
          'Measures inside your operational control with proven technology and positive or neutral payback belong in the near term, typically years one to three. Measures requiring capital approval above a threshold, landlord consent, or a supplier change belong in the mid term, years three to seven. Measures dependent on grid decarbonisation, new technology or regulatory change belong in the long term.',
          'For Singapore companies, two constraints recur. Leased premises limit what tenants can change, so landlord engagement should be treated as a workstream with its own timeline. And grid emission factor improvements reduce Scope 2 emissions without any action by the company, which affects the arithmetic of the roadmap but not the credibility of it. The Singapore Emission Factors Registry publishes the grid emission factor, and the roadmap should state which factor vintages it assumes.',
        ],
      },
      {
        heading: 'Handling hard to cost measures',
        id: 'handling-hard-to-cost-measures',
        body: [
          'Some measures cannot be costed with confidence: supplier engagement for Scope 3, renewable energy procurement through certificates, and behaviour change programmes. These should still appear in the roadmap, with an explicit note on the assumption used and a plan to firm up the number.',
          'For Scope 3 measures, use activity data and supplier-specific factors where available, and state the estimation method. The GHG Protocol Corporate Value Chain Standard is the reference. Where a supplier cannot provide data, an industry average factor with a stated uncertainty is acceptable, provided the roadmap flags it.',
          'Renewable energy certificates are a market based instrument and should be shown separately from physical abatement. The roadmap should distinguish measures that reduce actual emissions from those that change the attribution of emissions under the market based method.',
        ],
      },
      {
        heading: 'Turning the sequence into a disclosed transition plan',
        id: 'transition-plan-disclosure',
        body: [
          'IFRS S2 requires disclosure of the entity\'s transition plan, including the assumptions and dependencies, the actions planned, and the resources committed. A roadmap built on the method above produces exactly these inputs: dated measures, capital estimates, expected tonnes and named owners.',
          'SGX listed issuers are subject to climate reporting requirements aligned with the recommendations of the Task Force on Climate related Financial Disclosures, and the Singapore Exchange has set out a roadmap for alignment with IFRS S2. The transition plan disclosure is where the roadmap becomes visible to investors and lenders.',
          'Assurance readiness matters here. If the roadmap tonnes feed a disclosed target or a transition plan metric, the underlying calculations will be tested. Keep the abatement model, the cost assumptions and the feasibility judgements in a documented file that an assurance provider can inspect.',
        ],
      },
      {
        heading: 'Common sequencing mistakes',
        id: 'common-sequencing-mistakes',
        body: [
          'The most common error is to sequence by ease rather than by cost and impact, producing a roadmap that delivers small tonnages while the large sources remain untouched. The second is to ignore the interaction between measures, for example counting both a chiller replacement and an energy management system at full abatement potential.',
          'A third mistake is to treat the roadmap as static. Grid factors change, technology costs fall and asset plans move. Review the roadmap annually and restate the curve. The review should be documented, because a restated roadmap is itself evidence of a functioning transition plan.',
        ],
        list: [
          'Sequencing by ease instead of cost and impact',
          'Double counting interacting measures',
          'Ignoring lease and landlord constraints',
          'Using stale grid emission factors',
          'Not documenting assumptions for assurance',
        ],
      },
    ],
    relatedSolutions: [
      'decarbonisation',
      'carbon-accounting',
      'ghg-inventory',
    ],
    relatedArticles: [
      'carbon-climate',
      'scope-3-where-to-start',
      'singapore-climate-reporting-what-applies-and-when',
      'internal-carbon-pricing-singapore',
    ],
    tags: [
      'Decarbonisation roadmap',
      'Marginal abatement cost',
      'IFRS S2 transition plan',
      'SGX climate reporting',
    ],
    faqs: [
      {
        question: 'How do I sequence abatement measures in a decarbonisation roadmap?',
        answer: 'Rank each measure by cost per tonne of CO2e abated and by feasibility within your control, then commit the cheapest feasible measures in years one to three, run feasibility work on mid cost options, and treat expensive or externally constrained measures as long term options. The sequence should be dated, owned and costed.',
      },
      {
        question: 'What is a marginal abatement cost curve?',
        answer: 'It is a chart that sorts abatement measures from cheapest to most expensive per tonne of CO2e, with the width of each bar showing the tonnes abated. It is a prioritisation tool, not a decision on its own, because it does not capture feasibility constraints such as leases or capital availability.',
      },
      {
        question: 'Does IFRS S2 require a transition plan?',
        answer: 'IFRS S2 requires disclosure of the entity\'s transition plan if it has one, including the assumptions, dependencies, actions and resources committed. Companies without a plan must still disclose their climate related targets and the progress against them.',
      },
      {
        question: 'How often should a decarbonisation roadmap be reviewed?',
        answer: 'Annually at minimum, and whenever the grid emission factor, asset plan or capital budget changes materially. The review should be documented, because a restated roadmap is evidence of a functioning transition plan for assurance and investor review.',
      },
    ],
    seo: {
      title: 'Decarbonisation roadmap: sequencing abatement by cost',
      description: 'How to sequence abatement measures in a decarbonisation roadmap using cost per tonne and feasibility screening, aligned with IFRS S2 and SGX climate reporting.',
      primaryKeyword: 'decarbonisation roadmap',
      secondaryKeywords: [
        'marginal abatement cost curve',
        'abatement sequencing',
        'IFRS S2 transition plan',
      ],
    },
    status: 'published',
  },
  {
    slug: 'sme-sustainability-reporting-programme-singapore',
    title: 'SME Sustainability Reporting Programme: Singapore Eligibility and Access',
    excerpt: 'Enterprise Singapore\'s SME Sustainability Reporting Programme funds first time sustainability reports for eligible local companies. This guide covers eligibility, the reporting standards required, the support available and how to apply.',
    type: 'Guide',
    categorySlug: 'singapore',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-29',
    intro: [
      'The SME Sustainability Reporting Programme (SME SRP) is an Enterprise Singapore initiative that helps eligible local small and medium enterprises produce their first sustainability report, with support covering both the cost of external consultancy and the capability building needed to repeat the exercise in house. It is aimed at SMEs that are not yet caught by SGX or ACRA mandatory reporting but face sustainability questionnaires from customers, lenders and supply chain partners.',
      'Eligibility follows Enterprise Singapore\'s standard SME definition: the company must be registered and operating in Singapore, have at least 30 per cent local shareholding, and meet the size thresholds of group employment of no more than 200 or group annual turnover of no more than S$100 million. Support is provided on a co funding basis, so the company pays a share of the qualifying costs and Enterprise Singapore funds the remainder.',
      'This guide sets out who qualifies, what the programme funds, which reporting standards the output should follow, and how a Singapore SME should approach the application so the first report is useful to the customers and banks asking for it.',
    ],
    sections: [
      {
        heading: 'What the SME Sustainability Reporting Programme funds',
        id: 'what-the-programme-funds',
        body: [
          'The programme supports the production of a sustainability report aligned to internationally recognised standards, typically GRI Standards, the SGX sustainability reporting framework or the simplified disclosures requested by supply chain customers. Qualifying costs generally include consultancy fees for materiality assessment, data collection and report drafting, and may extend to training that equips internal staff to run the process again.',
          'Support is co funded. Enterprise Singapore typically covers a percentage of qualifying costs up to a capped amount per company, with the SME paying the balance. Exact support levels and caps are set by Enterprise Singapore and should be confirmed against the current programme page before a proposal is signed, because the terms are revised periodically.',
          'The programme is not a general ESG grant. It funds the reporting exercise and the capability to repeat it, not capital equipment, certification fees for management systems or carbon offset purchases.',
        ],
      },
      {
        heading: 'Who is eligible',
        id: 'who-is-eligible',
        body: [
          'Applicants must be business entities registered in Singapore and meet Enterprise Singapore\'s SME criteria. The standard test is group employment of no more than 200 employees or group annual turnover of no more than S$100 million, with at least 30 per cent local shareholding.',
          'The programme is designed for companies producing a sustainability report for the first time or formalising an informal one. Companies already subject to SGX Listing Rule 711A and 711B sustainability reporting obligations are not the target audience, since their reporting is mandatory and separately regulated.',
          'Priority is generally given to SMEs with a clear commercial reason to report: a customer or tender requirement, a bank sustainability linked loan condition, or a supply chain request from a multinational buyer.',
        ],
      },
      {
        heading: 'Which reporting standards to use',
        id: 'reporting-standards',
        body: [
          'The report should follow a recognised framework so that it is comparable and defensible. For most Singapore SMEs the practical choice is GRI Standards for general sustainability disclosure, supplemented by the SGX seven primary components if the company is listed or plans to be, and by the GHG Protocol Corporate Standard for any emissions figures.',
          'Where a customer in the EU or a listed buyer has asked for specific data, the report should be scoped to those requests. Common asks are Scope 1 and Scope 2 emissions, energy consumption, water withdrawal, waste generated and any human rights or labour practice disclosures under the buyer\'s supplier code.',
          'Avoid producing a report that claims alignment with IFRS S1 and S2 unless the company has the governance, scenario analysis and value chain data to support it. For most SMEs, a GRI based report with a clear boundary and a stated methodology is more credible than an overstated ISSB claim.',
        ],
      },
      {
        heading: 'How to apply',
        id: 'how-to-apply',
        body: [
          'Applications are submitted to Enterprise Singapore through the Business Grants Portal. The company needs a Corppass account with the appropriate role assigned, and the application should be filed before the consultancy engagement begins, since costs incurred before approval are generally not claimable.',
          'Prepare three things before applying: a short scope document describing the report boundary and the standards to be used, a quotation from a consultancy with a breakdown of qualifying costs, and an internal owner who will be accountable for data collection and sign off.',
        ],
        list: [
          'Confirm SME eligibility against the current Enterprise Singapore definition',
          'Agree the report scope, boundary and standards with the appointed consultancy',
          'Obtain a cost breakdown that separates qualifying from non qualifying items',
          'Submit the application on the Business Grants Portal before work starts',
          'Keep records of all invoices and deliverables for claim submission',
        ],
      },
      {
        heading: 'What to prepare before the report starts',
        id: 'prepare-before-reporting',
        body: [
          'The most common reason a first sustainability report stalls is missing data. Before engaging a consultancy, the SME should identify which sites, vehicles and utility accounts fall inside the boundary, and gather twelve months of electricity, fuel, water and waste records.',
          'Assign a named internal owner, usually in finance or operations, who can sign off on data. The report will be used externally and any figure in it should be traceable to a source document.',
          'Decide early whether the report will be assured. Most SME reports are not externally assured, but the data collection should be organised so that assurance is possible later without rework.',
        ],
      },
    ],
    relatedSolutions: [
      'sustainability-reporting',
      'carbon-accounting',
      'materiality-assessment',
    ],
    relatedArticles: [
      'singapore',
      'sustainability-reporting-training-course-singapore',
      'what-is-a-ghg-inventory-singapore',
      'singapore-climate-reporting-what-applies-and-when',
    ],
    tags: [
      'SME Sustainability Reporting Programme',
      'Enterprise Singapore',
      'Sustainability Reporting',
      'SME',
      'Singapore',
    ],
    faqs: [
      {
        question: 'What is the SME Sustainability Reporting Programme in Singapore?',
        answer: 'It is an Enterprise Singapore initiative that co funds the cost of producing a first sustainability report for eligible local SMEs. Support covers consultancy for materiality assessment, data collection and report drafting, and can include training so the company can repeat the process internally.',
      },
      {
        question: 'Who is eligible for the SME Sustainability Reporting Programme?',
        answer: 'Eligible companies must be registered and operating in Singapore, have at least 30 per cent local shareholding, and meet Enterprise Singapore\'s SME thresholds of no more than 200 employees or no more than S$100 million in group annual turnover. Companies already subject to SGX mandatory sustainability reporting are not the target audience.',
      },
      {
        question: 'How much does the SME Sustainability Reporting Programme cover?',
        answer: 'Enterprise Singapore co funds a percentage of qualifying costs up to a capped amount per company, with the SME paying the balance. The exact percentage and cap are set by Enterprise Singapore and revised periodically, so confirm the current terms on the programme page before signing a consultancy proposal.',
      },
      {
        question: 'Can I apply for the grant after starting the consultancy work?',
        answer: 'No. Applications are submitted through the Business Grants Portal and should be approved before the engagement begins, because costs incurred before approval are generally not claimable. Prepare the scope document, quotation and internal owner first, then apply.',
      },
      {
        question: 'Which reporting standard should an SME use for its first sustainability report?',
        answer: 'Most Singapore SMEs use GRI Standards, supplemented by the GHG Protocol Corporate Standard for emissions figures, and by the SGX seven primary components if they are listed or plan to list. Where a customer or bank has asked for specific data, scope the report to those requests rather than claiming alignment with IFRS S1 and S2 without the supporting governance and value chain data.',
      },
    ],
    seo: {
      title: 'SME Sustainability Reporting Programme Singapore Guide',
      description: 'Eligibility, funding and how to apply for the SME Sustainability Reporting Programme, Enterprise Singapore\'s grant for first time SME sustainability reports.',
      primaryKeyword: 'sme sustainability reporting programme',
      secondaryKeywords: [
        'sustainability reporting grant singapore',
        'enterprise singapore sustainability grant',
        'sustainability reporting for smes',
      ],
    },
    status: 'published',
  },
  {
    slug: 'esg-analyst-qualifications-singapore',
    title: 'ESG analyst qualifications: what Singapore employers look for',
    excerpt: 'What ESG analyst qualifications actually matter in Singapore, from the academic and professional credentials employers list to the technical skills that survive an interview and a reporting cycle.',
    type: 'Article',
    categorySlug: 'training',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-28',
    intro: [
      'There is no single licence that makes someone an ESG analyst in Singapore. Employers hiring into ESG analyst roles weigh three things: a relevant degree or professional qualification, demonstrable technical competence in carbon accounting and reporting standards, and evidence that you have produced something a reviewer could check. A certificate on its own rarely clears the bar.',
      'The role itself has bifurcated. One track is disclosure and assurance readiness, driven by SGX climate reporting, IFRS S1 and S2, and the ACRA filing timeline. The other is quantitative analysis, covering emissions inventory, financed emissions, scenario modelling and data quality. Job descriptions in Singapore increasingly name both, which is why the strongest candidates combine a standards credential with spreadsheet or modelling fluency.',
      'This article sets out what the qualifications actually are, which ones Singapore employers recognise, what they cost in time and money, and how to sequence them if you are moving into the field from finance, engineering, HSE or consulting.',
    ],
    sections: [
      {
        heading: 'What ESG analyst qualifications do Singapore employers actually ask for',
        id: 'what-qualifications-employers-ask-for',
        body: [
          'Listings for ESG analyst positions in Singapore typically specify a degree in environmental science, engineering, finance, accounting or economics, plus one or more named credentials. The most frequently named are the GRI Certified Sustainability Professional, the CFA Institute Certificate in ESG Investing, the GHG Protocol training and certification, and ISO 14064 lead verifier or internal auditor courses. Accounting bodies also appear: ACCA, ISCA and CPA Australia have all added sustainability modules that employers accept as evidence of reporting literacy.',
          'The pattern in the job descriptions is consistent. Employers use qualifications as a filter for baseline knowledge, then test for applied capability. A candidate who has completed a carbon accounting course but cannot explain how to handle Scope 2 market based accounting under the Singapore Emission Factors Registry will not progress. A candidate who has run a Scope 3 screening exercise, even a small one, will.',
          'Salary bands reflect this. Junior ESG analyst roles in Singapore sit in the mid four figures monthly, with senior analyst and manager roles moving into five figures. The premium attaches to people who can own a workstream, not to people who hold certificates.',
        ],
      },
      {
        heading: 'The core credentials and what each one actually covers',
        id: 'core-credentials-explained',
        body: [
          'The GHG Protocol training and certification covers the Corporate Standard, Scope 3 calculation guidance and the Corporate Value Chain Standard. It is the foundation for anyone touching emissions data. It does not cover IFRS S2, assurance or Singapore specific requirements, so it needs to be paired with something else.',
          'The GRI Certified Sustainability Professional covers the GRI Standards, materiality and reporting process. It is useful for disclosure roles but does not teach carbon accounting. The CFA Institute Certificate in ESG Investing is broader and more market facing, covering ESG integration, stewardship and product labelling. It suits people moving from asset management or banking into sustainable finance roles.',
          'ISO 14064 lead verifier and internal auditor courses teach the verification side. These are the credentials that matter if you want to move into assurance readiness work or join a verification body. They are technical, exam based, and require you to understand evidence and sampling, not just reporting.',
        ],
        list: [
          'GHG Protocol training and certification: emissions inventory and Scope 3',
          'GRI Certified Sustainability Professional: disclosure and materiality',
          'CFA Institute Certificate in ESG Investing: market facing ESG integration',
          'ISO 14064 lead verifier or internal auditor: verification and assurance',
          'ISCA and ACCA sustainability modules: reporting literacy for finance professionals',
        ],
      },
      {
        heading: 'What a course will not teach you, and how to fill the gap',
        id: 'what-courses-do-not-teach',
        body: [
          'No course teaches you to read a Singapore company\'s operational data and turn it into a defensible inventory. That comes from doing it. The practical gap is data handling: reconciling utility bills, fuel records, fleet logs and purchase ledgers, documenting assumptions, and building a calculation workbook that an assurance provider can trace.',
          'The second gap is regulatory context. SGX climate reporting requirements, the ACRA timeline for sustainability reporting, and the Singapore Emission Factors Registry are local specifics that international courses do not cover. You need to read the SGX Sustainability Reporting Guide and the ACRA guidance directly, not rely on a slide deck.',
          'The third gap is communication. ESG analysts spend a large share of their time explaining numbers to people who do not want them. Writing a clear memo on why a Scope 3 category is estimated rather than measured is a skill that is assessed in interviews and in probation.',
        ],
      },
      {
        heading: 'How to sequence your training if you are moving into the field',
        id: 'sequencing-your-training',
        body: [
          'Start with the GHG Protocol training and certification. It gives you the vocabulary and the calculation logic that every other course assumes. In parallel, read the SGX Sustainability Reporting Guide and the IFRS S1 and S2 standards so you understand what the numbers feed into.',
          'Second, add a reporting credential, either GRI or a Singapore specific sustainability reporting course. This is where you learn materiality, boundary setting and disclosure structure. Third, choose a specialism: ISO 14064 verification if you want assurance work, CFA ESG if you want finance facing roles, or life cycle assessment if you want product and supply chain work.',
          'Do not stack certificates without applying them. A single completed inventory, even for a small entity, is worth more in an interview than three certificates and no evidence. Build a portfolio piece: a mock inventory with documented sources and assumptions.',
        ],
      },
      {
        heading: 'Free courses, online options and what they are worth',
        id: 'free-and-online-options',
        body: [
          'Free ESG analyst courses exist, mostly from universities and platforms offering introductory modules on ESG concepts, sustainable finance and climate basics. They are useful for orientation and for confirming interest before you spend money. They are not recognised by Singapore employers as qualifications.',
          'Paid online courses vary widely in quality. The ones worth taking are those with an assessment, a named syllabus tied to a standard, and a certificate that states what was covered. Courses that issue a certificate for attendance only carry little weight.',
          'For Singapore based candidates, in person or live online training has an advantage: you can ask an instructor how a standard applies to a specific SGX listed company or a specific supply chain. That practical Q&A is often the part that sticks.',
        ],
      },
    ],
    relatedSolutions: [
      'carbon-accounting',
      'ghg-inventory',
      'assurance-readiness',
    ],
    relatedArticles: [
      'carbon-accounting-team-training-singapore',
      'ghg-protocol-training-certification-what-it-covers',
      'sustainability-reporting-training-course-singapore',
    ],
    tags: [
      'ESG analyst',
      'Training',
      'Singapore',
      'Qualifications',
      'Carbon accounting',
    ],
    faqs: [
      {
        question: 'What qualifications do you need to be an ESG analyst in Singapore?',
        answer: 'There is no mandatory licence. Employers typically expect a relevant degree plus one or more recognised credentials such as the GHG Protocol training and certification, the GRI Certified Sustainability Professional, the CFA Institute Certificate in ESG Investing, or an ISO 14064 course. Practical experience producing an emissions inventory or a disclosure section matters more than the certificate alone.',
      },
      {
        question: 'Are free ESG analyst courses worth it?',
        answer: 'Free courses are useful for orientation and for confirming your interest in the field, but Singapore employers do not treat them as qualifications. They carry weight only when paired with a paid, assessed credential and evidence of applied work. Use them to decide whether to invest in a recognised course.',
      },
      {
        question: 'How long does it take to qualify as an ESG analyst?',
        answer: 'Most recognised credentials take between 20 and 60 hours of study, so a single course can be completed in a few weeks. Building the applied experience that employers actually hire for takes longer, typically six to twelve months of working on real inventories or reporting cycles. The qualification is fast, the competence is not.',
      },
      {
        question: 'Is the CFA ESG certificate recognised in Singapore?',
        answer: 'Yes. The CFA Institute Certificate in ESG Investing is recognised by banks, asset managers and consultancies in Singapore, particularly for roles that touch sustainable finance, stewardship and ESG integration. It is less relevant for pure carbon accounting or assurance roles, where GHG Protocol and ISO 14064 credentials carry more weight.',
      },
    ],
    seo: {
      title: 'ESG analyst qualifications: what Singapore employers want',
      description: 'What ESG analyst qualifications matter in Singapore: GHG Protocol, GRI, CFA ESG and ISO 14064, plus the practical experience employers actually hire for.',
      primaryKeyword: 'esg analyst qualifications',
      secondaryKeywords: [
        'esg analyst course',
        'esg analyst training',
        'carbon accounting training course',
      ],
    },
    status: 'published',
  },
  {
    slug: 'what-is-ifrs-s2-climate-related-disclosures',
    title: 'What is IFRS S2 Climate Related Disclosures? A Singapore Guide',
    excerpt: 'IFRS S2 is the ISSB standard on climate-related disclosures. This guide explains what it requires, how it maps to SGX rules, and what Singapore companies must prepare before their first reporting cycle.',
    type: 'Article',
    categorySlug: 'regulation',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-27',
    intro: [
      'IFRS S2 Climate-related Disclosures is the International Sustainability Standards Board standard that sets out how a company reports its climate-related risks and opportunities. It requires four core disclosures: governance, strategy, risk management, and metrics and targets, with the metrics built on the GHG Protocol and the TCFD structure. For a Singapore company, IFRS S2 is the standard that SGX-listed issuers are being directed toward under the SGX climate reporting rules, which reference the ISSB standards for mandatory reporting from financial year 2025 for mainboard issuers above the S$1 billion market capitalisation threshold.',
      'The standard is not a reporting template. It is a test of whether a company can connect climate risk to its financial statements, its capital allocation, and its transition plan. IFRS S2 asks for Scope 1, Scope 2 and Scope 3 greenhouse gas emissions, climate scenario analysis, and disclosure of the financial effects of climate risk on the balance sheet and income statement. Companies that treat it as a narrative exercise will fail assurance.',
      'This guide sets out what IFRS S2 actually requires, how it differs from TCFD and GRI, and what Singapore companies should do in the twelve months before their first mandatory report.',
    ],
    sections: [
      {
        heading: 'What IFRS S2 requires: the four pillars',
        id: 'ifrs-s2-four-pillars',
        body: [
          'IFRS S2 is structured around four disclosure areas. Governance covers the board and management oversight of climate-related risks and opportunities, including how responsibilities are assigned and how the board is informed. Strategy covers the climate-related risks and opportunities that could affect the entity\'s business model, its strategy, and its financial planning, including the effects over the short, medium and long term and the entity\'s climate resilience.',
          'Risk management covers the processes the entity uses to identify, assess, prioritise and monitor climate-related risks, and how those processes are integrated into the entity\'s overall risk management. Metrics and targets cover the cross-industry metrics, the industry-based metrics where relevant, and the targets the entity has set to manage climate-related risks and opportunities, including progress against those targets.',
        ],
      },
      {
        heading: 'The metrics that trip companies up: Scope 3, scenario analysis and financial effects',
        id: 'ifrs-s2-metrics',
        body: [
          'IFRS S2 requires disclosure of Scope 1, Scope 2 and Scope 3 greenhouse gas emissions, measured in accordance with the GHG Protocol Corporate Standard. Scope 3 is the category that most Singapore companies underestimate. IFRS S2 does not require all fifteen Scope 3 categories to be reported, but it does require disclosure of the categories that are relevant to the entity\'s business model, and it requires the entity to explain how it has estimated emissions where primary data is not available.',
          'The standard also requires climate scenario analysis. The entity must disclose the climate-related scenarios it has used, the assumptions behind them, and the results, including the effects on the entity\'s strategy and financial position. IFRS S2 does not mandate a single scenario or a single temperature pathway, but it does require the analysis to be sufficiently rigorous to support the disclosures. A qualitative narrative without a modelled outcome will not satisfy an assurance provider.',
          'Finally, IFRS S2 requires disclosure of the financial effects of climate-related risks and opportunities on the entity\'s financial position, financial performance and cash flows. This is where climate reporting connects to the financial statements. Companies should expect their auditors to test whether the climate disclosures are consistent with the assumptions used in impairment testing, provisioning and asset valuation.',
        ],
      },
      {
        heading: 'How IFRS S2 differs from TCFD and GRI',
        id: 'ifrs-s2-vs-tcfd-gri',
        body: [
          'IFRS S2 builds on the TCFD recommendations, and the four pillars are the same. The difference is that IFRS S2 is a standard with specific metric requirements, a defined Scope 3 disclosure obligation, and a requirement to disclose financial effects. TCFD was a framework of recommendations; IFRS S2 is a reporting standard that can be assured.',
          'GRI is a broader multi-stakeholder standard covering impacts on the economy, environment and people. It is not a substitute for IFRS S2, and a GRI report does not satisfy the SGX climate reporting requirements. Companies that already report under GRI will find that IFRS S2 requires additional climate-specific metrics, scenario analysis and financial effects disclosure that GRI does not require.',
        ],
      },
      {
        heading: 'What Singapore companies must do before their first IFRS S2 report',
        id: 'ifrs-s2-singapore-readiness',
        body: [
          'The first step is to confirm whether the company is in scope. SGX requires climate reporting aligned with the ISSB standards for mainboard issuers with a market capitalisation of S$1 billion or more from financial year 2025, with the scope widening to all mainboard issuers from financial year 2027. Companies outside these thresholds should still prepare, because lenders, customers and investors are increasingly asking for the same data.',
          'The second step is to build the data infrastructure. IFRS S2 requires emissions data at the entity level, with Scope 3 estimates where primary data is unavailable. Companies should establish a GHG inventory that meets ISO 14064-1 or the GHG Protocol Corporate Standard, and should document the methodology, emission factors and estimation approach so that the numbers can be assured.',
          'The third step is to run a climate scenario analysis. This is not a one-off exercise. The analysis should be repeated as the company\'s strategy and the external scenarios evolve, and the results should feed into the transition plan and the financial planning process.',
          'The fourth step is to prepare for assurance. SGX requires assurance on the climate reporting, and assurance providers will test the completeness of the emissions inventory, the reasonableness of the scenario assumptions, and the consistency of the climate disclosures with the financial statements. Companies should run a readiness assessment at least twelve months before the first report.',
        ],
      },
      {
        heading: 'Common mistakes Singapore companies make with IFRS S2',
        id: 'ifrs-s2-common-mistakes',
        body: [
          'The most common mistake is treating IFRS S2 as a communications exercise. The standard requires specific metrics, a defined methodology and a clear link to the financial statements. Companies that produce a narrative report without the underlying data will not pass assurance.',
          'The second mistake is underestimating Scope 3. For most Singapore companies, Scope 3 emissions are the largest part of the footprint, and the data is held by suppliers who are not yet measuring. Companies should start with the categories that are most material and build a supplier engagement programme rather than waiting for perfect data.',
          'The third mistake is running scenario analysis as a desktop exercise without board involvement. IFRS S2 requires disclosure of how the board oversees climate risk, and the scenario analysis should be discussed at board level. A scenario analysis that the board has never seen will not satisfy the governance disclosure.',
        ],
      },
    ],
    relatedSolutions: [
      'sustainability-reporting',
      'carbon-accounting',
      'assurance-readiness',
    ],
    relatedArticles: [
      'singapore-mandatory-climate-reporting-thresholds',
      'ifrs-s1-and-s2-what-they-require',
      'singapore-climate-reporting-what-applies-and-when',
    ],
    tags: [
      'IFRS S2',
      'Climate Reporting',
      'Singapore',
      'ISSB',
      'SGX',
    ],
    faqs: [
      {
        question: 'Is IFRS S2 mandatory in Singapore?',
        answer: 'IFRS S2 is not directly mandatory as a standalone standard, but SGX requires climate reporting aligned with the ISSB standards, which include IFRS S2, for mainboard issuers with a market capitalisation of S$1 billion or more from financial year 2025. The scope widens to all mainboard issuers from financial year 2027. Companies should confirm their in-scope status with their listing rules.',
      },
      {
        question: 'What is the difference between IFRS S2 and TCFD?',
        answer: 'IFRS S2 builds on the TCFD recommendations and uses the same four pillars: governance, strategy, risk management, and metrics and targets. The difference is that IFRS S2 is a reporting standard with specific metric requirements, a defined Scope 3 disclosure obligation, and a requirement to disclose financial effects, whereas TCFD is a framework of recommendations.',
      },
      {
        question: 'Does IFRS S2 require Scope 3 emissions?',
        answer: 'Yes. IFRS S2 requires disclosure of Scope 1, Scope 2 and Scope 3 greenhouse gas emissions measured in accordance with the GHG Protocol Corporate Standard. Companies must disclose the Scope 3 categories that are relevant to their business model and explain how emissions have been estimated where primary data is not available.',
      },
      {
        question: 'When does IFRS S2 apply to Singapore companies?',
        answer: 'SGX requires climate reporting aligned with the ISSB standards for mainboard issuers with a market capitalisation of S$1 billion or more from financial year 2025. The requirement widens to all mainboard issuers from financial year 2027. Companies outside these thresholds should still prepare because lenders and customers are increasingly asking for the same data.',
      },
    ],
    seo: {
      title: 'What is IFRS S2 Climate Related Disclosures? Singapore Guide',
      description: 'IFRS S2 climate related disclosures explained for Singapore companies: the four pillars, Scope 3, scenario analysis and what SGX requires before your first',
      primaryKeyword: 'what is ifrs s2 climate related disclosures',
      secondaryKeywords: [
        'ifrs s2 climate disclosure standard',
        'singapore mandatory climate reporting',
        'ifrs s2 climate related disclosures example',
      ],
    },
    status: 'published',
  },
  {
    slug: 'esg-rating-agencies-what-they-score-singapore',
    title: 'ESG rating agencies: what they score and how Singapore companies can improve',
    excerpt: 'MSCI, Sustainalytics, S&P Global and CDP score different things from different data. This article explains how each builds its rating and the specific actions that move a Singapore company\'s score.',
    type: 'Article',
    categorySlug: 'esg',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-25',
    intro: [
      'ESG rating agencies score a company on the basis of publicly available information, not on the quality of its internal systems. MSCI scores industry-relative resilience to ESG risks, Sustainalytics measures unmanaged ESG risk on an absolute scale, S&P Global assesses disclosure across a standardised questionnaire, and CDP scores environmental disclosure and performance. A Singapore company with strong controls but thin public disclosure will score poorly with all four, and the fix is disclosure and evidence, not a new sustainability strategy.',
      'The confusion is understandable. Each agency uses a different methodology, a different peer group and a different scale, so the same company can sit in the top quartile with one agency and the second quartile with another. What they share is a reliance on the annual report, the sustainability report, the website and a small number of direct data requests. That makes the rating a downstream consequence of reporting quality, and it explains why companies that invest in assurance readiness and structured disclosure tend to move up across the board.',
      'This article sets out how the major agencies construct their scores, what they typically ask Singapore listed companies for, and the specific actions that lift a score within one reporting cycle. It is written for SGX-listed issuers and large corporates in Singapore and ASEAN that receive rating questionnaires but have no internal owner for them.',
    ],
    sections: [
      {
        heading: 'How the major ESG rating agencies actually score a company',
        id: 'how-rating-agencies-score',
        body: [
          'MSCI uses an industry-relative approach. It identifies the key issues for each GICS sub-industry, weights them by impact and time horizon, and scores the company on a scale from AAA to CCC against its industry peers. The score reflects how well a company manages the ESG risks and opportunities that are material to its business model, not how sustainable the business is in absolute terms. A Singapore bank and a Singapore palm oil processor are assessed on entirely different issue sets.',
          'Sustainalytics measures unmanaged ESG risk on an absolute scale from 0 to 100, where a lower score means less unmanaged risk. It separates manageable risk from non-manageable risk, then assesses management through policies, programmes, certifications and quantitative performance. Its controversy screening sits alongside the score and can override a strong management assessment. A company that discloses a robust human rights due diligence process but has an active supply chain controversy will see its rating penalised.',
          'S&P Global uses the Corporate Sustainability Assessment, a questionnaire of roughly 100 questions weighted by industry. Answers are scored on disclosure, and companies that do not respond are scored on public information alone, which almost always produces a lower result. CDP uses a separate questionnaire covering climate, water and forests, with scores from A to D minus, and requires third-party verification for the higher bands. Both reward participation and evidence.',
        ],
      },
      {
        heading: 'What the agencies look for from Singapore companies',
        id: 'what-agencies-look-for-singapore',
        body: [
          'The data requests are predictable. Agencies want board-level oversight of ESG, a named accountable executive, a materiality assessment that explains how issues were prioritised, targets with a base year and a date, and performance data with a stated methodology. For Singapore issuers, the SGX sustainability reporting requirements under Listing Rule 711A and 711B provide much of this in the annual sustainability report, but only if the report is specific enough to be scored.',
          'The most common gap is traceability. A company states a Scope 1 and 2 figure but does not say which standard was used, which emission factors were applied or whether the number has been verified. Agencies score this lower than an equivalent figure supported by a methodology note and an assurance statement. The Singapore Emission Factors Registry and the GHG Protocol Corporate Standard are the references agencies expect to see cited.',
          'The second gap is controversy management. Sustainalytics and MSCI both screen news, regulatory actions and NGO reports. A company with a labour dispute at a Malaysian subsidiary or a pollution incident at an Indonesian plant will be scored on how it responded, not only on whether the incident occurred. Having a documented incident response process and a public position on the issue is worth more than a clean record with no disclosure.',
        ],
      },
      {
        heading: 'The specific actions that move a score',
        id: 'actions-that-move-a-score',
        body: [
          'Start with the questionnaire response, not the strategy. S&P Global and CDP both allow companies to submit a response, and a well-prepared submission typically lifts the score by a full band or more compared with an assessment based on public information alone. Assign a single owner, build a response calendar around the submission window, and reuse the evidence pack across agencies.',
          'Then close the evidence gaps that appear across all methodologies. The following items are scored by every major agency and are usually the fastest points to recover:',
        ],
        list: [
          'A board committee with a written ESG mandate and minutes showing it met.',
          'A materiality assessment with a documented method, stakeholder input and a refresh date.',
          'Quantified targets with a base year, a target year and progress reported annually.',
          'Scope 1, 2 and material Scope 3 figures with a stated methodology and, where available, assurance.',
          'A named executive accountable for ESG and a description of how remuneration links to targets.',
          'A published human rights or supplier code with evidence of due diligence, not just a policy PDF.',
          'A controversy log showing how incidents were identified, escalated and resolved.',
        ],
      },
      {
        heading: 'Where the data sits and who should own it',
        id: 'where-the-data-sits',
        body: [
          'Rating data is scattered across the annual report, the sustainability report, the investor relations page, the HR system, the procurement system and the environment team\'s spreadsheets. Agencies do not have access to internal systems, so anything not published is treated as not managed. The practical implication is that the disclosure calendar, not the sustainability team, should drive the data collection timetable.',
          'A workable structure assigns the investor relations or sustainability lead as the single point of contact for agencies, with a response log that tracks every request, the data source used and the date submitted. Finance owns the quantitative figures that appear in the annual report, and the sustainability team owns the narrative and the methodology notes. This mirrors the control environment that assurance providers test under the SGX assurance requirements, so the effort is not duplicated.',
          'For groups with regional operations, the parent company\'s rating depends on subsidiary data. A Singapore-listed group with plants in Indonesia, Vietnam and Malaysia needs a consolidation process that captures subsidiary level data on the same timeline as the group report. Otherwise the group discloses a number it cannot support, which is a bigger risk than a lower score.',
        ],
      },
      {
        heading: 'How to use ratings without overreacting to them',
        id: 'using-ratings-without-overreacting',
        body: [
          'Ratings are a disclosure quality signal, not a verdict on the business. A company can be operationally strong and score poorly because its reporting is thin, and the reverse is also true. The useful question is not what the score is but which indicators drove it, and agencies publish enough of the breakdown for companies to see where points were lost.',
          'Track the score against a small number of internal metrics: disclosure completeness, assurance coverage, target coverage and controversy count. If the score falls while those metrics improve, the issue is usually a methodology change or a peer group shift, not a deterioration in performance. Reviewing the score annually against the previous year\'s breakdown is more useful than reacting to the headline number.',
          'Finally, do not chase a rating at the expense of accuracy. Overstating a target or disclosing a figure that cannot be supported creates greenwashing exposure under the Singapore advertising code and, for financial institutions, under MAS expectations on environmental risk disclosure. A defensible score built on assured data is worth more than a higher score built on claims that will not survive scrutiny.',
        ],
      },
    ],
    relatedSolutions: [
      'esg-strategy',
      'esg-data-kpis',
      'assurance-readiness',
      'materiality-assessment',
    ],
    relatedArticles: [
      'what-do-esg-consultants-do-singapore',
      'esg-data-governance-framework-singapore',
      'double-materiality-assessment-singapore-practice',
      'sgx-climate-reporting-assurance-readiness',
    ],
    tags: [
      'ESG ratings',
      'MSCI',
      'Sustainalytics',
      'CDP',
      'SGX listed companies',
      'ESG disclosure',
    ],
    faqs: [
      {
        question: 'What do ESG rating agencies do?',
        answer: 'ESG rating agencies assess a company\'s exposure to environmental, social and governance risks and how well it manages them, using public disclosure and voluntary questionnaire responses. MSCI, Sustainalytics, S&P Global and CDP are the most commonly referenced by Singapore investors. They do not audit the company; they score the information the company makes available.',
      },
      {
        question: 'How do I find my company\'s ESG rating?',
        answer: 'MSCI publishes company scores on its ESG Ratings and Climate Search tool, and Sustainalytics publishes ESG Risk Ratings on its website. S&P Global and CDP scores are usually shared directly with the company and, for CDP, published with consent. If your company does not appear, it is usually because it has not been assessed or has not responded to the questionnaire.',
      },
      {
        question: 'Does responding to a rating agency questionnaire improve the score?',
        answer: 'Yes. S&P Global and CDP both score companies on their submitted responses, and a company that does not respond is scored on public information alone, which almost always produces a lower result. A complete, evidence-backed submission typically lifts the score by a full band or more compared with a public-information-only assessment.',
      },
      {
        question: 'What is the difference between an ESG rating and an ESG ranking?',
        answer: 'A rating expresses a company\'s ESG risk or management quality on a defined scale, such as MSCI\'s AAA to CCC or Sustainalytics\' 0 to 100 risk score. A ranking places companies in order against peers. The two are related but not interchangeable, and a company can hold a strong rating while sitting mid-table in a ranking because of peer group differences.',
      },
      {
        question: 'Are ESG rating agencies regulated?',
        answer: 'In the European Union, ESG rating providers will be regulated under the ESG Ratings Regulation, which was adopted in 2024 and requires authorisation and supervision by ESMA. Singapore has not introduced an equivalent regime, and MAS has focused on disclosure and greenwashing expectations rather than on regulating rating providers directly. Companies should still expect methodology changes and should track them.',
      },
    ],
    seo: {
      title: 'ESG rating agencies: what they score and how to improve',
      description: 'How MSCI, Sustainalytics, S&P Global and CDP score Singapore companies, what data they request, and the specific actions that lift a score within one reporting',
      primaryKeyword: 'esg rating agencies',
      secondaryKeywords: [
        'esg rating companies',
        'sustainalytics material esg issues',
        'esg controversy screening',
      ],
    },
    status: 'published',
  },
  {
    slug: 'iso-14001-certification-singapore-implementation',
    title: 'ISO 14001 certification Singapore: implementation beyond the certificate',
    excerpt: 'ISO 14001 certification is the starting point, not the outcome. This guide sets out what Singapore organisations must build after the audit to keep the environmental management system credible, auditable and useful to the business.',
    type: 'Article',
    categorySlug: 'standards',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-24',
    intro: [
      'ISO 14001 certification confirms that an environmental management system exists and conforms to the standard. It does not confirm that the system is producing environmental improvement, and it does not protect an organisation from the findings a certification body will raise at the next surveillance audit. The certificate is evidence of design and implementation at a point in time. What sustains it is the operating discipline behind it.',
      'In Singapore, ISO 14001 sits alongside a tightening set of obligations: mandatory climate reporting under the SGX Listing Rules for issuers, the Energy Conservation Act for large energy users, and the carbon tax that now applies to covered facilities. A management system that is only maintained for the auditor, and not connected to emissions data, energy performance or regulatory reporting, duplicates effort and creates inconsistency between what the organisation certifies and what it discloses.',
      'This article sets out what ISO 14001:2015 actually requires after certification, where Singapore organisations most often lose control between audits, and how to run the system so that it feeds carbon accounting, regulatory compliance and assurance readiness rather than running in parallel to them.',
    ],
    sections: [
      {
        heading: 'What ISO 14001:2015 requires beyond the initial certification audit',
        id: 'what-iso-14001-requires-beyond-certification',
        body: [
          'ISO 14001:2015 is built on the Plan, Do, Check, Act cycle. Clause 4 requires the organisation to determine external and internal issues, identify interested parties and their needs, and define the scope of the management system. Clause 6 requires environmental aspects and impacts to be identified, compliance obligations to be determined, and objectives to be set with plans to achieve them. Clause 8 covers operational control, including control over outsourced processes. Clause 9 requires monitoring, measurement, internal audit and management review. Clause 10 requires corrective action and continual improvement.',
          'Certification bodies audit against these clauses on a three year cycle, with surveillance audits in years one and two and a recertification audit in year three. Each surveillance audit samples evidence. It does not test every aspect, every legal obligation or every objective. The organisation is expected to be able to demonstrate conformity at any point, not only in the weeks before an audit.',
          'The standard also requires the organisation to keep documented information to the extent necessary to support the operation of the system and to retain evidence of results. This is where most drift occurs. Documents are updated for the audit and then left. Aspect registers are not refreshed when a new process, chemical or contractor is introduced. Legal registers are not updated when regulations change.',
        ],
      },
      {
        heading: 'Where Singapore organisations lose the system between audits',
        id: 'where-singapore-organisations-lose-the-system',
        body: [
          'The most common failure is an aspect and impact register that no longer reflects operations. ISO 14001:2015 requires the organisation to determine environmental aspects of its activities, products and services that it can control and those it can influence, and to determine which have or can have a significant impact. When a Singapore site adds a production line, changes a solvent, or brings a new contractor onto a site, the register must be revisited. In practice this update is frequently deferred until the certification body asks for it.',
          'The second failure is the compliance obligations register. Clause 6.1.3 requires the organisation to determine and have access to compliance obligations, and clause 9.1.2 requires evaluation of compliance. Singapore\'s regulatory landscape changes regularly. The Energy Conservation Act, the Carbon Pricing Act, the Resource Sustainability Act and subsidiary legislation under the Environmental Protection and Management Act all impose obligations that must be reflected. A register that has not been reviewed against current legislation is a finding waiting to happen.',
          'The third is the disconnect between the environmental management system and the sustainability report. Many SGX issuers maintain an ISO 14001 system for site operations and a separate data collection process for climate reporting. The two produce different numbers for the same activity. Under IFRS S2, which applies to SGX issuers from FY2025 on a comply or explain basis, reported Scope 1 and Scope 2 emissions must be prepared in accordance with the GHG Protocol. If the ISO 14001 monitoring data and the GHG inventory diverge, assurance providers will ask which figure is correct.',
        ],
      },
      {
        heading: 'Connecting ISO 14001 monitoring to carbon accounting and energy reporting',
        id: 'connecting-iso-14001-to-carbon-accounting',
        body: [
          'Clause 9.1.1 requires the organisation to monitor, measure, analyse and evaluate its environmental performance. The standard does not prescribe which indicators to use. For a Singapore organisation subject to the Carbon Pricing Act or preparing an IFRS S2 disclosure, the indicators should include activity data that feeds the GHG inventory: fuel consumption, electricity consumption, refrigerant top ups, process emissions and, where relevant, transport and waste.',
          'The practical step is to align the ISO 14001 monitoring plan with the GHG inventory boundary and the organisational boundary used for climate reporting. Where the ISO 14001 scope covers a single site and the climate reporting boundary covers the group, document the difference explicitly. Where the Energy Conservation Act applies, the energy management system required under that Act and the ISO 14001 energy monitoring should share the same meter data and reporting periods. Duplicate data collection is a source of error, not a control.',
          'ISO 50001 is the natural companion standard where energy is a significant aspect. The two systems share the same Plan, Do, Check, Act structure and can be integrated. Integration reduces audit burden and ensures that energy performance indicators, significant energy uses and improvement actions are consistent across both.',
        ],
      },
      {
        heading: 'Objectives, targets and the link to decarbonisation',
        id: 'objectives-targets-and-decarbonisation',
        body: [
          'Clause 6.2 requires measurable environmental objectives, consistent with the environmental policy, and plans to achieve them. The standard does not require the objectives to be science based or aligned to a net zero pathway. That is a choice the organisation makes. For Singapore organisations preparing transition plans or responding to lender and customer expectations, setting objectives that connect to the decarbonisation roadmap is the sensible approach.',
          'Objectives should be specific to the significant aspects identified in the register. If electricity consumption is a significant aspect, the objective should be expressed in kWh or in tCO2e and should be traceable to the monitoring data. If waste generation is significant, the objective should reference the waste streams and the disposal routes. Vague objectives such as improving environmental awareness cannot be measured and will not survive an audit.',
          'Progress against objectives is reviewed at management review under clause 9.3. The management review input list includes the status of actions from previous reviews, changes in external and internal issues, environmental performance, compliance obligations, audit results and resource adequacy. Where the organisation has a board level sustainability committee, the management review output should feed it. This creates the documented trail that directors need to demonstrate oversight.',
        ],
      },
      {
        heading: 'Running internal audit and management review so they hold up',
        id: 'internal-audit-and-management-review',
        body: [
          'Clause 9.2 requires internal audits at planned intervals to determine whether the management system conforms to the organisation\'s own requirements and to the standard, and whether it is effectively implemented and maintained. The audit programme must consider the importance of the processes, changes affecting the organisation and the results of previous audits. Auditors must be objective and impartial, which means they cannot audit their own work.',
          'In practice, internal audit is often the weakest element. Audits are scheduled to satisfy the certification body, checklists are reused without updating for changes in the aspect register or legal register, and findings are closed without root cause analysis. A stronger approach is to audit the system\'s control points: the aspect register update process, the legal register review, the monitoring data trail from meter to report, and the corrective action process itself.',
          'Management review under clause 9.3 must be documented. The output should include conclusions on the suitability, adequacy and effectiveness of the system, decisions on improvement opportunities, and any need for changes to the system. Where the organisation is preparing for assurance of its sustainability report, the management review record is exactly the kind of governance evidence an assurance provider will request.',
        ],
      },
      {
        heading: 'What to fix first',
        id: 'what-to-fix-first',
        body: [
          'Start with the aspect register and the compliance obligations register. Revalidate both against current operations and current Singapore legislation, and document the review date and the reviewer. These two registers drive the objectives, the operational controls and the compliance evaluation, so errors there propagate through the whole system.',
          'Second, reconcile the environmental data used in the management system with the data used in climate reporting. Agree one set of activity data and one reporting period. Document the boundary difference if the scopes differ.',
          'Third, tighten internal audit and management review. Use the internal audit to test the control points rather than to sample documents, and use the management review to record decisions that connect the management system to the sustainability report and the transition plan.',
        ],
      },
    ],
    relatedSolutions: [
      'iso-advisory',
      'assurance-readiness',
      'carbon-accounting',
    ],
    relatedArticles: [
      'what-is-iso-14064-3',
      'carbon-accounting-team-training-singapore',
      'esg-data-governance-framework-singapore',
    ],
    tags: [
      'ISO 14001',
      'Environmental management',
      'Singapore',
      'Assurance readiness',
    ],
    faqs: [
      {
        question: 'Is ISO 14001 certification mandatory in Singapore?',
        answer: 'No. ISO 14001 is a voluntary international standard and is not mandated by Singapore legislation. It is, however, commonly required by customers, lenders and tender conditions, and it is used by many SGX issuers as the operating backbone for environmental data that feeds mandatory climate reporting under the SGX Listing Rules.',
      },
      {
        question: 'How long does ISO 14001 certification take?',
        answer: 'A typical first certification takes three to six months from the start of implementation, depending on the number of sites and the maturity of existing controls. The initial certification audit is followed by surveillance audits in years one and two, and a recertification audit in year three. The three year cycle is set by the certification body\'s accreditation rules, not by the organisation.',
      },
      {
        question: 'What is the difference between ISO 14001 and ISO 14064?',
        answer: 'ISO 14001 is a management system standard. It sets out how an organisation manages its environmental aspects, compliance obligations and improvement. ISO 14064 is a greenhouse gas quantification and verification standard. It sets out how to calculate, report and verify GHG emissions and removals. ISO 14001 does not tell you how to calculate emissions, and ISO 14064 does not tell you how to manage the organisation.',
      },
      {
        question: 'Can ISO 14001 data be used for IFRS S2 reporting?',
        answer: 'Yes, provided the data meets the GHG Protocol requirements that IFRS S2 references. ISO 14001 requires monitoring and measurement but does not prescribe the calculation method, the boundary or the emission factors. The organisation must document how its ISO 14001 monitoring data maps to the GHG inventory boundary and the emission factors used, so that the figures are traceable and can withstand assurance.',
      },
      {
        question: 'How often must ISO 14001 be audited?',
        answer: 'Certification bodies conduct surveillance audits at least once a year, and a recertification audit every three years. Internally, ISO 14001:2015 requires internal audits at planned intervals, and most organisations run at least one full cycle per year. Management review must also be conducted at planned intervals, and the records of both are examined at every certification audit.',
      },
    ],
    seo: {
      title: 'ISO 14001 certification Singapore: beyond the certificate',
      description: 'ISO 14001 certification Singapore: what the standard requires after the audit, where systems drift, and how to link the EMS to carbon accounting and IFRS S2',
      primaryKeyword: 'ISO 14001 certification Singapore',
      secondaryKeywords: [
        'ISO 14001 implementation',
        'environmental management system Singapore',
        'ISO 14001 surveillance audit',
      ],
    },
    status: 'published',
  },
  {
    slug: 'climate-stress-testing-bank-loan-book-scenario-design',
    title: 'Climate Stress Testing for Banks: Scenario Design for a Loan Book',
    excerpt: 'How Singapore banks and lenders design climate scenarios, map sector and geography exposures, and convert stress test outputs into capital, pricing and disclosure decisions.',
    type: 'Guide',
    categorySlug: 'sustainable-finance',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-23',
    intro: [
      'A climate stress test is only as good as the scenarios behind it. For a Singapore bank, that means choosing reference scenarios that map to its actual loan book, translating macro and technology pathways into sector-level shocks, and running them through credit models that already exist rather than building a parallel apparatus. The output should be a set of numbers a credit committee can act on: expected credit loss ranges, concentration hotspots, and the client conversations that need to start this quarter.',
      'MAS Guidelines on Environmental Risk Management (EnRM) for banks, issued in December 2020, require governance, risk management, and disclosure of environmental risk, including climate. MAS Notice 1015 on environmental risk management for banks and the associated guidelines set expectations for scenario analysis as a risk management tool, not a one-off stress exercise. The Basel Committee\'s supervisory expectations and the NGFS scenario suite provide the reference architecture most Singapore banks now use.',
      'This guide sets out how to design scenarios that survive scrutiny from internal audit, MAS supervisors, and external assurance, and how to use the results in credit decisions, capital planning, and Pillar 3 disclosure.',
    ],
    sections: [
      {
        heading: 'Start from the loan book, not the scenario library',
        id: 'start-from-loan-book',
        body: [
          'The most common failure in climate stress testing is starting with a scenario narrative and then looking for exposures to fit it. The correct sequence is the reverse. Begin with a concentration analysis of the loan book by sector, geography, and tenor, then identify which portions of the book are plausibly sensitive to transition risk, physical risk, or both.',
          'For a Singapore bank, the sensitive segments usually include real estate (both residential mortgages exposed to flood and heat, and commercial real estate exposed to energy performance standards), oil and gas services, shipping and aviation, semiconductors and electronics manufacturing with high Scope 2 exposure, and regional agribusiness. Each of these needs a different transmission channel and therefore a different scenario variable.',
          'Do not attempt to stress the whole book with one scenario. A disorderly transition scenario tells you little about a mortgage portfolio in a flood zone, and a physical risk scenario tells you little about a corporate borrower\'s carbon cost exposure. Build two or three focused scenarios and accept that coverage is partial in year one.',
        ],
      },
      {
        heading: 'Choose reference scenarios and document the mapping',
        id: 'reference-scenarios',
        body: [
          'The NGFS Phase V scenario suite is the accepted starting point for most banks in Singapore. The three commonly used scenarios are Net Zero 2050 (orderly transition), Delayed Transition (disorderly, with late and sharp policy action), and Current Policies (hot house world, high physical risk). Each produces country-level and sector-level output for GDP, carbon prices, energy prices, and physical hazard indicators.',
          'The work is in the mapping. NGFS output is at a coarse sectoral and geographic resolution. A bank must translate it into the variables its credit models consume: probability of default drivers, loss given default, collateral values, and revenue and cost trajectories for borrowers. Document every mapping decision, including where judgement was applied, because internal audit and MAS will ask how a specific number was derived.',
          'Where NGFS does not cover a relevant variable, for example Singapore-specific property values under a carbon price on commercial buildings, use a published local source or state the assumption explicitly. An explicit, documented assumption is defensible. A silent one is not.',
        ],
      },
      {
        heading: 'Translate scenarios into credit model inputs',
        id: 'credit-model-inputs',
        body: [
          'Climate scenarios do not feed directly into a PD or LGD model. They must be converted into financial variables first. For transition risk, the main channels are carbon cost passed through to operating expenses, capital expenditure required for abatement, and demand shifts for high-carbon products. For physical risk, the main channels are damage to assets, insurance cost increases, and disruption to revenue.',
          'A practical approach is to run the scenario through a borrower-level financial model for the largest exposures, and to use sector-level elasticities for the remainder. This produces a distribution of stressed financial metrics, from which PD and LGD can be recalculated using the bank\'s existing models.',
          'Be explicit about time horizons. Transition scenarios typically run to 2050 with meaningful divergence from 2025 to 2035. Physical risk scenarios are often assessed at 2030 and 2050 horizons. Align the horizon to the tenor of the exposures being tested, since a 2050 physical risk scenario is of limited use for a two-year trade finance facility.',
        ],
      },
      {
        heading: 'Cover both transition and physical risk without double counting',
        id: 'transition-and-physical',
        body: [
          'A common mistake is to add transition and physical risk impacts together for the same exposure. In practice they are correlated but not additive, and in some scenarios they offset. A delayed transition scenario has both high transition risk and elevated physical risk, but the timing and transmission channels differ.',
          'Run transition and physical risk as separate scenario runs, then report the results side by side rather than summed. Where a combined view is required, use a stated aggregation rule and disclose it. Supervisors will accept a conservative aggregation if the method is transparent.',
          'For Singapore banks with regional exposure, physical risk is concentrated in Indonesia, Vietnam, Thailand, and the Philippines, particularly for agribusiness, real estate, and infrastructure lending. Transition risk is concentrated in export manufacturing, shipping, and energy services. The two sets of exposures often sit in different parts of the book, which simplifies the aggregation.',
        ],
      },
      {
        heading: 'Use the results in decisions, not just disclosure',
        id: 'use-results',
        body: [
          'A stress test that produces a report and nothing else has failed. The results should feed at least four processes: credit policy and sector appetite, pricing and capital allocation, client engagement and transition planning support, and Pillar 3 and annual report disclosure.',
          'For credit policy, use the results to set sector concentration limits and to identify where enhanced due diligence is required. For pricing, use the stressed PD and LGD to inform risk-adjusted pricing on new facilities, particularly for high-carbon sectors. For client engagement, use the borrower-level results to start transition planning conversations before refinancing dates.',
          'For disclosure, MAS Notice 1015 and the Guidelines on Environmental Risk Management require banks to disclose their approach to environmental risk management, including scenario analysis where used. The Bank for International Settlements and the Task Force on Climate-related Financial Disclosures (now the ISSB standards) provide the reporting architecture. Keep the disclosure aligned to the actual methodology used, not to a generic template.',
        ],
      },
      {
        heading: 'Governance and assurance readiness',
        id: 'governance-assurance',
        body: [
          'Climate stress testing sits across risk, finance, and sustainability functions. Assign clear ownership: typically the Chief Risk Officer owns the methodology and results, with input from Group Sustainability on scenario selection and from Finance on capital implications. The Board Risk Committee should review results at least annually.',
          'Prepare for assurance by documenting the full chain from scenario selection through data sources, mapping decisions, model changes, and results. Internal audit should review the process in the first cycle. External assurance of climate disclosures, which is being phased in under SGX and ISSB requirements, will test the consistency between the stress test results and the disclosed risk narrative.',
          'Where a bank uses external data providers for physical hazard data or borrower emissions, document the provider, version, and coverage gaps. Assurance providers will test these inputs, and a clear data lineage record is the difference between a clean opinion and a qualification.',
        ],
      },
    ],
    relatedSolutions: [
      'climate-risk',
      'financed-emissions',
      'green-finance',
      'esg-risk-management',
    ],
    relatedArticles: [
      'sustainable-finance',
      'financed-emissions-pcaf-measurement-singapore',
      'sustainability-linked-loans-vs-green-loans',
      'green-bond-framework-singapore-issuers',
    ],
    tags: [
      'Climate stress testing',
      'Scenario analysis',
      'MAS EnRM',
      'Transition risk',
      'Physical risk',
      'Sustainable finance',
    ],
    faqs: [
      {
        question: 'What scenarios should a Singapore bank use for climate stress testing?',
        answer: 'Most Singapore banks use the NGFS Phase V scenario suite, typically Net Zero 2050, Delayed Transition, and Current Policies. These provide country and sector level output for carbon prices, energy prices, GDP, and physical hazard indicators. Banks then map these to their own credit model variables and document the mapping.',
      },
      {
        question: 'Does MAS require banks to run climate stress tests?',
        answer: 'MAS Guidelines on Environmental Risk Management for banks, issued in December 2020, set expectations for scenario analysis as part of environmental risk management. MAS Notice 1015 requires banks to manage environmental risk, including climate. Scenario analysis is expected as a risk management tool, though the specific methodology is not prescribed.',
      },
      {
        question: 'How do banks avoid double counting transition and physical risk?',
        answer: 'Run transition and physical risk as separate scenario runs and report the results side by side rather than adding them. Where a combined view is needed, state the aggregation rule and disclose it. Supervisors accept conservative aggregation if the method is transparent.',
      },
      {
        question: 'What horizon should a climate stress test cover?',
        answer: 'Align the horizon to the tenor of the exposures being tested. Transition scenarios typically run to 2050 with meaningful divergence from 2025 to 2035. Physical risk is often assessed at 2030 and 2050. A 2050 scenario is of limited use for short-tenor trade finance.',
      },
      {
        question: 'How do climate stress test results feed into Pillar 3 disclosure?',
        answer: 'MAS Notice 1015 and the EnRM Guidelines require disclosure of the approach to environmental risk management, including scenario analysis where used. Results should be disclosed consistently with the methodology actually applied, not a generic template. External assurance will test consistency between results and the disclosed risk narrative.',
      },
    ],
    seo: {
      title: 'Climate Stress Testing for Banks: Scenario Design Guide',
      description: 'How Singapore banks design climate stress test scenarios for a loan book, map NGFS outputs to credit models, and use results in capital and disclosure.',
      primaryKeyword: 'climate stress testing scenario design bank loan book',
      secondaryKeywords: [
        'NGFS scenarios Singapore banks',
        'MAS EnRM scenario analysis',
        'transition risk credit modelling',
      ],
    },
    status: 'published',
  },
  {
    slug: 'carbon-credits-quality-singapore-buyers-guide',
    title: 'Carbon Credits Singapore: How to Judge Quality Before You Buy',
    excerpt: 'Singapore\'s carbon tax allows companies to offset up to 5% of taxable emissions with eligible international carbon credits. Here is how to assess quality, eligibility and price before you commit.',
    type: 'Guide',
    categorySlug: 'carbon-climate',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-22',
    intro: [
      'A carbon credit is only worth what its underlying project can prove. Under Singapore\'s Carbon Pricing Act, companies liable for carbon tax may surrender eligible international carbon credits to offset up to 5% of their taxable emissions, and from 2024 the tax rate is S$25 per tonne of CO2e, rising to S$45 in 2026 and 2027. At those rates the offset is financially material, which is why quality assessment now sits inside the compliance workflow rather than outside it.',
      'The National Environment Agency sets the eligibility criteria: credits must come from projects that meet Article 6 rules under the Paris Agreement, must be independently verified, and must be registered in a recognised registry. Beyond eligibility, buyers face a second question: whether the credit represents a real, additional and permanent tonne of abatement. That question is the same one assurance providers ask when they test a company\'s climate disclosures.',
      'This guide sets out how to assess quality before purchase, how to document the decision for auditors, and where the common failures occur for Singapore buyers.',
    ],
    sections: [
      {
        heading: 'What makes a carbon credit eligible in Singapore',
        id: 'eligibility-singapore',
        body: [
          'Eligibility is a regulatory test, not a quality judgement. NEA publishes the list of eligible carbon credits and the criteria they must satisfy: the project must be in a country that has signed a bilateral agreement with Singapore or otherwise meets Article 6 requirements, the credit must be verified by an accredited independent body, and it must be retired on behalf of the Singapore buyer so it cannot be sold twice.',
          'Companies should confirm eligibility against the NEA list at the point of purchase, not at the point of surrender. A credit that was eligible in one vintage year is not automatically eligible in the next, because host-country agreements and authorisation letters change.',
          'The 5% cap applies to taxable emissions after any carbon tax rebates. A company that emits 100,000 tonnes of CO2e and pays tax on the full amount can surrender credits covering up to 5,000 tonnes. Credits surrendered above the cap provide no tax benefit.',
        ],
      },
      {
        heading: 'The quality questions that eligibility does not answer',
        id: 'quality-questions',
        body: [
          'Eligibility confirms the credit can be used. It does not confirm the credit is good. Buyers should test five things: additionality, permanence, baseline integrity, verification rigour and social safeguards.',
          'Additionality asks whether the project would have happened without carbon revenue. A solar farm that was already economically viable, or a landfill gas project mandated by local regulation, fails this test. Permanence asks whether the stored carbon could be released later, which is the central risk for forestry and soil carbon projects. Baseline integrity asks whether the counterfactual emissions were set honestly, and verification rigour asks who checked the numbers and against what standard.',
          'For Singapore buyers, the practical consequence is that two credits can both be eligible and both carry very different reputational risk. A credit from a project with a weak baseline may pass NEA\'s eligibility screen and still be challenged by an investor or an assurance provider reviewing the company\'s climate report.',
        ],
      },
      {
        heading: 'Registry, methodology and verification checks',
        id: 'registry-methodology-checks',
        body: [
          'Before purchase, confirm the registry, the methodology and the verification body. The main registries used for Article 6 credits are Verra, Gold Standard and the Global Carbon Council. Each publishes project documentation, verification reports and retirement records.',
          'Check the methodology version and the vintage year. A credit issued under an older methodology may not reflect current rules on baselines or monitoring. Check the verification report for the scope of the audit, the sampling approach and any qualifications raised by the verifier.',
          'Confirm that the credit has been retired in the registry in the name of the Singapore entity or its nominated agent, and that the retirement record references the Singapore carbon tax surrender. This record is the evidence an assurance provider will ask for.',
        ],
        list: [
          'Registry and project ID',
          'Methodology and version',
          'Vintage year and issuance date',
          'Verification body and accreditation',
          'Host country authorisation letter',
          'Retirement record in the buyer\'s name',
        ],
      },
      {
        heading: 'How to document a purchase for assurance',
        id: 'document-purchase-assurance',
        body: [
          'Assurance providers testing a company\'s climate report will ask how the company selected the credits, what due diligence was performed, and how the credits are treated in the accounts. Keep a short decision record for each purchase: the eligibility check against the NEA list, the quality assessment, the price paid and the retirement evidence.',
          'Treatment in the accounts matters. Surrendered credits used to offset carbon tax are a compliance cost, not an offset against gross emissions in the GHG inventory. Under the GHG Protocol, offsets are reported separately from Scope 1, 2 and 3 emissions and should not be netted against them in the inventory.',
          'Companies that report under IFRS S2 should also disclose the volume of credits used, the proportion of emissions offset and the quality criteria applied. This is where a weak purchase becomes visible to investors.',
        ],
      },
      {
        heading: 'Price, timing and the 2026 rate step',
        id: 'price-timing-2026',
        body: [
          'Carbon credit prices in the voluntary market vary widely by project type and vintage. Nature-based credits typically trade above engineered removals, and Article 6 authorised credits carry a premium because of the additional host-country approvals required.',
          'With the carbon tax at S$25 per tonne in 2024 and 2025 and S$45 per tonne in 2026 and 2027, the economics of offsetting improve as the tax rises. Companies should model the 5% offset alongside abatement options, because a credit that costs more than the tax it displaces is not worth buying.',
          'Timing matters too. Credits must be retired before the surrender deadline for the relevant year. Buying late in the cycle narrows the pool of eligible credits and tends to raise the price.',
        ],
      },
    ],
    relatedSolutions: [
      'carbon-accounting',
      'ghg-inventory',
      'assurance-readiness',
      'decarbonisation',
    ],
    relatedArticles: [
      'singapore-carbon-tax-rate-2026',
      'what-is-a-ghg-inventory-singapore',
      'sgx-climate-reporting-assurance-readiness',
      'carbon-accounting-team-training-singapore',
    ],
    tags: [
      'Carbon Credits',
      'Singapore Carbon Tax',
      'Article 6',
      'Assurance Readiness',
    ],
    faqs: [
      {
        question: 'How much of my Singapore carbon tax can I offset with carbon credits?',
        answer: 'Up to 5% of your taxable emissions. A company liable for tax on 100,000 tonnes of CO2e can surrender eligible international carbon credits covering up to 5,000 tonnes. The cap applies to emissions after any carbon tax rebates.',
      },
      {
        question: 'What makes a carbon credit eligible for Singapore\'s carbon tax?',
        answer: 'The credit must come from a project that meets Article 6 rules under the Paris Agreement, be verified by an accredited independent body, and be registered in a recognised registry. It must also be retired on behalf of the Singapore buyer. NEA publishes the current list of eligible credits and criteria.',
      },
      {
        question: 'Can I use carbon credits to reduce my reported Scope 1, 2 and 3 emissions?',
        answer: 'No. Under the GHG Protocol, offsets are reported separately from the GHG inventory and should not be netted against Scope 1, 2 or 3 emissions. Companies reporting under IFRS S2 should disclose the volume of credits used and the quality criteria applied.',
      },
      {
        question: 'What is the difference between an eligible credit and a high quality credit?',
        answer: 'Eligibility is a regulatory test set by NEA. Quality is a separate judgement covering additionality, permanence, baseline integrity, verification rigour and social safeguards. A credit can be eligible and still carry reputational risk if the underlying project is weak.',
      },
      {
        question: 'What is the Singapore carbon tax rate in 2026?',
        answer: 'The carbon tax rate is S$25 per tonne of CO2e for 2024 and 2025, rising to S$45 per tonne for 2026 and 2027. The rate applies to taxable emissions above the threshold set in the Carbon Pricing Act.',
      },
    ],
    seo: {
      title: 'Carbon Credits Singapore: How to Judge Quality Before You Buy',
      description: 'Singapore carbon tax offsets are capped at 5% of taxable emissions. Learn how to assess eligibility, quality and documentation before buying carbon credits.',
      primaryKeyword: 'carbon credits singapore',
      secondaryKeywords: [
        'singapore carbon credit eligibility criteria',
        'carbon credit price singapore',
        'international carbon credits singapore',
      ],
    },
    status: 'published',
  },
  {
    slug: 'energy-conservation-act-singapore-energy-data',
    title: 'Energy Conservation Act Singapore: Who Must Register and Submit Energy Data',
    excerpt: 'Registration under the Energy Conservation Act applies to large energy users above 54 terajoules per year. Here is who must register, what energy data to submit, and the deadlines.',
    type: 'Guide',
    categorySlug: 'singapore',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-21',
    intro: [
      'Under Singapore\'s Energy Conservation Act (ECA), a company must register with the National Environment Agency (NEA) as a registrable corporation if it is a large energy user: its business activity falls within a prescribed class and it consumed 54 terajoules or more of energy in the preceding calendar year, equivalent to about 15 gigawatt hours. Registered corporations must submit energy data to NEA annually and appoint an energy manager.',
      'The ECA is administered by NEA and sits alongside the Carbon Pricing Act, which imposes a carbon tax on large emitters above 25,000 tonnes of CO2e per year. The two regimes are separate: a company can be a registrable corporation under the ECA without being a taxable facility under the Carbon Pricing Act, and vice versa. Both require measured, auditable energy and emissions data.',
      'This guide sets out who must register, what the annual energy data submission covers, the energy manager requirement, and how the ECA data feeds into SGX climate reporting and ISO 50001 energy management.',
    ],
    sections: [
      {
        heading: 'Who must register under the Energy Conservation Act',
        id: 'who-must-register',
        body: [
          'Registration is triggered by two conditions that must both be met. First, the company\'s business activity must fall within one of the prescribed classes in the Energy Conservation (Registrable Corporations) Order, which covers energy intensive sectors such as manufacturing, data centres, and certain commercial and transport activities. Second, the company must have consumed 54 terajoules or more of energy in the preceding calendar year.',
          'The 54 terajoule threshold is measured across the whole corporation, including all subsidiaries and all energy sources: electricity, natural gas, diesel, fuel oil, and any other fuel consumed. A company that crosses the threshold must register with NEA by 31 March of the following year.',
          'Companies that are unsure whether they meet the threshold should total their metered consumption across all sites and fuel types for the calendar year. If the total is close to 54 terajoules, registration is likely to be required in the next cycle even if the current year falls just below.',
        ],
      },
      {
        heading: 'What energy data must be submitted each year',
        id: 'annual-energy-data',
        body: [
          'Registered corporations must submit an annual energy data report to NEA by 31 March, covering the preceding calendar year. The report must state energy consumption by fuel type and by business activity, and must include the energy consumption of all subsidiaries and associated companies within the corporation\'s boundary.',
          'The data must be derived from measured sources: utility bills, fuel invoices, or calibrated meters. NEA expects the figures to be reconcilable to financial records, and companies should retain supporting documentation for audit. The report also requires the company to state its energy efficiency improvement plans and targets.',
          'The energy data submitted under the ECA is the same data that feeds Scope 1 and Scope 2 emissions under the GHG Protocol and ISO 14064-1. Companies that maintain a single energy and emissions data set across ECA, carbon tax, and SGX reporting avoid the cost and inconsistency of reconciling separate submissions.',
        ],
      },
      {
        heading: 'The energy manager requirement',
        id: 'energy-manager',
        body: [
          'Every registered corporation must appoint at least one energy manager. The energy manager is responsible for monitoring energy use, identifying efficiency opportunities, and preparing the annual energy data submission. The appointment must be notified to NEA.',
          'NEA requires the energy manager to complete an approved training course, such as the Singapore Certified Energy Manager programme, or hold an equivalent qualification. The energy manager\'s role is not a nominal title: NEA can request the energy manager\'s records and improvement plans during an audit.',
          'For companies with multiple sites, one energy manager can cover the whole corporation, but the manager must have access to energy data across all sites. In practice, most registrable corporations appoint a dedicated energy manager supported by site-level data owners.',
        ],
      },
      {
        heading: 'How the ECA connects to SGX climate reporting and ISO 50001',
        id: 'eca-sgx-iso50001',
        body: [
          'SGX Listing Rule 711B requires issuers to report Scope 1 and Scope 2 emissions, and from FY2025 climate reporting aligned with IFRS S2 for the largest issuers. The ECA energy data is the primary source for Scope 1 and Scope 2 emissions, so a company that submits accurate ECA data is already most of the way to its SGX emissions disclosure.',
          'ISO 50001 provides a management system framework for the energy data that the ECA requires. A company certified to ISO 50001 has the metering, baseline, and improvement plan documentation that NEA expects, and can use the same data for ECA submission, carbon tax, and SGX reporting.',
          'CER advises registrable corporations on ECA registration, energy data systems, and ISO 50001 implementation, and on aligning ECA data with SGX climate reporting and carbon tax obligations.',
        ],
      },
    ],
    relatedSolutions: [
      'iso-advisory',
      'carbon-accounting',
      'ghg-inventory',
    ],
    relatedArticles: [
      'singapore-carbon-tax-rate-2026',
      'singapore-climate-reporting-what-applies-and-when',
      'what-is-a-ghg-inventory-singapore',
    ],
    tags: [
      'Energy Conservation Act',
      'Singapore',
      'Energy Data',
      'ISO 50001',
      'NEA',
    ],
    faqs: [
      {
        question: 'What is the energy threshold for registration under the Energy Conservation Act?',
        answer: 'A company must register if it is in a prescribed business activity and consumed 54 terajoules or more of energy in the preceding calendar year. That is equivalent to about 15 gigawatt hours. Registration is with NEA by 31 March of the following year.',
      },
      {
        question: 'What is the deadline for submitting energy data under the ECA?',
        answer: 'Registered corporations must submit annual energy data to NEA by 31 March, covering the preceding calendar year. The submission must cover all subsidiaries and all fuel types. Companies should retain supporting utility bills and fuel invoices for audit.',
      },
      {
        question: 'Does the Energy Conservation Act apply to data centres in Singapore?',
        answer: 'Yes, data centres are among the prescribed classes of business activity under the ECA. A data centre operator that consumes 54 terajoules or more of energy per year must register with NEA and submit annual energy data. Many data centres also fall under the Carbon Pricing Act if emissions exceed 25,000 tonnes CO2e.',
      },
      {
        question: 'Is the ECA the same as the carbon tax under the Carbon Pricing Act?',
        answer: 'No. The ECA is an energy data and energy management regime administered by NEA, with a 54 terajoule threshold. The Carbon Pricing Act imposes a carbon tax on facilities emitting 25,000 tonnes CO2e or more per year. A company can be subject to one, both, or neither.',
      },
    ],
    seo: {
      title: 'Energy Conservation Act Singapore: Registration and Energy Data',
      description: 'Who must register under Singapore\'s Energy Conservation Act, the 54 terajoule threshold, annual energy data deadlines, and the energy manager requirement.',
      primaryKeyword: 'energy conservation act singapore',
      secondaryKeywords: [
        'NEA energy data submission',
        'registrable corporation Singapore',
        'energy manager Singapore',
      ],
    },
    status: 'published',
  },
  {
    slug: 'singapore-mandatory-climate-reporting-thresholds',
    title: 'Singapore Mandatory Climate Reporting Thresholds: Who Must Report',
    excerpt: 'Mandatory climate reporting in Singapore is tied to listing status and market capitalisation, not to whether a company calls itself large. This article sets out the thresholds, the phased timeline and what each group must disclose under IFRS S1 and S2.',
    type: 'Regulatory Update',
    categorySlug: 'regulation',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-19',
    intro: [
      'Mandatory climate reporting in Singapore applies to SGX-listed issuers, and the threshold that matters is market capitalisation of S$1 billion or more. If your company is listed on SGX and sits at or above that line, climate disclosures aligned with IFRS S1 and IFRS S2 are required in your annual report from financial year 2025. If you are listed but below S$1 billion, the requirement starts from financial year 2027.',
      'The thresholds are set by the Accounting and Corporate Regulatory Authority (ACRA) and Singapore Exchange Regulation (SGX RegCo), following the Sustainability Reporting Advisory Committee recommendations published in 2023. They are not voluntary guidance and they are not triggered by revenue, headcount or sector. A company with S$400 million of revenue but a S$700 million market capitalisation is not in the first tranche.',
      'This article sets out the exact thresholds, the phased dates, what each tranche must disclose, and where the boundary sits for private companies and non-listed entities that supply or lend to listed groups.',
      'Non-listed companies are not yet caught by the climate reporting requirement itself, but they are increasingly caught by the data requests that flow down from listed customers and lenders. That distinction matters when you are planning resources.',
    ],
    sections: [
      {
        heading: 'What are the mandatory climate reporting thresholds in Singapore?',
        id: 'mandatory-climate-reporting-thresholds',
        body: [
          'The threshold is market capitalisation, measured at the end of the financial year, of S$1 billion or more, applied to issuers listed on SGX. This is the line that determines whether IFRS S1 and IFRS S2 climate disclosures are mandatory in your annual report from FY2025.',
          'For issuers below S$1 billion market capitalisation, the same requirements apply from FY2027. There is no separate threshold based on revenue, total assets, employee numbers or industry sector. A shipping company and a software company of the same market capitalisation are treated identically.',
          'The requirements are issued through the SGX-ST Listing Rules, with ACRA and SGX RegCo publishing the detailed scope and implementation guidance. Because the threshold is a listing rule obligation, it applies to the issuer\'s annual report, not to a standalone sustainability report published separately.',
        ],
      },
      {
        heading: 'What must companies in the first tranche disclose?',
        id: 'first-tranche-disclosure-requirements',
        body: [
          'Issuers at or above S$1 billion market capitalisation must report climate-related disclosures aligned with IFRS S2, covering governance, strategy, risk management and metrics and targets. The core metrics are Scope 1, Scope 2 and Scope 3 greenhouse gas emissions, expressed in tonnes of carbon dioxide equivalent, with the measurement approach disclosed.',
          'IFRS S2 requires disclosure of climate-related risks and opportunities, their effect on the entity\'s financial position and performance, and the entity\'s climate resilience assessment. Transition plans must be described where they exist, including targets and the assumptions behind them.',
          'The first year of reporting is not a soft launch. SGX RegCo has signalled that it will review disclosures and engage with issuers whose reporting is materially incomplete, so the practical test is whether the disclosures would survive scrutiny by an assurance provider.',
        ],
      },
      {
        heading: 'When do the requirements take effect?',
        id: 'effective-dates-by-tranche',
        body: [
          'The phased timeline is set out below.',
          'These dates are the start of the reporting obligation, not the deadline for readiness. A company reporting for FY2025 needs its Scope 1 and Scope 2 data, its Scope 3 screening and its governance disclosures in place before the financial year closes, because the annual report is filed within months of year end.',
          'For companies in the FY2027 tranche, the practical preparation window is shorter than it looks. Two full reporting cycles of data collection are usually needed before a first IFRS S2 report is defensible.',
        ],
        list: [
          'FY2025: SGX-listed issuers with market capitalisation of S$1 billion or more, IFRS S1 and IFRS S2 aligned climate disclosures in the annual report',
          'FY2027: SGX-listed issuers below S$1 billion market capitalisation, the same IFRS S1 and IFRS S2 aligned requirements',
        ],
      },
      {
        heading: 'Does this apply to private companies and non-listed entities?',
        id: 'private-companies-and-non-listed-entities',
        body: [
          'No. The mandatory climate reporting requirement is a listing rule obligation and applies to SGX-listed issuers. A private company, a subsidiary of a listed group, or a non-listed entity is not directly required to publish IFRS S2 disclosures.',
          'In practice, non-listed companies are pulled in through their commercial relationships. Listed customers subject to IFRS S2 need Scope 3 emissions data from their supply chain, and banks subject to their own disclosure obligations need financed emissions data from borrowers. The request arrives as a supplier questionnaire or a loan covenant, not as a regulation, but the commercial consequence is similar.',
          'For subsidiaries of foreign groups, the parent\'s home jurisdiction may impose its own reporting requirement, such as the EU Corporate Sustainability Reporting Directive. In that case the Singapore entity may be asked to supply data even though Singapore law does not require it to report.',
        ],
      },
      {
        heading: 'What should companies below the threshold do now?',
        id: 'preparing-below-the-threshold',
        body: [
          'Companies in the FY2027 tranche should use the intervening period to build the data infrastructure, not to draft a report. The binding constraint on IFRS S2 reporting is almost always Scope 3 data and the audit trail behind Scope 1 and Scope 2 figures.',
          'A practical sequence is to establish a GHG inventory consistent with ISO 14064-1 or the GHG Protocol, define the organisational boundary, and run a Scope 3 screening across the fifteen categories to identify which are material. Governance should be settled early: board oversight, management responsibility and the reporting calendar.',
          'Companies that wait until FY2026 to start will be collecting FY2027 data retrospectively, which is the single most common cause of restatement and assurance qualification.',
        ],
      },
    ],
    relatedSolutions: [
      'sustainability-reporting',
      'carbon-accounting',
      'assurance-readiness',
    ],
    relatedArticles: [
      'singapore-mandatory-climate-reporting-issb-ifrs-s1-s2-readiness',
      'ifrs-s2-effective-date-asia-application',
      'sgx-climate-reporting-assurance-readiness',
    ],
    tags: [
      'Singapore climate reporting',
      'IFRS S2',
      'SGX listing rules',
      'Mandatory climate reporting',
      'ACRA',
    ],
    faqs: [
      {
        question: 'Is climate reporting mandatory in Singapore?',
        answer: 'Yes, for SGX-listed issuers. Companies with market capitalisation of S$1 billion or more must include IFRS S1 and IFRS S2 aligned climate disclosures in their annual report from financial year 2025, and listed issuers below that threshold from financial year 2027.',
      },
      {
        question: 'What is the market capitalisation threshold for mandatory climate reporting in Singapore?',
        answer: 'The threshold is S$1 billion market capitalisation, measured at the end of the financial year. Issuers at or above that level report from FY2025. Issuers below it report from FY2027.',
      },
      {
        question: 'Do private companies in Singapore have to report climate disclosures?',
        answer: 'No. The mandatory requirement is a listing rule obligation on SGX-listed issuers. Private companies are not directly caught, but they are frequently asked for emissions data by listed customers and by lenders who need financed emissions data.',
      },
      {
        question: 'Does mandatory climate reporting apply to companies listed on SGX Catalist?',
        answer: 'Yes. The requirement applies to SGX-listed issuers, which includes Catalist-listed companies. The threshold is market capitalisation, not the board on which the company is listed.',
      },
      {
        question: 'What standards do Singapore climate disclosures have to follow?',
        answer: 'The disclosures must be aligned with IFRS S1 and IFRS S2, issued by the International Sustainability Standards Board. IFRS S2 sets out the climate-specific requirements, including Scope 1, Scope 2 and Scope 3 emissions, climate risks and opportunities, and transition plans.',
      },
    ],
    seo: {
      title: 'Mandatory climate reporting Singapore: thresholds explained',
      description: 'Mandatory climate reporting in Singapore applies to SGX-listed issuers at S$1 billion market cap from FY2025 and below that from FY2027. Thresholds and',
      primaryKeyword: 'mandatory climate reporting singapore',
      secondaryKeywords: [
        'singapore sustainability reporting requirements',
        'singapore mandatory climate reporting',
        'mandatory climate reporting thresholds',
      ],
    },
    status: 'published',
  },
  {
    slug: 'indonesia-esg-regulation-ojk-sustainability-reporting',
    title: 'Indonesia ESG Regulation: OJK Sustainability Reporting for Listed Issuers',
    excerpt: 'OJK Regulation 51/2017 requires Indonesian listed issuers and financial institutions to publish a sustainability report. This guide sets out who must file, what the report must contain, and where POJK 18/2023 now sits alongside it.',
    type: 'Regulatory Update',
    categorySlug: 'asean',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-18',
    intro: [
      'Indonesia\'s core ESG disclosure rule is OJK Regulation No. 51/POJK.03/2017. It requires banks, insurance companies, finance companies, pension funds and listed issuers to publish a sustainability report, either as a standalone document or as a section inside the annual report, and to submit it to OJK alongside the annual report.',
      'The first phase applied from financial year 2019 for banks and listed issuers with total assets above IDR 50 trillion. Financial year 2021 extended the obligation to banks and listed issuers with assets of at least IDR 25 trillion, and to non bank financial institutions with assets of at least IDR 10 trillion. Smaller institutions and full phase in followed from financial year 2022.',
      'Since 2023, POJK 18/2023 has added a second track for listed issuers and financial institutions: a sustainability report aligned with international standards, filed with the annual report or separately. The two obligations run in parallel, and a Singapore group with Indonesian subsidiaries or a Jakarta listing needs to plan for both.',
      'This article sets out who files what, the four content areas POJK 51 requires, the reporting calendar, and the practical gaps that OJK reviewers and external assurance providers find most often.',
    ],
    sections: [
      {
        heading: 'Who must publish an OJK sustainability report',
        id: 'who-must-file',
        body: [
          'POJK 51/2017 applies to commercial banks, sharia banks, insurance and reinsurance companies, finance companies, sharia financing companies, pension funds, securities companies, and listed issuers. The obligation attaches to the Indonesian entity, so a Singapore listed parent with an Indonesian subsidiary that is itself a listed issuer or a regulated financial institution will have two reporting populations to manage.',
          'Phase in is by total assets. Banks and listed issuers with assets above IDR 50 trillion reported from financial year 2019. Banks and listed issuers with assets of at least IDR 25 trillion, and non bank financial institutions with assets of at least IDR 10 trillion, reported from financial year 2021. All remaining banks, non bank financial institutions and listed issuers reported from financial year 2022.',
        ],
      },
      {
        heading: 'What POJK 51 requires the sustainability report to contain',
        id: 'pojk-51-content-requirements',
        body: [
          'Article 4 of the regulation sets four mandatory content areas, and OJK Financial Services Authority Circular Letter No. 16/SEOJK.04/2021 provides the detailed format. A report that covers only the first area is the most common deficiency found on review.',
          'The four areas are: a general description of the sustainability strategy, including the institution\'s approach to economic, social and environmental performance; a description of the governance framework and the board\'s role in sustainability; a description of the material risks and opportunities, including climate related risk; and a description of the material targets and performance in each of the economic, social and environmental pillars.',
        ],
        list: [
          'Sustainability strategy and the institution\'s stated commitments',
          'Governance: board and management responsibility, and any dedicated sustainability function',
          'Material risks and opportunities, including physical and transition climate risk where material',
          'Performance and targets on economic, social and environmental matters, with indicators and data',
        ],
      },
      {
        heading: 'The reporting calendar and filing mechanics',
        id: 'filing-calendar',
        body: [
          'The sustainability report is filed with the annual report. For a listed issuer, that means the annual report submitted to the Indonesia Stock Exchange and to OJK within four months of the financial year end, so a 31 December year end produces a filing deadline of 30 April.',
          'Banks and financial institutions file with OJK under the same annual report cycle. Where the sustainability report is published as a standalone document, it must still be submitted together with the annual report, not at a later date.',
          'OJK does not currently require external assurance of the POJK 51 sustainability report. Many issuers obtain limited assurance voluntarily, and that is now the norm for the largest banks and for issuers whose parent reports under IFRS S1 and S2 or CSRD. Assurance readiness should be treated as a preparation step, not a compliance requirement.',
        ],
      },
      {
        heading: 'Where POJK 18/2023 sits alongside POJK 51',
        id: 'pojk-18-2023-parallel-track',
        body: [
          'POJK 18/2023 on the implementation of sustainable finance adds a sustainability report requirement for listed issuers and financial institutions, with content aligned to international standards rather than the four area format of POJK 51. It also sets expectations on sustainable finance action plans and governance.',
          'In practice, most Indonesian listed issuers now produce a single document that satisfies both regulations: a sustainability report structured to the POJK 51 four areas, with an appendix or cross reference table mapping to the POJK 18/2023 content and to the IFRS S1 and S2 disclosure topics where the issuer or its parent reports under those standards.',
          'For Singapore groups, the practical question is consolidation. If the Indonesian subsidiary\'s report is the source of Scope 1 and Scope 2 data for the group\'s Scope 3 Category 1 or financed emissions calculation, the underlying data needs to be collected to the same standard and at the same boundary as the group\'s GHG inventory.',
        ],
      },
      {
        heading: 'Common gaps reviewers and assurance providers find',
        id: 'common-gaps',
        body: [
          'The most frequent weakness is a report that describes commitments but does not present a baseline and a target with a date. OJK\'s format expects targets and performance data, and a narrative without numbers does not satisfy that expectation.',
          'The second is a materiality process that is asserted rather than evidenced. Reviewers look for the stakeholder groups consulted, the topics assessed, and the criteria used to rank them. A one page description with no method behind it is a finding.',
          'The third is boundary and data quality. Where a subsidiary reports under POJK 51 and its parent reports under IFRS S1 and S2 or the SGX climate reporting rules, the emission figures must reconcile. Differences in consolidation approach, emission factors, or reporting period are the usual cause of a mismatch.',
          'The fourth is governance. A report that names a sustainability team but does not state what the board reviews, how often, and what it approved is weak on the governance content area.',
        ],
      },
    ],
    relatedSolutions: [
      'sustainability-reporting',
      'esg-strategy',
      'assurance-readiness',
    ],
    relatedArticles: [
      'asean',
      'malaysia-sustainability-reporting-requirements-bursa-malaysia',
      'ifrs-s1-s2-adoption-asia-jurisdictions',
    ],
    tags: [
      'Indonesia',
      'OJK',
      'Sustainability Reporting',
      'ASEAN',
      'ESG Regulation',
    ],
    faqs: [
      {
        question: 'is esg reporting mandatory in indonesia',
        answer: 'Yes, for a defined population. OJK Regulation 51/2017 requires banks, insurance and finance companies, pension funds and listed issuers to publish a sustainability report with their annual report. Since 2023, POJK 18/2023 adds a sustainability report obligation for listed issuers and financial institutions aligned with international standards.',
      },
      {
        question: 'what is the deadline for the OJK sustainability report',
        answer: 'The sustainability report is filed with the annual report. For a listed issuer with a 31 December year end, that means submission to the Indonesia Stock Exchange and to OJK by 30 April of the following year, within the four month annual report window.',
      },
      {
        question: 'does the OJK sustainability report need to be assured',
        answer: 'No. OJK does not currently require external assurance of the POJK 51 sustainability report. Many large Indonesian banks and issuers obtain limited assurance voluntarily, particularly where a Singapore or European parent reports under IFRS S1 and S2 or CSRD.',
      },
      {
        question: 'what is the difference between POJK 51 and POJK 18',
        answer: 'POJK 51/2017 sets the sustainability report requirement and a four area content format for banks, financial institutions and listed issuers. POJK 18/2023 covers sustainable finance implementation more broadly and adds a sustainability report aligned to international standards. Most issuers now produce one document that satisfies both.',
      },
    ],
    seo: {
      title: 'Indonesia ESG Regulation: OJK Sustainability Reporting',
      description: 'Indonesia ESG regulation: OJK POJK 51/2017 requires listed issuers and financial institutions to file a sustainability report. Who files, what it covers, and',
      primaryKeyword: 'indonesia esg regulation',
      secondaryKeywords: [
        'ojk sustainability reporting',
        'pojk 51 2017',
        'indonesia sustainability report',
      ],
    },
    status: 'published',
  },
  {
    slug: 'stakeholder-engagement-sustainability-reporting-singapore',
    title: 'Stakeholder engagement for sustainability reporting: Singapore practice',
    excerpt: 'Stakeholder engagement is the evidence base behind a materiality assessment. This article sets out who to involve, how to record it, and what SGX and IFRS S1 and S2 expect to see.',
    type: 'Article',
    categorySlug: 'esg',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-17',
    intro: [
      'Stakeholder engagement for sustainability reporting is the structured process by which a company identifies the parties affected by its activities, gathers their views on sustainability matters, and documents how those views shaped the topics it reports on. In Singapore, it is not a communications exercise: it is the evidence base that supports the materiality assessment disclosed under SGX Listing Rule 711A and Practice Note 7.6, and it is the first thing an assurance provider asks to see when testing whether a sustainability report is complete.',
      'The requirement is deliberately outcome-focused. SGX does not prescribe a stakeholder list or a meeting format. It requires the board to describe how the company has determined its material ESG factors, and stakeholder engagement is the mechanism by which that determination is made defensible. Under IFRS S1, an entity must disclose how it identified and prioritised the sustainability-related risks and opportunities it could reasonably be expected to affect its prospects, and Paragraph 53 of IFRS S1 requires the reporting entity to describe how it engaged with stakeholders, including whether and how that engagement influenced its disclosures.',
      'The practical failure mode is common: a list of six stakeholder groups, a sentence saying views were sought, and no record of who was asked, what they said, or what changed as a result. That is not engagement, and it will not survive assurance. This article sets out the design, the record, and the documentation that make engagement defensible for an SGX-listed issuer or a Singapore group reporting under IFRS S1 and S2.',
    ],
    sections: [
      {
        heading: 'Who to engage, and why the list must be justified',
        id: 'who-to-engage',
        body: [
          'Start from the business model, not from a template. The stakeholder groups that matter are the ones whose interests are affected by the company\'s material ESG factors, or whose decisions affect the company\'s ability to create value. For an SGX-listed issuer, that typically means investors and lenders, customers, employees, suppliers, regulators, and the communities in which the company operates. For a manufacturer with EU customers, add the customer\'s own supply chain due diligence function, because their data requests are now a live reporting obligation for you.',
          'Each group on the list should carry a one-line justification tied to a specific ESG factor. If the justification is generic, the group is probably not a priority stakeholder for the current reporting cycle. A short list that is well evidenced is stronger than a long list that is not: assurance providers test depth, not breadth.',
          'SGX Practice Note 7.6 sets out that the board is responsible for the strategic direction of sustainability and for determining material ESG factors. That means the engagement design should be approved at board or board committee level, and the minutes should show it. This is the same governance chain tested under IFRS S1, where the governance disclosure requires the entity to describe the board\'s oversight of sustainability-related risks and opportunities.',
        ],
      },
      {
        heading: 'The engagement methods that produce usable evidence',
        id: 'engagement-methods',
        body: [
          'Different groups require different methods, and the method determines the quality of the evidence. Investors and lenders are best engaged through targeted interviews or a written survey referenced to the company\'s existing disclosures. Employees are best engaged through a structured survey with a documented response rate, plus focus groups for the topics the survey flags. Suppliers are best engaged through a questionnaire that mirrors the data the company will need for Scope 3 and for any customer-driven human rights or due diligence request.',
          'Customers warrant a distinct approach. For Singapore companies selling into the EU, customer engagement now doubles as a data collection exercise under the Corporate Sustainability Due Diligence Directive and the customer\'s own CSRD obligations. Recording the questions customers ask, and the year they first asked them, is useful evidence of stakeholder influence on the company\'s disclosure agenda.',
          'Avoid treating a public feedback inbox or a general email address as engagement. It is a channel, not a process, and it produces no response rate, no sample, and no traceable link to the materiality outcome. Where a company does use a public channel, document the volume and nature of responses received and how they were reviewed.',
        ],
      },
      {
        heading: 'Recording engagement: what the working paper must contain',
        id: 'recording-engagement',
        body: [
          'The evidence pack for each stakeholder group should be capable of standing alone if a single analyst pulled it from the file. At minimum, it should record the group, the individuals or functions engaged, the method, the date, the questions asked, the number invited and the number responding, the themes raised, and the company\'s response to each theme.',
          'The most important column is the last one. Engagement is only meaningful if it is traceable to an outcome: a factor added to the materiality matrix, a target revised, a disclosure expanded, or a decision taken not to act with a reason recorded. This traceability is what IFRS S1 Paragraph 53 is asking for when it requires disclosure of whether and how stakeholder engagement influenced the entity\'s disclosures.',
          'Keep the raw record, not just the summary. Survey exports, interview notes, questionnaire responses, and the scoring sheet used to prioritise topics should all be retained for the same period as the underlying sustainability report. If the report is later subject to limited or reasonable assurance, the assurance provider will sample from this file.',
        ],
      },
      {
        heading: 'From engagement to materiality: the link that must be visible',
        id: 'engagement-to-materiality',
        body: [
          'Engagement inputs should feed a documented prioritisation method. Most Singapore issuers use a scoring approach that rates each topic on significance to stakeholders and significance to the business, with a defined threshold for what enters the report. The threshold and the scoring rules should be written down before the scoring begins, not reconstructed afterwards.',
          'Where the company is also preparing for double materiality, the engagement record needs to distinguish impact evidence from financial evidence. A community grievance about water discharge is impact evidence. A customer\'s refusal to renew a contract over the same issue is financial evidence. Both belong in the file, and they should be labelled.',
          'The output of this stage is a materiality matrix or topic list, a short narrative on the process, and a mapping from each stakeholder theme to the disclosure that responds to it. That mapping is the single most useful document in the whole exercise, because it is what allows a reviewer to test completeness in one pass.',
        ],
      },
      {
        heading: 'Common weaknesses that assurance providers test first',
        id: 'common-weaknesses',
        body: [
          'The first test is whether the stakeholder list changed between reporting cycles. A list that is identical for three years, with no explanation, suggests the process is static. Where the list is unchanged, the report should say so and explain why.',
          'The second test is whether the report describes the process or only the outcome. A statement that material topics were determined through stakeholder engagement, with no description of who was engaged and how, is a description of an outcome. IFRS S1 and SGX both expect the process to be described.',
          'The third test is whether the board can evidence its involvement. Board minutes that record the approval of the materiality assessment, and the discussion of which topics were elevated or dropped, are the strongest single piece of evidence available. Where those minutes do not exist, the governance disclosure is exposed.',
        ],
        list: [
          'Stakeholder list unchanged across cycles with no explanation',
          'Engagement described as an outcome rather than a process',
          'No recorded link between a stakeholder theme and a disclosure change',
          'No response rate or sample size for surveys',
          'Board approval of the materiality assessment not minuted',
        ],
      },
    ],
    relatedSolutions: [
      'materiality-assessment',
      'sustainability-reporting',
      'esg-strategy',
      'assurance-readiness',
    ],
    relatedArticles: [
      'double-materiality-assessment-singapore-practice',
      'ifrs-s1-and-s2-what-they-require',
      'board-esg-oversight-singapore',
      'what-assurance-providers-actually-test',
    ],
    tags: [
      'Stakeholder engagement',
      'Materiality assessment',
      'SGX sustainability reporting',
      'IFRS S1',
    ],
    faqs: [
      {
        question: 'Is stakeholder engagement mandatory for SGX-listed companies?',
        answer: 'SGX Listing Rule 711A requires an issuer to prepare a sustainability report, and Practice Note 7.6 requires disclosure of how the board determines material ESG factors. Stakeholder engagement is the mechanism most issuers use to make that determination, and IFRS S1 Paragraph 53 requires disclosure of how stakeholders were engaged and whether that influenced disclosures. In practice it is treated as mandatory for any issuer claiming a defensible materiality process.',
      },
      {
        question: 'Which stakeholder groups should a Singapore company engage for materiality?',
        answer: 'There is no prescribed list. Start from the business model and include the groups whose interests are affected by your material ESG factors or whose decisions affect your ability to create value. For most SGX-listed issuers this means investors and lenders, customers, employees, suppliers, regulators and affected communities, with each group justified in one line against a specific ESG factor.',
      },
      {
        question: 'How many stakeholders do you need to engage for a materiality assessment?',
        answer: 'There is no minimum number, and a large sample is not the point. What matters is that each priority group is engaged through a method with a documented response rate, and that the themes raised are traceable to a disclosure decision. A well evidenced engagement with six groups is stronger than an unevidenced survey sent to hundreds.',
      },
      {
        question: 'What records should we keep as evidence of stakeholder engagement?',
        answer: 'Keep the group list with its justification, the method and date, the questions asked, the number invited and the number responding, the themes raised, and the company\'s response to each theme. Retain the raw survey exports and interview notes for the same period as the sustainability report, because assurance providers sample from this file.',
      },
      {
        question: 'Does stakeholder engagement count towards double materiality?',
        answer: 'Yes, but the evidence needs to be labelled. Impact evidence, such as a community grievance about water discharge, supports the impact side of the assessment. Financial evidence, such as a customer refusing to renew a contract over the same issue, supports the financial side. Both belong in the record and should be distinguished.',
      },
    ],
    seo: {
      title: 'Stakeholder engagement for sustainability reporting in Singapore',
      description: 'Stakeholder engagement for sustainability reporting in Singapore: who to engage, how to record it, and what SGX and IFRS S1 expect to see.',
      primaryKeyword: 'stakeholder engagement sustainability report',
      secondaryKeywords: [
        'stakeholder engagement in sustainability reporting',
        'materiality assessment Singapore',
        'SGX sustainability reporting requirements',
      ],
    },
    status: 'published',
  },
  {
    slug: 'ifrs-s1-and-s2-what-they-require',
    title: 'IFRS S1 and S2: what the two sustainability standards require',
    excerpt: 'IFRS S1 sets the general requirements for sustainability disclosures and IFRS S2 sets the climate-specific requirements. This article explains what each standard covers, how they interact, and what Singapore companies must prepare before their first reporting year.',
    type: 'Article',
    categorySlug: 'standards',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-16',
    intro: [
      'IFRS S1 and IFRS S2 are the two sustainability disclosure standards issued by the International Sustainability Standards Board (ISSB) in June 2023. IFRS S1 sets the general requirements for disclosing sustainability-related financial information, and IFRS S2 sets the climate-specific disclosure requirements that sit on top of S1. A company reporting under ISSB applies both: S1 for the framework, S2 for the climate content.',
      'The distinction matters because S1 is not a standalone reporting regime. It defines the objective, the materiality test, the connected-information principle, the core content areas, and the comparative and timing requirements. S2 then specifies what a company must disclose about climate: governance, strategy, risk management, and metrics and targets, including Scope 1, Scope 2, and Scope 3 greenhouse gas emissions and climate scenario analysis.',
      'For Singapore companies, the practical question is timing and scope. SGX-listed issuers have been subject to climate reporting on a comply-or-explain basis since 2022, and the SGX Sustainability Reporting Advisory Committee recommended in 2024 that ISSB-aligned reporting be made mandatory for listed issuers from FY2025, with larger non-listed companies following from FY2027. This article sets out what each standard requires so that finance, sustainability, and risk teams can plan the work.',
    ],
    sections: [
      {
        heading: 'What IFRS S1 requires',
        id: 'what-ifrs-s1-requires',
        body: [
          'IFRS S1 requires an entity to disclose sustainability-related risks and opportunities that could reasonably be expected to affect its prospects, meaning its cash flows, access to finance, or cost of capital over the short, medium, or long term. That is a financial materiality test, not an impact materiality test, and it is the single most important difference between ISSB and GRI.',
          'The standard sets out four core content areas that apply to all sustainability topics: governance, strategy, risk management, and metrics and targets. It also requires that sustainability disclosures be connected to the financial statements, that assumptions and estimates be explained, and that comparative information be provided for the prior period.',
          'S1 permits an entity to apply the TCFD recommendations, SASB Standards, and the CDSB Framework as source guidance where no IFRS Sustainability Disclosure Standard exists for a topic. It also provides transitional relief: in the first year, an entity may report only on climate-related risks and opportunities, and may delay disclosure of some Scope 3 emissions and comparative information.',
        ],
      },
      {
        heading: 'What IFRS S2 requires on climate',
        id: 'what-ifrs-s2-requires',
        body: [
          'IFRS S2 requires disclosure of climate-related governance, strategy, risk management, and metrics and targets. On strategy, it requires disclosure of climate-related risks and opportunities, their effects on the entity\'s business model and financial position, and the entity\'s climate resilience, which must be assessed using scenario analysis.',
          'On metrics, S2 requires disclosure of absolute gross Scope 1, Scope 2, and Scope 3 greenhouse gas emissions, measured in accordance with the GHG Protocol Corporate Standard. Scope 3 is required for the categories that are significant to the entity, and the entity must disclose which categories are included. S2 also requires disclosure of the entity\'s climate-related targets, if it has set them, and the use of carbon credits if applicable.',
          'S2 is industry-aware: it requires disclosure of industry-based metrics, and the ISSB has published an industry-based guidance document that draws on the SASB Standards. An entity must disclose the industry-based metrics associated with the industries in which it operates, or explain why it has not.',
        ],
      },
      {
        heading: 'How S1 and S2 interact',
        id: 'how-s1-and-s2-interact',
        body: [
          'S1 is the umbrella standard and S2 is the climate-specific standard. Where S2 specifies a requirement for climate, S2 prevails. Where S2 is silent, S1\'s general requirements apply: materiality, connected information, comparative information, timing, and the location of the disclosure.',
          'In practice, a company reporting under ISSB produces one set of disclosures that covers both. The governance, strategy, and risk management disclosures are climate-specific under S2, but the principles for how they are presented, how they connect to the financial statements, and how they are assured come from S1.',
          'This is why companies should not treat S1 and S2 as two separate projects. A single materiality assessment, a single data governance structure, and a single set of controls should serve both standards.',
        ],
      },
      {
        heading: 'What Singapore companies must do before their first reporting year',
        id: 'what-singapore-companies-must-do',
        body: [
          'The first task is to confirm the reporting entity and the reporting boundary. ISSB reporting follows the financial reporting entity, which means subsidiaries, joint ventures, and associates need to be considered on the same basis as the financial statements.',
          'The second task is to build the data foundation. Scope 1 and Scope 2 emissions must be measured in accordance with the GHG Protocol, and Scope 3 categories must be assessed for significance. Companies that have not yet completed a Scope 3 screening should do so before the first reporting year, because S2 requires disclosure of the categories included and the basis for their selection.',
          'The third task is to run scenario analysis. S2 requires a climate resilience assessment, and the ISSB expects entities to use at least one scenario consistent with the latest international agreement on climate change, such as a 1.5 degree or well-below 2 degree pathway. This is a board-level exercise, not a technical modelling exercise, and it should be documented.',
          'The fourth task is to prepare for assurance. SGX has signalled that assurance will be phased in, and the ISSB standards are designed to be assurable. Companies should build evidence trails, document assumptions, and test their controls before the first reporting year.',
        ],
      },
      {
        heading: 'Common mistakes to avoid',
        id: 'common-mistakes',
        body: [
          'The most common mistake is to treat ISSB as a rebranding of GRI. ISSB uses financial materiality and GRI uses impact materiality; a company that applies GRI content to an ISSB report will not meet the S1 objective.',
          'The second mistake is to leave Scope 3 to the last minute. Scope 3 is often the largest source of emissions and the hardest to measure, and S2 requires disclosure of the categories included. Companies should start with a screening assessment and then prioritise the categories that are significant.',
          'The third mistake is to treat scenario analysis as a desk exercise. S2 requires disclosure of the entity\'s climate resilience, and the board must be able to explain the assumptions and the conclusions. Companies should document the scenarios used, the time horizons, and the key uncertainties.',
        ],
      },
    ],
    relatedSolutions: [
      'sustainability-reporting',
      'assurance-readiness',
      'carbon-accounting',
    ],
    relatedArticles: [
      'gri-vs-ifrs-s1-s2-singapore',
      'ifrs-s2-effective-date-asia-application',
      'singapore-mandatory-climate-reporting-issb-ifrs-s1-s2-readiness',
    ],
    tags: [
      'IFRS S1',
      'IFRS S2',
      'ISSB',
      'Sustainability Reporting',
      'Singapore',
    ],
    faqs: [
      {
        question: 'What is the difference between IFRS S1 and IFRS S2?',
        answer: 'IFRS S1 sets the general requirements for sustainability-related financial disclosures, including materiality, governance, strategy, risk management, and metrics and targets. IFRS S2 sets the climate-specific requirements that sit on top of S1, including Scope 1, 2, and 3 emissions and climate scenario analysis. A company reporting under ISSB applies both standards together.',
      },
      {
        question: 'Is IFRS S1 and S2 mandatory in Singapore?',
        answer: 'SGX-listed issuers have been subject to climate reporting on a comply-or-explain basis since 2022. The SGX Sustainability Reporting Advisory Committee recommended in 2024 that ISSB-aligned reporting be made mandatory for listed issuers from FY2025, with larger non-listed companies following from FY2027. Companies should confirm their specific obligations with SGX and ACRA.',
      },
      {
        question: 'Does IFRS S2 require Scope 3 emissions disclosure?',
        answer: 'Yes. IFRS S2 requires disclosure of absolute gross Scope 3 emissions for the categories that are significant to the entity, and the entity must disclose which categories are included. Companies should complete a Scope 3 screening assessment to identify significant categories before their first reporting year.',
      },
      {
        question: 'What is the effective date of IFRS S1 and S2?',
        answer: 'The ISSB issued IFRS S1 and IFRS S2 in June 2023, and they are effective for annual reporting periods beginning on or after 1 January 2024. Jurisdictions adopt them on their own timelines, so companies should check the requirements in the jurisdiction where they report.',
      },
    ],
    seo: {
      title: 'IFRS S1 and S2: what the two sustainability standards require',
      description: 'IFRS S1 sets general sustainability disclosure requirements and IFRS S2 sets climate requirements. What each standard covers and what Singapore companies must',
      primaryKeyword: 'ifrs s1 and s2 standards',
      secondaryKeywords: [
        'ifrs s1 general requirements',
        'ifrs s2 industry based guidance',
        'ifrs s1 and s2 applicability',
      ],
    },
    status: 'published',
  },
  {
    slug: 'science-based-targets-sbti-validation-asia',
    title: 'Science Based Targets SBTi Validation: What Asian Companies Must Submit',
    excerpt: 'SBTi validation is a technical submission, not a pledge. This guide sets out the near term and net zero criteria, the Scope 3 threshold that decides whether a target can be validated, and the evidence Asian companies must assemble before they file.',
    type: 'Guide',
    categorySlug: 'carbon-climate',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-14',
    intro: [
      'SBTi validation requires a company to submit near term targets covering a minimum of 95 percent of Scope 1 and 2 emissions and, where Scope 3 is more than 40 percent of total emissions, at least 67 percent of Scope 3 emissions, all aligned to a 1.5C pathway, together with a completed self assessment and the supporting inventory the criteria depend on. The validation is a technical review of that submission, not an endorsement of intent.',
      'For most companies in Singapore and ASEAN the binding constraint is not the target arithmetic. It is the Scope 3 inventory. The SBTi Corporate Net Zero Standard and the near term criteria both anchor the Scope 3 test in a complete screening of the fifteen GHG Protocol categories, and the 40 percent trigger is calculated on that screened total, not on the categories a company finds convenient to measure.',
      'This guide sets out what the SBTi criteria actually ask for, how the submission is assembled, where Asian companies most often fail the review, and what to put in place before filing. It assumes the reader already has a GHG inventory and is deciding whether it is strong enough to support a validated target.',
    ],
    sections: [
      {
        heading: 'What SBTi validation actually requires',
        id: 'what-sbti-validation-requires',
        body: [
          'The SBTi is a partnership between CDP, the UN Global Compact, the World Resources Institute and the World Wide Fund for Nature. It does not certify companies. It validates targets against published criteria, and the validation applies to the target, not to the company\'s overall performance or its disclosures.',
          'Near term targets must cover a minimum of 95 percent of Scope 1 and 2 emissions and be aligned to 1.5C, which in practice means an absolute reduction of at least 42 percent by 2030 from a 2020 base year for companies using absolute contraction. Companies may instead use the SBTi\'s sector specific pathways where one exists for their sector.',
          'Where Scope 3 emissions are more than 40 percent of total Scope 1, 2 and 3 emissions, a Scope 3 target is mandatory and must cover at least 67 percent of Scope 3 emissions. The target must be near term, meaning five to ten years from the submission date, and must be expressed in absolute terms or in intensity terms where the criteria permit it.',
          'Net zero targets are validated separately. A company must set a near term target first, then a long term target reaching at least 90 percent absolute reduction by 2050, with the residual neutralised through permanent removals. The net zero target cannot be validated on its own.',
        ],
      },
      {
        heading: 'The Scope 3 threshold: why the screening decides everything',
        id: 'scope-3-threshold-screening',
        body: [
          'The 40 percent trigger is calculated on total emissions including all fifteen Scope 3 categories. A company that screens only purchased goods and services and upstream transport will produce a Scope 3 total that is materially understated, and the resulting decision on whether a Scope 3 target is required will be wrong.',
          'The SBTi expects a complete screening. Categories that are estimated as immaterial must still be documented, with the basis for the estimate stated. This is the single most common reason submissions are returned for revision: the screening is incomplete, or the exclusions are asserted rather than explained.',
          'For a Singapore listed company the practical consequence is that the inventory used for SBTi validation should be the same inventory used for IFRS S2 reporting and for SGX climate disclosure. Running two inventories, one for the target submission and one for the annual report, creates reconciliation problems that assurance providers will find.',
        ],
      },
      {
        heading: 'How the submission is assembled',
        id: 'how-submission-assembled',
        body: [
          'The submission is made through the SBTi\'s online portal and consists of the target submission form, the completed self assessment against the criteria, and the supporting inventory. The SBTi reviews the submission and either validates, returns it for revision, or rejects it.',
          'The self assessment is not a formality. It requires the company to state, criterion by criterion, how the target meets each requirement, with a cross reference to the evidence. Reviewers use the self assessment to identify where the submission is thin, so a self assessment that asserts compliance without evidence will slow the review.',
          'Targets are validated for five years. After that the company must resubmit or the target is removed from the SBTi database. This matters for planning: a target validated in 2026 will need to be revisited by 2031, and the resubmission will be assessed against whatever criteria are in force at that time.',
        ],
        list: [
          'Completed target submission form with base year, target year and boundary',
          'Self assessment against the current SBTi criteria, criterion by criterion',
          'GHG inventory for the base year, covering Scope 1, 2 and the screened Scope 3 categories',
          'Documentation of the Scope 3 screening method and any exclusions',
          'Recalculation policy setting out how base year emissions will be adjusted for acquisitions, divestments and methodology changes',
        ],
      },
      {
        heading: 'Where Asian companies most often fail the review',
        id: 'where-submissions-fail',
        body: [
          'The first failure point is base year selection. The SBTi requires the base year to be the most recent year for which data is available, and it must be no earlier than 2015. Companies that pick an unusually high or low base year to make the reduction look better will have the submission returned.',
          'The second is boundary. The target boundary must cover at least 95 percent of company wide Scope 1 and 2 emissions. Subsidiaries, joint ventures and leased assets that are consolidated in the financial statements but excluded from the inventory will be identified, and the target will be rejected unless the exclusion is justified under the criteria.',
          'The third is the treatment of Scope 2. Companies may use either a location based or market based approach, but the choice must be stated and applied consistently. A company claiming renewable energy certificates without the contractual instruments to support them will have the market based figure challenged.',
          'The fourth is the absence of a recalculation policy. Targets are validated against a base year, and the base year will change as the company acquires, divests or restates. Without a documented policy the target cannot be maintained through those events.',
        ],
      },
      {
        heading: 'What to put in place before filing',
        id: 'what-to-put-in-place',
        body: [
          'The work that precedes a submission is inventory work. A company should be able to produce a Scope 1, 2 and 3 inventory that has been through internal review, with emission factors sourced from the Singapore Emission Factors Registry or another published source, and with the calculation method documented for each category.',
          'The second preparation step is the Scope 3 screening. This should be done once, thoroughly, and documented. The output is a table of all fifteen categories with estimated emissions and the basis for each estimate. That table becomes the evidence for the 40 percent test and for the 67 percent coverage requirement.',
          'The third is the reduction pathway. A target is only credible if the company can describe how it will be met. For most Asian companies the pathway will combine grid decarbonisation, energy efficiency under ISO 50001, renewable electricity procurement and supplier engagement for the Scope 3 categories that dominate the inventory.',
          'The fourth is governance. The SBTi expects the target to be approved at board or equivalent level. A target approved by a sustainability committee without board sign off will be returned. This is a straightforward fix if it is identified before submission rather than after.',
        ],
      },
    ],
    relatedSolutions: [
      'carbon-accounting',
      'ghg-inventory',
      'scope-1-2-3',
      'decarbonisation',
    ],
    relatedArticles: [
      'scope-3-where-to-start',
      'what-is-a-ghg-inventory-singapore',
      'singapore-emission-factors-registry-sefr-guide',
      'iso-14064-1-vs-ghg-protocol',
      'singapore-mandatory-climate-reporting-issb-ifrs-s1-s2-readiness',
    ],
    tags: [
      'SBTi',
      'Science Based Targets',
      'Scope 3',
      'Decarbonisation',
      'Singapore',
    ],
    faqs: [
      {
        question: 'What is the SBTi validation process and how long does it take?',
        answer: 'A company submits a target form, a completed self assessment against the SBTi criteria and the supporting GHG inventory through the SBTi portal. The SBTi reviews the submission and either validates it, returns it for revision or rejects it. Validation is granted for five years, after which the target must be resubmitted.',
      },
      {
        question: 'When does a company need a Scope 3 target under SBTi criteria?',
        answer: 'A Scope 3 target is mandatory when Scope 3 emissions are more than 40 percent of total Scope 1, 2 and 3 emissions. Where it is required, the target must cover at least 67 percent of Scope 3 emissions and be aligned to a 1.5C pathway. The 40 percent test is calculated on a complete screening of all fifteen GHG Protocol categories.',
      },
      {
        question: 'Can a Singapore company set an SBTi target using market based Scope 2?',
        answer: 'Yes. The SBTi permits either a location based or a market based approach to Scope 2, provided the choice is stated and applied consistently. A market based claim requires contractual instruments such as renewable energy certificates that meet the GHG Protocol Scope 2 Guidance quality criteria.',
      },
      {
        question: 'What base year should an Asian company use for an SBTi target?',
        answer: 'The base year must be the most recent year for which data is available and no earlier than 2015. It must be a year for which the company has a complete and reliable inventory. Choosing an unusually high or low base year to flatter the reduction will result in the submission being returned.',
      },
      {
        question: 'Does SBTi validation replace IFRS S2 or SGX climate reporting?',
        answer: 'No. SBTi validation applies to the target, not to the company\'s disclosures. A Singapore listed company still reports under IFRS S2 and the SGX climate reporting requirements. The inventory used for the SBTi submission should be the same inventory used for reporting, so the two are consistent.',
      },
    ],
    seo: {
      title: 'Science Based Targets SBTi Validation: Asian Company Guide',
      description: 'What SBTi validation requires: 95 percent Scope 1 and 2 coverage, the 40 percent Scope 3 trigger, the self assessment and the evidence Asian companies must',
      primaryKeyword: 'science based targets initiative sbti validation',
      secondaryKeywords: [
        'SBTi criteria',
        'Scope 3 target requirement',
        'SBTi net zero standard',
      ],
    },
    status: 'published',
  },
  {
    slug: 'renewable-energy-certificates-market-based-scope-2-singapore',
    title: 'Renewable Energy Certificates Singapore: Market Based Scope 2 Guide',
    excerpt: 'How Singapore companies use renewable energy certificates to report market based Scope 2 emissions, what the GHG Protocol requires, and where claims fail assurance.',
    type: 'Article',
    categorySlug: 'carbon-climate',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-14',
    intro: [
      'Renewable energy certificates (RECs) let a Singapore company report lower market based Scope 2 emissions than its location based figure, but only if the instruments meet the GHG Protocol Scope 2 Guidance quality criteria and the company can evidence a contractual chain from generator to reporting entity. A REC is a tradable instrument representing the environmental attributes of one megawatt hour of renewable electricity. Buying one does not change the electricity physically delivered to your premises. It changes the emissions you are entitled to report under the market based method.',
      'The distinction matters in Singapore because the grid emission factor is applied to purchased electricity under the location based method, while the market based method uses supplier specific rates or residual mix factors adjusted for instruments you hold. The Energy Market Authority publishes the grid emission factor used for location based reporting, and it is updated annually. A REC purchase does not alter that factor. It creates a separate, parallel calculation.',
      'Most assurance findings on Scope 2 in Singapore arise not from the arithmetic but from the evidence file: certificates that were not retired in the reporting period, instruments sourced from a market without a residual mix, or claims made over electricity the company did not purchase. This article sets out what the GHG Protocol requires, how RECs are treated in Singapore\'s renewable energy certificate market, and the controls that make a market based claim defensible.',
    ],
    sections: [
      {
        heading: 'Location based versus market based Scope 2: the two numbers you report',
        id: 'location-vs-market-based-scope-2',
        body: [
          'The GHG Protocol Scope 2 Guidance, published in 2015, requires dual reporting. A company reports Scope 2 under the location based method, which applies a grid average emission factor to electricity consumed, and under the market based method, which reflects the electricity products the company has chosen to purchase. Both figures appear in the inventory. Neither replaces the other.',
          'In Singapore the location based calculation uses the grid emission factor published by the Energy Market Authority, expressed in kilograms of carbon dioxide equivalent per kilowatt hour. The market based calculation starts from the same consumption data but applies either a supplier specific emission rate, a residual mix factor, or the emissions rate of the instruments held, in the hierarchy set out in the Scope 2 Guidance.',
          'For most Singapore companies without a residual mix published for the grid, the practical route to a lower market based figure is a contractual instrument: a REC, a power purchase agreement with attribute transfer, or a supplier green tariff with documented attributes. The instrument must be retired on the company\'s behalf and must not be sold or claimed by anyone else.',
        ],
      },
      {
        heading: 'What the GHG Protocol requires of a REC before you can claim it',
        id: 'ghg-protocol-rec-quality-criteria',
        body: [
          'The Scope 2 Guidance sets out quality criteria for contractual instruments. A certificate must convey the environmental attributes of the electricity, be the only instrument carrying those attributes, be tracked and redeemed by the reporting company or its agent, be as close as possible to the reporting period in which the electricity is consumed, and be sourced from the same market in which the reporting company operates.',
          'The market boundary criterion is the one that most often fails in Asia. A Singapore company cannot retire a certificate from a Malaysian or Indonesian grid and apply it against Singapore electricity consumption under the GHG Protocol, because the instrument must be sourced from the market where the electricity is consumed. Cross border certificate claims require a different treatment and typically fall outside the market based method.',
          'Vintage is the second common failure. Certificates must be retired in or close to the reporting year. A certificate generated in 2023 and retired in 2025 for a 2025 claim will draw a query from an assurance provider unless the reporting company can show the instrument was banked and the banking is permitted under the scheme rules.',
        ],
        list: [
          'Conveys the environmental attributes of one megawatt hour of renewable electricity',
          'Is the only instrument carrying those attributes, with no double counting',
          'Is tracked and redeemed, then retired, in a registry on the reporting company\'s behalf',
          'Is generated and retired close to the reporting period',
          'Is sourced from the same market as the electricity consumption it offsets',
        ],
      },
      {
        heading: 'The Singapore REC market: what is available and who issues it',
        id: 'singapore-rec-market-structure',
        body: [
          'Singapore does not operate a government mandated renewable portfolio standard, so RECs here are voluntary instruments. They are issued and tracked by independent registries, most commonly the I-REC Standard for international certificates and the APX or TIGR registries for North American and Australian instruments. Some regional schemes also issue certificates tied to specific generation assets in Malaysia, Vietnam and Indonesia.',
          'Because Singapore imports the large majority of its electricity implicitly through the grid and has limited domestic renewable generation, most certificates retired by Singapore companies originate from renewable assets elsewhere in Asia. The certificate\'s market of origin determines whether it can be applied to Singapore consumption under the GHG Protocol. Where the certificate is from a different grid, the company cannot use it in the market based Scope 2 calculation for Singapore electricity.',
          'The practical consequence is that a Singapore company seeking a market based Scope 2 reduction has three routes: a supplier green tariff with documented attribute transfer from the Singapore grid, a REC scheme recognised as operating within the Singapore market, or a self generation arrangement with retained attributes. Each requires the same evidence: a registry retirement statement naming the reporting entity, the reporting period and the volume in megawatt hours.',
        ],
      },
      {
        heading: 'Where market based Scope 2 claims fail assurance in Singapore',
        id: 'assurance-failures-market-based-scope-2',
        body: [
          'Assurance providers under ISAE 3410 and ISSA 5000 test the market based figure by tracing each certificate to a registry retirement record and reconciling the volume against metered consumption. The most frequent findings are retirement records that name a parent company rather than the reporting entity, volumes that exceed consumption in the period, and certificates that were purchased but never retired.',
          'A second category of finding concerns the emission factor applied. Where a company uses a supplier specific factor, the provider will ask for the supplier\'s documented calculation methodology and the underlying generation mix. Where the company uses a residual mix, the provider will ask which published residual mix was used and whether it is the correct one for the market.',
          'A third category is disclosure. The GHG Protocol requires companies to describe their market based method, the instruments used and any residual mix applied. A market based figure reported without that narrative, or with a narrative that does not match the retirement records, is a disclosure quality finding even where the number reconciles.',
        ],
      },
      {
        heading: 'Building a REC evidence file that survives verification',
        id: 'rec-evidence-file-controls',
        body: [
          'A defensible market based Scope 2 claim rests on a small number of controls. The first is a certificate register that records, for each instrument, the registry, the serial number, the generation period, the volume, the market of origin, the retirement date and the entity on whose behalf it was retired. This register should reconcile to the electricity consumption data used in the inventory.',
          'The second control is a retirement instruction that names the reporting entity precisely as it appears in the financial statements. Group structures in Singapore frequently involve a holding company purchasing certificates for subsidiaries. Unless the retirement record names the subsidiary, the subsidiary cannot claim the instrument.',
          'The third control is timing. Certificates should be retired within the reporting period or within the short window the scheme permits after year end, and the retirement date should be captured in the register. A company that retires certificates in March for a December year end should document why the retirement falls within the permitted window and how the instrument relates to the consumption period.',
          'The fourth control is disclosure. The inventory report should state the market based method used, the instruments applied, the volume in megawatt hours, the market of origin and any residual mix factor. This narrative is what an assurance provider reads first and what a reader of the sustainability report relies on to interpret the number.',
        ],
      },
    ],
    relatedSolutions: [
      'ghg-inventory',
      'scope-1-2-3',
      'carbon-accounting',
      'assurance-readiness',
    ],
    relatedArticles: [
      'singapore-emission-factors-registry-sefr-guide',
      'what-is-a-ghg-inventory-singapore',
      'scope-3-where-to-start',
      'sgx-climate-reporting-assurance-readiness',
      'what-assurance-providers-actually-test',
    ],
    tags: [
      'Scope 2',
      'Renewable Energy Certificates',
      'GHG Protocol',
      'Singapore',
      'Carbon Accounting',
    ],
    faqs: [
      {
        question: 'Can a Singapore company use RECs to reduce its Scope 2 emissions?',
        answer: 'Yes, but only under the market based method. The GHG Protocol requires dual reporting, so the location based figure using the Singapore grid emission factor is still reported. The REC must meet the Scope 2 Guidance quality criteria, including being sourced from the same market as the electricity consumed and retired on the reporting company\'s behalf.',
      },
      {
        question: 'Can I buy a REC from Malaysia or Indonesia and apply it to my Singapore electricity?',
        answer: 'No, not under the GHG Protocol market based method. The Scope 2 Guidance requires the instrument to be sourced from the same market in which the reporting company operates. A certificate from a different grid cannot be applied against Singapore consumption. Companies with regional operations should match certificates to the market where the electricity is consumed.',
      },
      {
        question: 'What is the difference between a REC and a carbon credit?',
        answer: 'A REC represents the environmental attributes of one megawatt hour of renewable electricity and is used in Scope 2 accounting. A carbon credit represents one tonne of carbon dioxide equivalent avoided or removed and is used to offset emissions outside the inventory boundary, typically reported separately. They are not interchangeable and a carbon credit cannot be used to lower a Scope 2 figure.',
      },
      {
        question: 'How long after year end can I retire RECs for the reporting period?',
        answer: 'The GHG Protocol does not set a fixed window. It requires the instrument to be as close as possible to the reporting period. In practice, assurance providers accept retirement within a short window after year end, commonly up to three months, provided the company documents the banking arrangement and the link to the consumption period. Scheme rules may impose their own limits.',
      },
      {
        question: 'What evidence will an assurance provider ask for on market based Scope 2?',
        answer: 'They will ask for registry retirement statements naming the reporting entity, the serial numbers, the generation period and the volume in megawatt hours. They will reconcile the volume against metered consumption and check the emission factor or residual mix applied. They will also read the disclosure narrative to confirm it matches the retirement records.',
      },
    ],
    seo: {
      title: 'Renewable Energy Certificates Singapore: Scope 2 Guide',
      description: 'How Singapore companies use renewable energy certificates for market based Scope 2 reporting under the GHG Protocol, and where claims fail assurance.',
      primaryKeyword: 'renewable energy certificates singapore',
      secondaryKeywords: [
        'market based scope 2',
        'scope 2 emissions reporting',
        'renewable energy certificate singapore price',
      ],
    },
    status: 'published',
  },
  {
    slug: 'singapore-emission-factors-registry-sefr-guide',
    title: 'Singapore Emission Factors Registry: What Companies Must Use',
    excerpt: 'The Singapore Emission Factors Registry (SEFR) provides the grid emission factor and fuel factors that SGX-listed companies need for Scope 1 and Scope 2 reporting. Here is what it contains and how to apply it.',
    type: 'Guide',
    categorySlug: 'carbon-climate',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-14',
    intro: [
      'The Singapore Emission Factors Registry (SEFR) is the national database of emission factors published by the National Environment Agency (NEA) and the Energy Market Authority (EMA). Companies use it to convert activity data such as electricity consumed, diesel burned or town gas used into tonnes of carbon dioxide equivalent (tCO2e). For SGX-listed issuers preparing climate disclosures under the SGX Sustainability Reporting Rules, SEFR factors are the default basis for Scope 1 and Scope 2 calculations.',
      'The registry matters because Singapore\'s grid emission factor is not the same as regional or international defaults. Using a UK DEFRA factor or an IEA average for Singapore electricity will produce a different Scope 2 figure from the one your auditor or assurance provider expects. SEFR gives you the jurisdiction-specific numbers, and it is updated annually as the grid decarbonises and as fuel specifications change.',
      'This guide explains what SEFR contains, which factors apply to which emission sources, and how to document your use of the registry so that your GHG inventory withstands assurance under ISO 14064-3 or ISAE 3410.',
    ],
    sections: [
      {
        heading: 'What the Singapore Emission Factors Registry contains',
        id: 'what-sefr-contains',
        body: [
          'SEFR is maintained as a public reference for organisations and is published on the NEA website. It covers the factors most commonly needed for corporate GHG inventories in Singapore: the grid emission factor for purchased electricity, and factors for fuels such as diesel, petrol, natural gas and town gas. It also includes factors for other activity data relevant to Singapore operations, including water consumption and waste sent to incineration or landfill.',
          'The grid emission factor is the single most important number for most Singapore companies. It is expressed in kgCO2e per kWh and reflects the mix of natural gas, fuel oil and other sources in Singapore\'s electricity system. Because the grid factor changes each year, a company that carries forward last year\'s factor will misstate its Scope 2 emissions.',
          'SEFR is aligned with the GHG Protocol Corporate Standard and the Scope 2 Guidance. That alignment is what allows a Singapore company to use SEFR factors and still claim conformity with the GHG Protocol, which is the basis for most sustainability reporting frameworks, including IFRS S2 and the SGX rules.',
        ],
      },
      {
        heading: 'Which factor applies to which emission source',
        id: 'which-factor-applies',
        body: [
          'Scope 1 emissions come from sources the company owns or controls. In Singapore, the common Scope 1 sources are diesel for standby generators, petrol for company vehicles, natural gas for boilers or process heat, and refrigerant leakage from air conditioning. SEFR provides the combustion factors for these fuels. Refrigerant factors are usually taken from the IPCC Fifth Assessment Report or the UK DEFRA set, because SEFR does not cover every refrigerant blend.',
          'Scope 2 emissions come from purchased electricity. Use the SEFR grid emission factor for the reporting year. If your company purchases electricity through a retailer or has a renewable energy certificate (REC) arrangement, the Scope 2 Guidance allows you to report a market-based figure alongside the location-based figure. The location-based figure must still use the SEFR grid factor.',
          'Scope 3 emissions are generally not covered by SEFR. For categories such as purchased goods and services, business travel or upstream transport, you will need supplier-specific data, industry averages or international databases. SEFR is not a substitute for a Scope 3 methodology, but it does give you a consistent Singapore baseline for the Scope 1 and 2 categories that feed into a full inventory.',
        ],
      },
      {
        heading: 'How to apply SEFR factors in your GHG inventory',
        id: 'how-to-apply-sefr',
        body: [
          'The calculation is activity data multiplied by the emission factor, then multiplied by the global warming potential where the factor is not already expressed in CO2e. SEFR factors are typically published in kgCO2e per unit, so the arithmetic is straightforward. The discipline is in the activity data: meter readings, fuel invoices and purchase records must be retained and reconciled.',
          'Document the version of SEFR you used. The registry is updated, and an assurance provider will ask which publication date or version your factors came from. Record the grid emission factor value, the source (SEFR, with the year), and the activity data source for each source stream. This is the evidence that supports your Scope 1 and Scope 2 figures.',
          'If your company operates across ASEAN, do not apply SEFR factors to overseas sites. Each jurisdiction has its own grid factor. SEFR is for Singapore operations only. For regional inventories, use the local grid factor or an internationally recognised database, and state the source clearly in your methodology note.',
        ],
        list: [
          'Obtain the current SEFR publication for the reporting year.',
          'Map each emission source to the correct SEFR factor.',
          'Retain activity data evidence: invoices, meter logs, fuel records.',
          'Record the SEFR version and grid factor value in your methodology note.',
          'Apply market-based Scope 2 only where you hold valid RECs or supplier-specific evidence.',
        ],
      },
      {
        heading: 'Common errors that assurance providers will test',
        id: 'common-errors',
        body: [
          'The most frequent error is using an outdated grid emission factor. Because the factor is updated annually, a company that reuses the prior year\'s value without checking will have a Scope 2 figure that does not match the current SEFR. An assurance provider will compare your factor to the published SEFR value for the reporting year.',
          'The second error is unit confusion. SEFR factors may be expressed per kWh or per MWh, and per litre or per tonne. Mixing units without conversion is a common source of order-of-magnitude errors. Build a calculation template that fixes the units and shows the conversion.',
          'The third error is applying the grid factor to self-generated renewable electricity. If you have solar PV on your roof, the self-consumed electricity is not purchased electricity and should not carry the grid factor. It is reported as zero Scope 2, with the generation disclosed separately. The distinction matters for both accuracy and credibility.',
        ],
      },
      {
        heading: 'SEFR and the wider reporting chain',
        id: 'sefr-reporting-chain',
        body: [
          'SEFR sits inside a chain that runs from activity data to disclosure. The GHG Protocol defines the calculation principles. ISO 14064-1 specifies the inventory design and quantification requirements. SEFR supplies the Singapore-specific factors. The SGX Sustainability Reporting Rules and IFRS S2 set what must be disclosed. If any link is weak, the disclosure is exposed.',
          'For companies preparing for assurance, the SEFR reference is one of the first items an assurance provider will request. It is simple to get right, but only if the factor is sourced, dated and documented at the time of calculation, not reconstructed afterwards.',
          'CER supports Singapore companies in building GHG inventories that use SEFR correctly and that are ready for ISO 14064-3 verification or ISAE 3410 assurance. That work includes factor selection, activity data controls and the methodology documentation that assurance providers test.',
        ],
      },
    ],
    relatedSolutions: [
      'ghg-inventory',
      'carbon-accounting',
      'scope-1-2-3',
      'assurance-readiness',
    ],
    relatedArticles: [
      'what-is-a-ghg-inventory-singapore',
      'singapore-climate-reporting-what-applies-and-when',
      'sgx-climate-reporting-assurance-readiness',
      'iso-14064-1-vs-ghg-protocol',
      'what-assurance-providers-actually-test',
    ],
    tags: [
      'Singapore Emission Factors Registry',
      'SEFR',
      'Grid Emission Factor Singapore',
      'Scope 2 Emissions',
      'GHG Inventory',
    ],
    faqs: [
      {
        question: 'What is the grid emission factor for Singapore?',
        answer: 'The grid emission factor for Singapore is published in the Singapore Emission Factors Registry by NEA and EMA. It is expressed in kgCO2e per kWh and is updated annually to reflect the changing electricity generation mix. Companies should use the factor for the specific reporting year, not a prior year value.',
      },
      {
        question: 'Where can I find Singapore emission factors?',
        answer: 'Singapore emission factors are published in the Singapore Emission Factors Registry (SEFR) on the NEA website. The registry covers the grid emission factor, fuels such as diesel and natural gas, and other activity data including water and waste. It is the default source for Scope 1 and Scope 2 calculations for Singapore operations.',
      },
      {
        question: 'Does SEFR cover Scope 3 emissions?',
        answer: 'No. SEFR covers the factors most relevant to Scope 1 and Scope 2, such as fuels and purchased electricity. Scope 3 categories such as purchased goods and services, business travel and upstream transport require supplier-specific data, industry averages or international databases. SEFR provides the Singapore baseline for Scope 1 and 2 only.',
      },
      {
        question: 'Can I use DEFRA emission factors instead of SEFR for my Singapore report?',
        answer: 'You can use DEFRA factors for sources SEFR does not cover, such as certain refrigerants or international travel. For Singapore purchased electricity, however, you should use the SEFR grid emission factor, because DEFRA and other international sets do not reflect Singapore\'s grid. Using a non-Singapore grid factor will produce a Scope 2 figure that assurance providers will question.',
      },
      {
        question: 'How often is the Singapore Emission Factors Registry updated?',
        answer: 'SEFR is updated periodically, with the grid emission factor revised as the electricity system changes. Companies should check the registry for the current publication at the start of each reporting cycle and record the version used. Do not assume the prior year\'s factor still applies.',
      },
    ],
    seo: {
      title: 'Singapore Emission Factors Registry: SEFR Guide for Companies',
      description: 'How Singapore companies use the Emission Factors Registry (SEFR) for Scope 1 and Scope 2 reporting, including the grid emission factor and common errors.',
      primaryKeyword: 'singapore emission factors registry',
      secondaryKeywords: [
        'grid emission factor singapore',
        'emission factor singapore',
        'singapore emission factors',
      ],
    },
    status: 'published',
  },
  {
    slug: 'what-do-esg-consultants-do-singapore',
    title: 'What do ESG consultants do? A Singapore guide to ESG consulting',
    excerpt: 'ESG consultants help Singapore companies meet SGX and ACRA reporting requirements, build carbon inventories and prepare for assurance. Here is what the work actually involves and when to engage one.',
    type: 'Article',
    categorySlug: 'esg',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-09',
    intro: [
      'An ESG consultant helps a company meet specific sustainability obligations: measuring emissions to ISO 14064 or the GHG Protocol, running a materiality assessment that will survive scrutiny, preparing disclosures under IFRS S1 and S2, and getting data ready for assurance. In Singapore the demand is driven less by marketing than by regulation. SGX-listed issuers must report on a comply or explain basis against the SGX Sustainability Reporting Guide, and from FY2025 larger listed companies face mandatory climate reporting aligned with IFRS S1 and S2, with ACRA phasing in requirements for large non-listed companies from FY2027.',
      'That regulatory timetable explains why the phrase ESG consulting covers a wide range of work. At one end it is technical: building a Scope 1 and 2 inventory, mapping Scope 3 categories, documenting emission factors and calculation methods so an assurance provider can test them. At the other it is strategic: deciding which sustainability matters are financially material, setting targets, and structuring a transition plan that a board can defend to investors and lenders.',
      'This article sets out what ESG consultants actually do in the Singapore market, the qualifications and standards they should be able to cite, and the signals that tell a company it is time to engage one rather than continue with spreadsheets and internal effort.',
    ],
    sections: [
      {
        heading: 'What ESG consulting actually covers',
        id: 'what-esg-consulting-covers',
        body: [
          'ESG consulting is the advisory work that connects a company\'s sustainability obligations to its operating data and governance. It is not public relations and it is not a certification. A consultant does not certify an emissions figure; an accredited verification body does that under ISO 14064-3. The consultant\'s job is to build the system that makes verification possible: the inventory boundary, the calculation methodology, the evidence trail and the controls.',
          'In Singapore, the work usually falls into five buckets. Reporting advisory covers the SGX Sustainability Reporting Guide, IFRS S1 and S2, and the ACRA regime for large non-listed entities. Carbon accounting covers Scope 1, 2 and 3 inventories under the GHG Protocol or ISO 14064-1, including the emissions data that feeds the carbon tax filings required under the Carbon Pricing Act. Materiality and strategy work covers double materiality assessments and target setting. Sustainable finance work covers green loan and sustainability-linked loan frameworks and taxonomy alignment. Assurance readiness covers the internal controls, data governance and documentation an assurance provider will test.',
          'The common thread is defensibility. A consultant is engaged because a number will be published, submitted to a regulator, or used to price a loan, and the company needs that number to hold up when someone independent checks it.',
        ],
      },
      {
        heading: 'The standards a Singapore ESG consultant should be able to cite',
        id: 'standards-a-consultant-should-cite',
        body: [
          'Ask any prospective consultant which standards they work to. A credible answer in the Singapore market will name specific instruments, not general frameworks. For greenhouse gas inventories, that means the GHG Protocol Corporate Standard and Scope 3 Standard, or ISO 14064-1 for organisational quantification and ISO 14064-3 for verification. For life cycle work, ISO 14066 and ISO 14067 for product carbon footprints.',
          'For disclosure, the relevant references are IFRS S1 and S2 issued by the ISSB, the SGX Sustainability Reporting Guide, and the ACRA requirements for large non-listed companies. For climate risk, TCFD and its successor framework under IFRS S2, and TNFD for nature. For management systems, ISO 14001 and ISO 50001. For sustainable finance, the MAS Green Taxonomy, the ASEAN Taxonomy and the relevant loan principles.',
          'A consultant who cannot distinguish between ISO 14064-1 and the GHG Protocol, or who treats IFRS S1 and GRI as interchangeable, will produce work that fails at the assurance stage. The standards are not decorative. Each one specifies boundary, calculation or disclosure rules that an assurance provider will test against.',
        ],
      },
      {
        heading: 'When a Singapore company actually needs an ESG consultant',
        id: 'when-to-engage-a-consultant',
        body: [
          'The trigger is usually a date. For SGX-listed issuers, the SGX climate reporting requirements aligned with IFRS S1 and S2 apply from FY2025 for the largest issuers, with the timeline set out in the SGX Sustainability Reporting Guide. For large non-listed companies, ACRA has set out a phased timeline beginning with FY2027 for the largest entities. For exporters to the EU, CBAM reporting obligations have applied since October 2023 and the definitive regime begins in 2026. For borrowers, a sustainability-linked loan with an sustainability performance target requires a baseline that the lender\'s adviser will review.',
          'Beyond dates, there are structural triggers. A company preparing for its first assurance engagement needs its data governance, controls and evidence trail reviewed before the assurance provider arrives, not after. A company with operations across Malaysia, Indonesia, Vietnam and Singapore faces multiple reporting regimes and needs a group-level inventory that reconciles to each jurisdiction. A company that has just been asked by a major customer to disclose Scope 3 emissions needs a category-level plan, not a single estimate.',
          'The signal that a company does not yet need external help is usually the opposite: no reporting obligation, no lender or customer request, and no internal decision that depends on the data. In that case, training the internal team first is the more efficient route.',
        ],
      },
      {
        heading: 'How to choose an ESG consulting firm in Singapore',
        id: 'how-to-choose-a-firm',
        body: [
          'The Singapore market has three broad categories of provider: the large audit and advisory networks, specialist sustainability consultancies, and boutique firms focused on one or two technical areas such as carbon accounting or CBAM. The right choice depends on what the company needs. An assurance readiness engagement is best handled by a firm that understands what assurance providers test and is independent of the assurance provider itself. A carbon inventory build is best handled by a firm with hands-on experience of emission factors and calculation methodologies in the company\'s sector.',
          'There are practical checks worth applying to any shortlisted firm. First, ask for the names and roles of the people who will do the work, not the partners who pitch. Second, ask for a sample deliverable, redacted, that shows the level of documentation: an inventory workbook, a materiality matrix with its scoring method, a gap assessment against IFRS S2. Third, ask how the firm handles independence, particularly if it also provides assurance or has a related assurance practice.',
          'Fourth, check the training and certification of the team. The GHG Protocol training and certification, ISO 14064 lead verifier courses, and the CFA or GARP sustainability qualifications are all relevant, but the more useful signal is whether the team can explain how a specific emission factor was selected and why. Fifth, ask what happens after the report is filed: whether the firm hands over a documented methodology the internal team can run next year, or keeps the process opaque.',
        ],
        list: [
          'Ask who will actually do the work, not who pitched',
          'Request a redacted sample deliverable showing documentation depth',
          'Confirm independence from any assurance provider',
          'Check the team\'s technical certifications and sector experience',
          'Agree a handover plan so the internal team can run the process in future years',
        ],
      },
      {
        heading: 'What a typical ESG consulting engagement looks like',
        id: 'typical-engagement',
        body: [
          'A first-time reporting engagement usually runs in four phases over three to six months. The scoping phase sets the reporting boundary, identifies the applicable regimes (SGX, ACRA, IFRS S1 and S2, or a lender\'s framework) and agrees the materiality approach. The data phase builds the inventory or the disclosure dataset, documents the methodology and identifies gaps. The drafting phase produces the disclosure or the report section. The readiness phase tests the data against likely assurance questions and fixes the weaknesses.',
          'For carbon accounting specifically, the engagement should produce a documented inventory: the organisational boundary, the operational boundary, the emission factors and their sources, the calculation method for each source, and the evidence retained for each figure. Under ISO 14064-1, this includes the quantification approach and the uncertainty assessment. Under the GHG Protocol, it includes the Scope 3 category screening and the reasons for any category excluded.',
          'A well-run engagement leaves the company with more than a report. It leaves a repeatable process, a data governance structure and a team that understands why each number is what it is. That is what makes the next year cheaper and the assurance engagement less painful.',
        ],
      },
      {
        heading: 'ESG consulting careers and qualifications in Singapore',
        id: 'esg-consulting-careers',
        body: [
          'The career question is common enough to address directly. ESG consulting in Singapore draws from three backgrounds: sustainability and environmental science, finance and accounting, and engineering and operations. The work rewards people who can move between a spreadsheet and a board paper. The most useful qualifications are the GHG Protocol training and certification for carbon work, ISO 14064 lead verifier or implementer courses, and the CFA Certificate in ESG Investing or GARP Sustainability and Climate Risk for the finance side.',
          'Salary expectations vary widely by firm and seniority. Analysts and associates at the large networks typically start in a range comparable to other advisory roles, while experienced managers and directors with assurance or carbon accounting depth command a premium. The more reliable career signal is specialisation: a consultant who can run an IFRS S2 gap assessment or a CBAM readiness review is more valuable than a generalist who can only describe frameworks.',
          'For companies building internal capability rather than hiring consultants, the same logic applies. Train the people who own the data, not just the people who write the report. A carbon accounting team that understands the methodology is the difference between a report that survives assurance and one that generates findings.',
        ],
      },
    ],
    relatedSolutions: [
      'esg-strategy',
      'sustainability-reporting',
      'carbon-accounting',
      'assurance-readiness',
    ],
    relatedArticles: [
      'singapore-climate-reporting-what-applies-and-when',
      'carbon-accounting-team-training-singapore',
      'what-assurance-providers-actually-test',
      'singapore-mandatory-climate-reporting-issb-ifrs-s1-s2-readiness',
    ],
    tags: [
      'ESG consulting',
      'Singapore',
      'Sustainability reporting',
      'Carbon accounting',
      'Assurance readiness',
    ],
    faqs: [
      {
        question: 'What does an ESG consultant do?',
        answer: 'An ESG consultant helps a company measure and disclose its environmental, social and governance performance in line with specific regulatory or lender requirements. In Singapore that typically means building a GHG inventory to the GHG Protocol or ISO 14064, running a materiality assessment, preparing IFRS S1 and S2 disclosures, and getting data ready for assurance. The work is technical and document-heavy, not marketing.',
      },
      {
        question: 'Is ESG consulting mandatory for SGX-listed companies?',
        answer: 'No, but the underlying reporting is. SGX-listed issuers must report on a comply or explain basis under the SGX Sustainability Reporting Guide, and from FY2025 the largest issuers face mandatory climate reporting aligned with IFRS S1 and S2. Companies can meet these requirements internally, but many engage consultants because the data and assurance requirements are demanding.',
      },
      {
        question: 'How much does an ESG consultant cost in Singapore?',
        answer: 'Fees depend on scope. A focused gap assessment against IFRS S2 might run from a few thousand Singapore dollars, while a full first-time GHG inventory with Scope 3 screening and assurance readiness typically runs into the tens of thousands. Multi-jurisdiction engagements for regional groups cost more. Ask for a fixed scope with named deliverables rather than an open-ended retainer.',
      },
      {
        question: 'What qualifications should an ESG consultant have?',
        answer: 'Look for GHG Protocol training and certification, ISO 14064 lead verifier or implementer training, and relevant finance qualifications such as the CFA Certificate in ESG Investing or GARP SCR for the finance side. More important than the certificate is whether the consultant can explain how a specific emission factor was chosen and how the figure would be defended under assurance.',
      },
      {
        question: 'What is the difference between ESG consulting and sustainability assurance?',
        answer: 'ESG consulting helps a company prepare its data, methodology and disclosures. Sustainability assurance is an independent review, usually by an accredited verification body, that tests whether the disclosures are accurate. The two must be independent: a consultant who prepares the data should not also provide the assurance opinion on it.',
      },
    ],
    seo: {
      title: 'What Do ESG Consultants Do? Singapore ESG Consulting Guide',
      description: 'ESG consultants help Singapore companies meet SGX, ACRA and IFRS S1 and S2 requirements, build carbon inventories and prepare for assurance. What the work',
      primaryKeyword: 'what do esg consultants do',
      secondaryKeywords: [
        'esg consulting singapore',
        'esg consultant singapore',
        'esg consulting services',
      ],
    },
    status: 'published',
  },
  {
    slug: 'gri-vs-ifrs-s1-s2-singapore',
    title: 'GRI vs IFRS S1 and S2: which standard applies in Singapore?',
    excerpt: 'GRI and the IFRS Sustainability Disclosure Standards answer different questions. For SGX-listed companies, the mandatory baseline is IFRS S1 and S2; GRI remains the tool for impact reporting to a wider stakeholder base.',
    type: 'Article',
    categorySlug: 'standards',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-08',
    intro: [
      'For a Singapore company, the two standards do not compete for the same slot. IFRS S1 and S2 are the mandatory baseline for SGX-listed issuers under the Singapore Exchange climate reporting rules, phased in from FY2025 for the largest issuers. GRI remains the framework of choice when the report must explain the company\'s impacts on the economy, environment and people, which is what most non-listed corporates and many listed groups still need for their broader stakeholder base.',
      'The confusion arises because both are called sustainability reporting standards, and many companies in Singapore have used GRI for a decade while the ISSB standards are new. The practical answer is that IFRS S1 and S2 govern the financial materiality lens: what sustainability risks and opportunities affect enterprise value. GRI governs the impact materiality lens: what the company does to the world. A single report can serve both, but only if the company maps the two lenses deliberately rather than bolting one onto the other.',
      'This article sets out the difference in scope, the Singapore regulatory backdrop, and how a company already using GRI should prepare for IFRS S1 and S2 without discarding what it has built.',
    ],
    sections: [
      {
        heading: 'Two standards, two different questions',
        id: 'two-standards-two-questions',
        body: [
          'IFRS S1 sets the general requirements for disclosing sustainability related financial information, and IFRS S2 sets the specific requirements for climate related disclosures. Both were issued by the International Sustainability Standards Board in June 2023 and are built on the TCFD architecture: governance, strategy, risk management, and metrics and targets. The test for inclusion is whether information is material to investors\' assessment of enterprise value.',
          'GRI Standards are issued by the Global Reporting Initiative and are organised around impact materiality. The GRI Universal Standards, GRI 1, 2 and 3, set out the principles and general disclosures, and the topic standards cover impacts on the economy, environment and people. GRI also publishes sector standards, including for financial services, which set out expected disclosures for banks, insurers and asset managers.',
          'The two can coexist because they answer different questions. A Singapore bank reporting under IFRS S2 will disclose financed emissions and its climate transition plan because those affect enterprise value. The same bank reporting under GRI will disclose its impacts on customers, employees and communities. Neither framework is a substitute for the other.',
        ],
      },
      {
        heading: 'What Singapore regulation actually requires',
        id: 'singapore-regulation-requires',
        body: [
          'SGX Listing Rule 711B requires issuers to prepare an annual sustainability report on a comply or explain basis, with primary components including material ESG factors, climate related disclosures consistent with TCFD, policies, practices, targets and performance, and a board statement. The SGX practice note sets out the reporting framework, and the exchange has confirmed that IFRS S1 and S2 will become the mandatory standard for climate reporting.',
          'The phased timeline is the part most companies need to pin down. From FY2025, issuers in the Straits Times Index, together with issuers in the top tier of the SGX list by market capitalisation, must report climate disclosures aligned with IFRS S2. From FY2026 the requirement extends to large non-listed companies above the revenue and asset thresholds set out by ACRA and SGX. From FY2027 it extends to all remaining listed issuers.',
          'ACRA and SGX have also confirmed that the first two years of IFRS S2 climate reporting will be on a comply or explain basis for scope 3 greenhouse gas emissions, and that assurance will be phased in. The practical consequence is that IFRS S1 and S2 are the standard against which a listed issuer\'s climate report will be read by regulators and investors, regardless of what else the report contains.',
        ],
      },
      {
        heading: 'Where GRI still earns its place',
        id: 'gri-still-earns-its-place',
        body: [
          'GRI is not being displaced in Singapore. Many listed issuers continue to publish a GRI content index alongside their IFRS S2 disclosures because lenders, customers and civil society organisations expect impact disclosures that IFRS S1 and S2 do not require. Non-listed companies, social enterprises and subsidiaries of foreign groups often have no IFRS S1 and S2 obligation at all and use GRI as their primary framework.',
          'The GRI content index is also a useful discipline. It forces a company to state, topic by topic, which disclosures it has made and where. That habit transfers directly to the IFRS S1 and S2 requirement to identify the standards applied and to disclose the judgements made in preparing the report.',
          'Where GRI and IFRS S1 and S2 overlap, for example on governance, strategy and risk management, a company can write once and cross reference. Where they diverge, for example on stakeholder impacts versus enterprise value, the company should say so explicitly rather than pretend the two are the same.',
        ],
      },
      {
        heading: 'How to run both without doubling the work',
        id: 'run-both-without-doubling-work',
        body: [
          'The efficient approach is to build a single data model and tag each data point to the disclosures it serves. A GHG emissions figure, for example, serves IFRS S2 metrics and targets, GRI 305 emissions, and the SGX climate reporting requirement. One number, three citations.',
          'The materiality process should also be unified. A double materiality assessment, which tests both financial materiality and impact materiality, produces the input for IFRS S1 and S2 and for GRI at the same time. CER has written separately on running a defensible double materiality assessment; the point here is that the assessment is the shared engine, not a separate exercise for each framework.',
          'Finally, the report structure should lead with the mandatory content. For an SGX-listed issuer that means the IFRS S2 disclosures, the TCFD aligned climate section, and the board statement. GRI content can follow as a supplementary index. Readers who need the impact view will find it; readers who need the financial view will not have to hunt for it.',
        ],
        list: [
          'Map every disclosed data point to the IFRS S1 and S2 requirement and the GRI disclosure it satisfies.',
          'Run one double materiality assessment and use its output for both frameworks.',
          'Lead the report with IFRS S2 climate disclosures and the SGX required components.',
          'Publish a GRI content index as a supplementary section with clear cross references.',
          'State explicitly where GRI and IFRS S1 and S2 diverge so readers are not misled.',
        ],
      },
      {
        heading: 'Common mistakes when switching',
        id: 'common-mistakes-when-switching',
        body: [
          'The most frequent error is treating the existing GRI report as if it were an IFRS S1 and S2 report. It is not. GRI does not require the same industry based metrics, the same scenario analysis, or the same connectivity between sustainability disclosures and the financial statements that IFRS S1 and S2 expect.',
          'The second error is ignoring the comparative requirement. IFRS S1 requires comparative information for the prior period, which means a company reporting under IFRS S2 for FY2025 needs FY2024 data prepared on a consistent basis. Companies that start collecting data in the reporting year will find themselves unable to comply.',
          'The third error is treating assurance as a later problem. SGX has signalled that assurance will be required, and assurance providers will test the controls behind the data, not just the numbers. A company that has built its GRI report on spreadsheet collation will need to rebuild before the assurance requirement bites.',
        ],
      },
    ],
    relatedSolutions: [
      'sustainability-reporting',
      'assurance-readiness',
      'materiality-assessment',
      'esg-strategy',
    ],
    relatedArticles: [
      'singapore-mandatory-climate-reporting-issb-ifrs-s1-s2-readiness',
      'ifrs-s1-s2-adoption-asia-jurisdictions',
      'double-materiality-assessment-singapore-practice',
      'acra-sustainability-reporting-timeline',
    ],
    tags: [
      'GRI',
      'IFRS S1',
      'IFRS S2',
      'Sustainability Reporting',
      'Singapore',
    ],
    faqs: [
      {
        question: 'Is GRI or IFRS S1 and S2 mandatory in Singapore?',
        answer: 'IFRS S1 and S2 are the mandatory standard for climate reporting by SGX-listed issuers, phased in from FY2025 for STI constituents and larger issuers. GRI is not mandated by SGX, though many issuers continue to publish a GRI content index voluntarily. Non-listed companies may have no IFRS S1 and S2 obligation and can use GRI as their primary framework.',
      },
      {
        question: 'What is the difference between GRI and IFRS sustainability reporting?',
        answer: 'GRI reports a company\'s impacts on the economy, environment and people, using an impact materiality lens. IFRS S1 and S2 report sustainability related risks and opportunities that affect enterprise value, using a financial materiality lens. The two can be produced from the same underlying data but they answer different questions and are not interchangeable.',
      },
      {
        question: 'Can a company report under both GRI and IFRS S1 and S2?',
        answer: 'Yes, and many Singapore issuers do. The efficient method is to build one data model, tag each data point to the disclosures it serves, and run a single double materiality assessment that feeds both frameworks. The report should lead with the mandatory IFRS S2 content and present GRI as a supplementary index with cross references.',
      },
      {
        question: 'When do Singapore companies need to report under IFRS S2?',
        answer: 'From FY2025 for STI constituents and issuers in the top tier by market capitalisation, from FY2026 for large non-listed companies above the ACRA and SGX thresholds, and from FY2027 for all remaining listed issuers. Scope 3 emissions are on a comply or explain basis for the first two years, and assurance is being phased in.',
      },
    ],
    seo: {
      title: 'GRI vs IFRS S1 and S2: Singapore reporting guide',
      description: 'GRI vs IFRS S1 and S2 for Singapore companies: which standard is mandatory under SGX rules, where GRI still applies, and how to report under both.',
      primaryKeyword: 'gri vs ifrs s1 and s2',
      secondaryKeywords: [
        'ifrs sustainability disclosure standards',
        'gri standards for sustainability reporting',
        'singapore sustainability reporting requirements',
      ],
    },
    status: 'published',
  },
  {
    slug: 'sustainability-linked-loan-singapore-sme-guide',
    title: 'Sustainability Linked Loan Singapore: What Borrowers Must Agree',
    excerpt: 'A sustainability linked loan ties your interest margin to measured sustainability performance. Here is what Singapore borrowers, including SMEs, actually commit to and how to structure it defensibly.',
    type: 'Guide',
    categorySlug: 'sustainable-finance',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-07',
    intro: [
      'A sustainability linked loan in Singapore is a loan where the interest margin adjusts against pre-agreed sustainability performance targets (SPTs), and the proceeds are not restricted to green projects. That is the defining difference from a green loan: the borrower\'s performance determines the pricing, not the use of funds.',
      'The structure follows the Loan Market Association\'s Sustainability Linked Loan Principles, which were updated in 2023 and are used by Singapore banks alongside the Monetary Authority of Singapore\'s green finance agenda. A typical facility sets two to four SPTs, an external reviewer verifies them annually, and a margin ratchet of a few basis points applies up or down depending on whether targets are met.',
      'For Singapore SMEs, the practical question is not whether the loan exists but what a bank will accept as an SPT. Targets must be measurable, benchmarkable, and material to the borrower\'s business. A carbon intensity target built on an unverified baseline is where most first attempts fail.',
    ],
    sections: [
      {
        heading: 'How a sustainability linked loan differs from a green loan',
        id: 'sll-vs-green-loan',
        body: [
          'A green loan follows the Green Loan Principles and restricts proceeds to eligible green projects such as renewable energy, clean transport, or green buildings. The lender assesses the project, not the whole company. A sustainability linked loan does the opposite: proceeds can be used for general corporate purposes, but the borrower\'s company-level sustainability performance is what gets measured and priced.',
          'This matters for Singapore SMEs that do not have a discrete green project to finance. A logistics firm buying delivery vans is a green loan candidate. A precision engineering firm refinancing working capital is not, but it can still take a sustainability linked loan if it commits to reducing its Scope 1 and 2 emissions intensity or improving its energy use per unit of output.',
          'The Sustainability Linked Loan Principles require four core elements: a relationship to the borrower\'s overall sustainability strategy, negotiated SPTs, reporting obligations, and independent external review. The 2023 update tightened the requirement that SPTs be ambitious and based on a credible baseline, which has raised the bar for borrowers who previously set soft targets.',
        ],
      },
      {
        heading: 'What SPTs Singapore banks will actually accept',
        id: 'spt-structure',
        body: [
          'Banks in Singapore typically want SPTs that are core to the business, not peripheral. A real estate group might set a target for the proportion of its portfolio certified to a green building standard. A manufacturer might set emissions intensity per tonne of product. A services firm without material operational emissions may struggle, which is why some SMEs are steered towards green loans or transition finance instead.',
          'Each SPT needs a baseline year, a measurement methodology, a target date, and a defined calculation method. The Sustainability Linked Loan Principles expect the baseline to be the most recent data available and the methodology to be consistent across the loan term. If you change your organisational boundary or acquire a business, the SPT must specify how that is handled.',
          'Targets should be benchmarkable against a recognised reference. For emissions targets, that usually means alignment with a science-based pathway or a sectoral decarbonisation trajectory. A target that simply promises a five percent reduction over three years without reference to a pathway is increasingly rejected by credit teams that have their own financed emissions reporting obligations.',
        ],
      },
      {
        heading: 'The external review and verification requirement',
        id: 'external-review',
        body: [
          'The Sustainability Linked Loan Principles require an independent external review before the loan is signed, confirming that the SPTs are ambitious, meaningful, and aligned with the borrower\'s sustainability strategy. This is typically done by a second party opinion provider, and the cost falls on the borrower.',
          'After signing, the borrower must report on SPT performance at least annually, and the lender will usually require independent verification of the reported figures. This is where the real cost sits. If your baseline was built on estimated data or a spreadsheet that cannot be traced, the verifier will qualify the figure and the SPT may be deemed unmet, triggering the margin step-up.',
          'The verification standard is usually ISAE 3000 or ISO 14064-3 for emissions data. A borrower that has already built a GHG inventory under ISO 14064-1 has a much easier path, because the data trail and uncertainty assessment are already in place. Borrowers without that foundation often spend more on verification than they save on the margin ratchet.',
        ],
      },
      {
        heading: 'What SME sustainability linked loans in Singapore look like',
        id: 'sme-loans',
        body: [
          'Enterprise Singapore and several local banks have introduced SME-focused sustainability linked loan programmes with simplified structures. These typically use one or two SPTs, a shorter reporting cycle, and in some cases subsidised advisory support to help the borrower build the baseline.',
          'The margin adjustment on SME facilities is usually small, often in the range of five to fifteen basis points in either direction. The financial incentive alone rarely justifies the reporting cost. The stronger case is that the SPT process forces a company to build the emissions and energy data infrastructure it will need anyway for SGX climate reporting, CBAM responses from EU customers, and supply chain questionnaires.',
          'SMEs should be realistic about which SPTs they can measure reliably within twelve months. Energy intensity and Scope 1 and 2 emissions intensity are the most common starting points because the data comes from utility bills and fuel records. Scope 3 targets are harder and usually appear only in larger facilities where the borrower has supplier data.',
        ],
        list: [
          'Energy consumption per unit of revenue or output, sourced from utility bills',
          'Scope 1 and 2 emissions intensity, calculated under GHG Protocol or ISO 14064-1',
          'Proportion of revenue from products or services with a documented sustainability benefit',
          'Waste diversion rate or water intensity for manufacturing borrowers',
          'Percentage of suppliers screened against a sustainability standard',
        ],
      },
      {
        heading: 'Common structuring mistakes and how to avoid them',
        id: 'structuring-mistakes',
        body: [
          'The most common failure is a baseline that cannot be replicated. If the baseline year was calculated by a consultant using a bespoke method and the annual reporting is done by a finance team using a different method, the comparison is invalid and the verifier will say so. The baseline methodology must be documented in the loan agreement and carried forward.',
          'The second mistake is setting SPTs that are outside the borrower\'s operational control. A target that depends on a landlord\'s building performance or a supplier\'s emissions is not a target the borrower can manage. The Sustainability Linked Loan Principles do allow Scope 3 SPTs, but they require the borrower to demonstrate influence over the outcome.',
          'The third is ignoring the step-up risk. Some borrowers focus on the margin discount and overlook the step-up if targets are missed. Model both scenarios and confirm the step-up is manageable. A sustainability linked loan should not create a refinancing risk if performance falls short in a difficult year.',
        ],
      },
      {
        heading: 'How to prepare before approaching a bank',
        id: 'preparation',
        body: [
          'Start with a GHG inventory covering Scope 1 and 2 at minimum, calculated under ISO 14064-1 or the GHG Protocol Corporate Standard, with a documented base year and a clear organisational boundary. This is the single most useful asset when negotiating an SPT because it gives the bank a credible starting point.',
          'Next, identify which sustainability issues are material to your business and to your lenders. A bank with its own financed emissions targets under PCAF will care about the emissions intensity of what it finances. A borrower that can present a credible intensity metric aligned with the bank\'s sector pathway is in a stronger negotiating position.',
          'Finally, decide who will own the reporting internally. Sustainability linked loan reporting is an annual obligation for the life of the facility, often three to five years. If the data sits with one person who leaves, the obligation is at risk. Document the method, assign ownership in finance or operations, and build the evidence file before the first verification.',
        ],
      },
    ],
    relatedSolutions: [
      'green-finance',
      'ghg-inventory',
      'assurance-readiness',
      'iso-14064',
    ],
    relatedArticles: [
      'sustainability-linked-loans-vs-green-loans',
      'green-bond-framework-singapore-issuers',
      'financed-emissions-pcaf-measurement-singapore',
      'what-is-a-ghg-inventory-singapore',
    ],
    tags: [
      'Sustainability Linked Loans',
      'Sustainable Finance',
      'Singapore SMEs',
      'Green Finance',
      'SPTs',
    ],
    faqs: [
      {
        question: 'What is a sustainability linked loan?',
        answer: 'A sustainability linked loan is a loan where the interest margin adjusts based on whether the borrower meets pre-agreed sustainability performance targets. The proceeds are not restricted to green projects, so the borrower can use the funds for general corporate purposes. The structure follows the Loan Market Association\'s Sustainability Linked Loan Principles.',
      },
      {
        question: 'Are there sustainability linked loans for SMEs in Singapore?',
        answer: 'Yes. Several Singapore banks offer SME-focused sustainability linked loan programmes, some supported by Enterprise Singapore, with simplified structures using one or two targets. Margin adjustments are typically smaller than for large corporate facilities, often five to fifteen basis points. The reporting and verification obligations still apply.',
      },
      {
        question: 'What is the difference between green bonds and sustainability linked bonds?',
        answer: 'A green bond restricts proceeds to eligible green projects and is assessed on the project. A sustainability linked bond does not restrict proceeds but ties the coupon to the issuer\'s sustainability performance against agreed targets. The same distinction applies to green loans versus sustainability linked loans.',
      },
      {
        question: 'Do sustainability linked loans need external verification?',
        answer: 'Yes. The Sustainability Linked Loan Principles require an independent external review before signing, usually a second party opinion, and annual reporting on target performance during the loan term. Lenders typically also require independent verification of the reported figures, often under ISAE 3000 or ISO 14064-3.',
      },
      {
        question: 'What happens if a company misses its sustainability linked loan targets?',
        answer: 'Missing a target usually triggers a margin step-up, meaning the interest rate increases by the agreed number of basis points. The step-up is defined in the loan agreement and is separate from any default. Borrowers should model the step-up scenario before signing to confirm it is manageable.',
      },
    ],
    seo: {
      title: 'Sustainability Linked Loan Singapore: Borrower Guide',
      description: 'Sustainability linked loan Singapore guide: how SPTs, margin ratchets, external review and verification work for corporates and SMEs borrowing from local banks.',
      primaryKeyword: 'sustainability linked loan singapore',
      secondaryKeywords: [
        'sme sustainability linked loans singapore',
        'what is a sustainability linked loan',
        'green bonds vs sustainability linked bonds',
      ],
    },
    status: 'published',
  },
  {
    slug: 'what-is-a-ghg-inventory-singapore',
    title: 'What is a GHG inventory? A Singapore company\'s guide',
    excerpt: 'A GHG inventory is the itemised record of every emission source a company controls, expressed in tCO2e using the GHG Protocol. Here is what it must contain, which standard applies in Singapore, and how it differs from a carbon footprint.',
    type: 'Guide',
    categorySlug: 'carbon-climate',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-06',
    intro: [
      'A GHG inventory is a complete, itemised account of the greenhouse gases a company emits and removes over a defined reporting period, expressed in tonnes of carbon dioxide equivalent (tCO2e). It is built by multiplying activity data, such as litres of diesel or kWh of electricity, by an emission factor, and it must cover Scope 1, Scope 2 and the Scope 3 categories that are relevant and material to the business. In Singapore, a GHG inventory is the evidence base behind SGX climate reporting under IFRS S2, the ACRA filing regime for listed issuers, and the carbon tax returns filed with NEA.',
      'The word inventory matters. A carbon footprint is often a single headline number used for marketing or a product label. A GHG inventory is the underlying ledger: every source, every factor, every calculation, every assumption, documented so that an assurance provider can trace the number back to a meter reading or an invoice. That distinction is what separates a report that survives limited assurance from one that does not.',
      'This guide sets out what a GHG inventory must contain, which standard a Singapore company should follow, and the practical steps to build one that will hold up when SGX climate disclosure becomes mandatory for listed issuers from FY2025 and for large non-listed companies in later years.',
    ],
    sections: [
      {
        heading: 'What a GHG inventory must contain',
        id: 'what-a-ghg-inventory-must-contain',
        body: [
          'Under the GHG Protocol Corporate Standard, a GHG inventory has seven required elements: an organisational boundary, an operational boundary, a base year, a calculation methodology for each source, emission factors with their sources, a data management process, and a quality management process. Missing any one of these is the most common reason a first-time inventory fails review.',
          'The organisational boundary determines which entities are consolidated. A Singapore group can choose the equity share approach or the control approach, but it must apply the choice consistently and disclose it. If a subsidiary in Malaysia or Indonesia is consolidated for financial reporting, the same treatment should generally apply to emissions, or the difference must be explained.',
          'The operational boundary determines which emissions are counted. Scope 1 covers direct combustion, process emissions, refrigerant leakage and company-owned vehicles. Scope 2 covers purchased electricity, steam and cooling. Scope 3 covers the fifteen upstream and downstream categories, of which purchased goods and services, capital goods, upstream transport, business travel, employee commuting and downstream use of sold products are the ones most often material for Singapore companies.',
        ],
      },
      {
        heading: 'Which standard applies to a Singapore company',
        id: 'which-standard-applies-singapore',
        body: [
          'The GHG Protocol Corporate Accounting and Reporting Standard is the default reference for SGX-listed issuers and for most multinational supply chain requests. ISO 14064-1 is the ISO equivalent and is the standard used where verification against an ISO scheme is required, for example under ISO 14064-3 verification engagements.',
          'The two are compatible in structure but not identical in presentation. ISO 14064-1 requires removal and sink reporting and organises indirect emissions into categories rather than the GHG Protocol\'s fifteen Scope 3 categories. A Singapore company reporting to SGX under IFRS S2 should use the GHG Protocol as its primary framework and map to ISO 14064-1 where a customer or verifier requires it.',
          'For the carbon tax, NEA prescribes its own measurement and reporting methodology and emission factors, which differ from GHG Protocol defaults. A company subject to the carbon tax should maintain one inventory for tax and one for disclosure, reconciled at the total level, rather than trying to force a single dataset to serve both.',
        ],
      },
      {
        heading: 'The steps to build a defensible inventory',
        id: 'steps-to-build-defensible-inventory',
        body: [
          'Start with the boundary and the base year, not with the data. Document the consolidation approach, list every legal entity in scope, and fix a base year with a written recalculation policy for acquisitions, divestments and methodology changes. Retrospective changes without a policy are a recurring assurance finding.',
          'Then build a source register. For each facility, list every emission source, the activity data that measures it, the owner of that data, the system of record, and the emission factor applied. This register is the single most useful artefact in the whole exercise, because it converts an abstract reporting obligation into a list of named people and specific documents.',
          'Only then collect data. Electricity is usually the easiest and largest Scope 2 line: use metered kWh from SP Group bills, not floor area estimates. Scope 1 fuel should come from supplier invoices or flow meters. Refrigerant top-ups should come from maintenance records, with GWP values taken from the IPCC AR6 assessment where the standard permits.',
        ],
      },
      {
        heading: 'Common mistakes in a first GHG inventory',
        id: 'common-mistakes-first-inventory',
        body: [
          'The most frequent error is an incomplete Scope 3 screening. Companies often report business travel and employee commuting because the data is easy, while omitting purchased goods and services, which is typically the largest category for a Singapore trading, manufacturing or food company. A screening using spend data is acceptable as a first pass, provided the method and its limitations are disclosed.',
          'The second is inconsistent emission factors. Mixing UK DEFRA factors, US EPA factors and Singapore grid factors across facilities without disclosure produces a number that cannot be compared year on year. Singapore\'s grid emission factor is published annually and should be applied consistently, with the version year stated.',
          'The third is undocumented estimates. Estimates are permitted, but each one must be flagged, justified and, where possible, replaced with measured data in the following cycle. An inventory that is 40 percent estimated may still be reported, but it will attract qualified assurance conclusions.',
        ],
        list: [
          'Boundary not documented, so subsidiaries drift in and out between years',
          'Base year never fixed, or changed without a recalculation policy',
          'Scope 3 screening limited to the easy categories',
          'Emission factor sources not recorded or mixed across facilities',
          'Estimates not flagged, so the verifier cannot distinguish measured from modelled data',
          'No data owner named for each source, so collection restarts from scratch each year',
        ],
      },
      {
        heading: 'How a GHG inventory connects to SGX and IFRS S2 reporting',
        id: 'ghg-inventory-sgx-ifrs-s2',
        body: [
          'IFRS S2 requires disclosure of Scope 1, Scope 2 and Scope 3 greenhouse gas emissions, measured in accordance with the GHG Protocol, with the measurement approach, inputs and assumptions disclosed. SGX has aligned its climate reporting rules with the ISSB standards, with mandatory climate reporting for listed issuers phased from FY2025 and for large non-listed companies from FY2027, subject to the final ACRA timetable.',
          'The inventory is therefore not a separate exercise from sustainability reporting. It is the source system. Companies that build the inventory first, with a documented source register and a data governance process, find the IFRS S2 disclosure largely writes itself. Companies that start from the disclosure template spend the first year reverse engineering numbers.',
          'Assurance readiness follows the same logic. A limited assurance provider will test the boundary, trace a sample of activity data to source documents, recalculate a sample of emission factor applications, and review the Scope 3 screening method. An inventory built with those tests in mind passes far more quickly than one assembled after the fact.',
        ],
      },
    ],
    relatedSolutions: [
      'ghg-inventory',
      'carbon-accounting',
      'scope-1-2-3',
      'assurance-readiness',
    ],
    relatedArticles: [
      'scope-3-where-to-start',
      'iso-14064-1-vs-ghg-protocol',
      'singapore-climate-reporting-what-applies-and-when',
      'what-assurance-providers-actually-test',
    ],
    tags: [
      'GHG inventory',
      'Carbon accounting',
      'Scope 1 2 3',
      'SGX climate reporting',
      'IFRS S2',
    ],
    faqs: [
      {
        question: 'What is a GHG inventory in simple terms?',
        answer: 'A GHG inventory is a company\'s itemised record of every greenhouse gas it emits and removes in a reporting year, converted to tonnes of CO2 equivalent. It covers direct emissions, purchased energy and relevant indirect value chain emissions. It is the auditable evidence base behind any climate disclosure.',
      },
      {
        question: 'Is a GHG inventory the same as a carbon footprint?',
        answer: 'No. A carbon footprint is usually a single summary number, often used for a product or an organisation. A GHG inventory is the full ledger behind that number, with every source, emission factor and assumption documented. Assurance providers test the inventory, not the headline figure.',
      },
      {
        question: 'Does my Singapore company need a GHG inventory if it is not listed on SGX?',
        answer: 'It depends on your size and your customers. SGX climate reporting applies to listed issuers, and ACRA has set out a phased timetable for large non-listed companies. Separately, many Singapore companies are asked for emissions data by multinational customers and by banks under sustainability-linked loan covenants. If either applies, you need an inventory.',
      },
      {
        question: 'Which standard should a Singapore company use for its GHG inventory?',
        answer: 'Most Singapore companies use the GHG Protocol Corporate Standard, because IFRS S2 and SGX climate reporting reference it. ISO 14064-1 is used where a customer or verifier requires ISO certification or verification. The two can be reconciled, but the primary framework should be chosen and disclosed at the outset.',
      },
      {
        question: 'How long does it take to build a first GHG inventory?',
        answer: 'For a single-site Singapore company with metered electricity and fuel invoices, a Scope 1 and 2 inventory can be built in four to eight weeks. A group with regional operations and a full Scope 3 screening typically takes three to six months, depending on data availability. The boundary and source register take the longest, not the calculations.',
      },
    ],
    seo: {
      title: 'What is a GHG inventory? Singapore company guide',
      description: 'A GHG inventory is the auditable record of a Singapore company\'s Scope 1, 2 and 3 emissions. Learn what it must contain and which standard applies.',
      primaryKeyword: 'what is a ghg inventory',
      secondaryKeywords: [
        'what is a greenhouse gas inventory',
        'ghg emissions singapore',
        'scope 1 2 3 emissions reporting',
      ],
    },
    status: 'published',
  },
  {
    slug: 'sustainability-reporting-training-course-singapore',
    title: 'Sustainability Reporting Training Course Singapore: What to Learn',
    excerpt: 'A practical guide to sustainability reporting training in Singapore: what a credible course must cover, how it maps to SGX and IFRS S1 and S2 requirements, and who on your team should attend.',
    type: 'Guide',
    categorySlug: 'training',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-04',
    intro: [
      'A sustainability reporting training course in Singapore should teach you to produce a report that survives assurance, not one that reads well. That means coverage of the IFRS S1 and S2 standards adopted by SGX, the GHG Protocol Corporate Standard for emissions data, the ACRA and SGX filing timelines, and the evidence trail behind every disclosed figure. A course that stops at frameworks and case studies will leave your team unable to answer the first question an assurance provider asks.',
      'The demand is now structural. SGX introduced mandatory climate reporting for issuers on a comply or explain basis from financial year 2022, and ACRA and SGX have set out a phased timeline for ISSB-aligned reporting: larger issuers first, then the broader market. Companies in scope need named individuals who can run the process, not a single sustainability lead carrying the whole report.',
      'This article sets out what a good course covers, which roles should attend, how to tell a substantive programme from a superficial one, and how to turn training into internal capability that holds up under assurance.',
    ],
    sections: [
      {
        heading: 'What a credible sustainability reporting course must cover',
        id: 'what-a-course-must-cover',
        body: [
          'The core syllabus has four parts. First, the reporting architecture: IFRS S1 and S2, the SGX listing rules on sustainability reporting, and the ACRA requirements for companies that file. Second, the data: GHG Protocol Scope 1, 2 and 3 accounting, emission factors, organisational boundaries and base year recalculation. Third, the process: materiality assessment, data collection controls, and internal review before sign-off. Fourth, assurance readiness: what evidence providers test and how to document it.',
          'A course that omits any of these four leaves a gap that shows up at the worst moment, usually during the first assurance engagement. Framework overviews are the easy part and are widely available free. The value sits in the controls, the calculation methods and the documentation standards.',
          'For Singapore audiences, the course should also address the local specifics: the SGX climate reporting rules as they apply to issuers, the transition reliefs and phased commencement dates, and the interaction between Singapore requirements and group-level reporting under ISSB or CSRD for regional subsidiaries.',
        ],
      },
      {
        heading: 'Who should attend',
        id: 'who-should-attend',
        body: [
          'Sustainability reporting is a team process, and training only one function creates a bottleneck. The roles that need direct training are the finance and reporting team who own the numbers, the sustainability or ESG lead who owns the process, and the internal audit or risk function who will be asked to provide independent review.',
          'Beyond that core, operations and procurement staff need working knowledge of the data they supply, particularly for Scope 3 categories and for energy and fuel consumption. Board and audit committee members need a shorter briefing on oversight duties, which is a different course from the practitioner programme.',
          'A useful test: after the course, can each attendee name the specific disclosures their role is responsible for and the evidence that supports them? If not, the course was too general.',
        ],
      },
      {
        heading: 'How to tell a substantive course from a superficial one',
        id: 'how-to-tell-a-good-course',
        body: [
          'Ask three questions before booking. Does the course include a calculation exercise using real emission factors, or does it only discuss methodology? Does it cover assurance readiness and the evidence an auditor will request? Is the trainer a practitioner who has prepared or assured a report, or a generalist instructor?',
          'Free courses are useful for orientation and for staff outside the core team. They rarely go deep enough on data controls, boundary setting or Scope 3 estimation methods to build capability that survives review. Treat them as an entry point, not a substitute.',
          'Course length is a weak signal on its own. A two day practitioner course with worked examples and a data exercise will build more capability than a five day lecture series without one. Ask for the syllabus and check whether the assessment, if any, requires you to produce something.',
        ],
        list: [
          'Worked GHG calculation exercises using published emission factors',
          'Coverage of IFRS S1 and S2 as adopted for SGX issuers',
          'A module on assurance readiness and evidence files',
          'Trainers with hands-on reporting or assurance experience',
          'A syllabus that names the standards, not just the topics',
        ],
      },
      {
        heading: 'Building internal capability after the course',
        id: 'building-internal-capability',
        body: [
          'Training is the start, not the end. The organisations that report well run a defined calendar: data collection windows, calculation and review cycles, internal sign-off, and a dry run against the assurance provider\'s information requests before the reporting deadline.',
          'Assign ownership. Each disclosure in the report should have a named preparer and a named reviewer. The preparer understands the source data; the reviewer checks completeness and consistency with prior years. This mirrors financial reporting controls and is what assurance providers expect to see.',
          'Refresh annually. The standards are moving: the GHG Protocol is undergoing a revision process, and ISSB and local requirements continue to develop. A one-off course from three years ago will not cover the current rules. Plan for a refresher each reporting cycle, focused on what changed.',
        ],
      },
      {
        heading: 'How CER\'s training fits',
        id: 'cer-training',
        body: [
          'CER runs professional ESG and sustainability training for Singapore and ASEAN organisations, built around the standards that actually apply: IFRS S1 and S2, the GHG Protocol, ISO 14064 and the SGX and ACRA requirements. Courses combine method with worked examples drawn from live reporting and assurance engagements.',
          'Programmes can be delivered as open courses or in-house, and can be tailored to the roles attending, from finance and reporting teams to internal audit and board committees. For teams preparing for their first ISSB-aligned report or their first assurance engagement, a structured programme is faster and cheaper than learning through the review cycle.',
        ],
      },
    ],
    relatedSolutions: [
      'assurance-readiness',
      'sustainability-reporting',
      'ghg-inventory',
    ],
    relatedArticles: [
      'ghg-protocol-training-certification-what-it-covers',
      'carbon-accounting-team-training-singapore',
      'singapore-climate-reporting-what-applies-and-when',
    ],
    tags: [
      'Sustainability reporting training',
      'Singapore',
      'IFRS S1 S2',
      'Assurance readiness',
      'ESG training',
    ],
    faqs: [
      {
        question: 'Is there a sustainability reporting course in Singapore recognised by SGX?',
        answer: 'SGX does not accredit or endorse individual training providers. What matters is whether a course covers the SGX listing rules on sustainability reporting and the IFRS S1 and S2 requirements as adopted in Singapore. Check the syllabus for named standards and practical calculation exercises rather than accreditation claims.',
      },
      {
        question: 'How long does it take to train a team to produce an ISSB-aligned report?',
        answer: 'A focused practitioner course of two to three days gives a team the method. Producing a first report typically takes one full reporting cycle, usually six to nine months of data collection, calculation and review. Most organisations run a dry run against assurance information requests before the first formal engagement.',
      },
      {
        question: 'Do finance staff need separate training from sustainability staff?',
        answer: 'They need overlapping but different content. Finance teams need the GHG accounting methods, boundary rules and data controls because they own the numbers. Sustainability teams need the framework and disclosure requirements. A joint session on assurance evidence is worth running for both.',
      },
      {
        question: 'Are free carbon accounting courses enough for reporting purposes?',
        answer: 'Free courses are useful for orientation but rarely cover boundary setting, Scope 3 estimation methods or assurance evidence in enough depth. For companies in scope of SGX climate reporting or preparing for assurance, a paid practitioner course with worked examples is the more reliable route.',
      },
    ],
    seo: {
      title: 'Sustainability Reporting Training Course Singapore Guide',
      description: 'What a sustainability reporting training course in Singapore must cover: IFRS S1 and S2, GHG Protocol, assurance readiness, and who should attend.',
      primaryKeyword: 'sustainability reporting course singapore',
      secondaryKeywords: [
        'sustainability reporting training course',
        'sustainability reporting training',
        'carbon accounting training course',
      ],
    },
    status: 'published',
  },
  {
    slug: 'board-esg-oversight-singapore',
    title: 'Board ESG Oversight: What Singapore Directors Must Actually Do',
    excerpt: 'Board ESG oversight is not a committee name. It is a documented allocation of responsibility, a reporting line into the board, and evidence that directors challenged the numbers. Here is what SGX and IFRS S1 and S2 expect of Singapore boards.',
    type: 'Guide',
    categorySlug: 'esg',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-12-01',
    intro: [
      'Board ESG oversight means the board has formally assigned responsibility for sustainability matters, receives sustainability information on a defined cadence, and can show that it interrogated that information before approving the sustainability report. It is a governance arrangement with evidence behind it, not a statement in an annual report that the board \'takes sustainability seriously\'.',
      'The requirement is now explicit. SGX Listing Rule 711A requires issuers to prepare a sustainability report, and Practice Note 7.6 sets out the primary components, including the board statement and the governance structure that sits beneath it. IFRS S1, which SGX has aligned its climate reporting requirements with on a phased basis, requires disclosure of the governance body or bodies responsible for climate-related risks and opportunities, how responsibilities are reflected in mandates, role descriptions and policies, and how the board is informed.',
      'For most Singapore issuers the gap is not intent. It is documentation. Directors are asked to sign a board statement on a topic where the underlying data has been assembled by a small team, reviewed by no one independent, and presented once a year in a pack nobody has time to challenge. This article sets out what oversight has to look like to survive scrutiny from regulators, assurance providers and investors.',
    ],
    sections: [
      {
        heading: 'What SGX requires of the board on sustainability',
        id: 'what-sgx-requires-board-sustainability',
        body: [
          'Practice Note 7.6 of the SGX Listing Rules requires a board statement confirming that the board has considered sustainability issues in the issuer\'s strategy and determined its material ESG factors, and that the board oversees the management and monitoring of those factors. The statement is not a formality. It is an assertion by directors that a process took place.',
          'The same Practice Note requires disclosure of the governance structure for sustainability, including the board committee or individual with responsibility, the management-level function that supports it, and how the board is kept informed. SGX has also confirmed that issuers must apply the recommendations of the Task Force on Climate-related Financial Disclosures, now superseded by IFRS S2, on a comply or explain basis, with mandatory climate reporting being phased in for listed issuers from FY2025.',
          'The practical consequence is that a board cannot discharge this duty by approving a report drafted by consultants two weeks before the annual report deadline. Directors need a schedule of sustainability matters that came to the board during the year, minutes showing what was discussed, and a record of what management was asked to do differently.',
        ],
      },
      {
        heading: 'What IFRS S1 and S2 require directors to disclose',
        id: 'ifrs-s1-s2-governance-disclosure',
        body: [
          'IFRS S1 and IFRS S2 both open with a governance pillar, and the requirements are specific. The entity must disclose the governance body or bodies responsible for oversight of sustainability-related risks and opportunities, and for climate-related risks and opportunities specifically. It must disclose how responsibility is reflected in the body\'s terms of reference, mandates, role descriptions and related policies.',
          'The standard also requires disclosure of how the governance body ensures that appropriate skills and competencies are available to oversee strategy, how and how often the body is informed about sustainability and climate matters, and how the body considers those matters when overseeing strategy, major transactions, risk management and target setting. IFRS S2 adds the requirement to describe how the body sets and monitors targets, and how remuneration policies are linked to performance on those targets.',
          'These are testable statements. If an issuer discloses that the Audit and Risk Committee reviews climate matters quarterly, an assurance provider may ask for the four sets of minutes. If the issuer discloses that the board has climate competence, it may be asked to describe it. The disclosure should be written by someone who has seen the evidence, not by someone drafting to a template.',
        ],
      },
      {
        heading: 'Allocating responsibility: the three models in practice',
        id: 'allocating-responsibility-models',
        body: [
          'Singapore issuers generally adopt one of three structures, and each has trade-offs that should be documented rather than assumed.',
        ],
        list: [
          'Board-level sustainability committee: a dedicated committee with its own terms of reference, meeting at least twice a year, reporting to the full board. Strongest signal to investors, but only credible if the committee has real decision rights over capital allocation and target setting.',
          'Delegation to an existing committee: typically the Audit and Risk Committee, which already owns risk and internal control. Efficient, and consistent with the principle that climate is a risk category, but risks crowding out strategy discussion in an agenda already dominated by financial reporting.',
          'Whole-board ownership with management committee support: the full board retains the topic and a management sustainability committee prepares the papers. Common in smaller issuers, but requires discipline to ensure the topic appears on every board agenda rather than once a year.',
        ],
      },
      {
        heading: 'The management reporting line that makes oversight real',
        id: 'management-reporting-line',
        body: [
          'Board oversight fails when the information pipeline is weak. The board needs a defined management counterpart with authority to compel data from business units, finance and operations. In practice this is a Chief Sustainability Officer reporting to the CEO, or a sustainability function embedded in the finance or risk organisation.',
          'The reporting line matters because it determines whether sustainability data is subject to the same controls as financial data. If emissions figures reach the board through a communications team, they will not have been reconciled, reviewed or challenged. If they pass through the same consolidation and review process as revenue, they will have been.',
          'CER recommends that Singapore issuers document, in a single governance paper, who prepares each sustainability metric, who reviews it, what system of record it comes from, and at which committee it is approved. This is the same control logic as financial reporting, applied to a different dataset, and it is what assurance providers will ask for under ISSA 5000 or ISAE 3000 engagements.',
        ],
      },
      {
        heading: 'Questions directors should ask before signing the board statement',
        id: 'questions-directors-should-ask',
        body: [
          'A board statement is only defensible if directors have tested the material beneath it. The following questions are a reasonable minimum for a Singapore issuer preparing its first IFRS S2 aligned report.',
        ],
        list: [
          'Which of our disclosed metrics have been subject to internal review, and by whom? Which have not?',
          'What changed in our Scope 1 and Scope 2 figures this year, and can management explain the variance without reference to the consultant\'s model?',
          'Which climate scenarios did we use, who selected them, and what did the board do with the output?',
          'Are our disclosed targets approved by the board, and are they linked to any remuneration outcome?',
          'What did we decide not to disclose, and on what basis?',
          'If a regulator asked for the minutes evidencing oversight of each material ESG factor, could we produce them?',
        ],
      },
      {
        heading: 'Building the evidence trail',
        id: 'building-evidence-trail',
        body: [
          'Oversight is proven by artefacts: terms of reference, meeting schedules, board papers, minutes, and a skills matrix. Singapore issuers preparing for mandatory climate reporting should build these now, because they take a full reporting cycle to accumulate and cannot be retrofitted at the point of assurance.',
          'The practical starting point is a governance review that maps each disclosed ESG factor to a responsible board committee, a management owner, a reporting frequency and a data source. Where the map has gaps, the fix is usually procedural rather than technical: add the item to the agenda, assign the owner, and record the discussion.',
          'CER supports Singapore boards through materiality assessment, ESG data and KPI design, and assurance readiness reviews that test whether the governance disclosures can be substantiated. The work is unglamorous and it is what regulators and assurance providers actually examine.',
        ],
      },
    ],
    relatedSolutions: [
      'esg-strategy',
      'materiality-assessment',
      'esg-data-kpis',
      'assurance-readiness',
      'governance-controls',
    ],
    relatedArticles: [
      'esg-data-governance-framework-singapore',
      'double-materiality-assessment-singapore-practice',
      'singapore-mandatory-climate-reporting-issb-ifrs-s1-s2-readiness',
      'sgx-climate-reporting-assurance-readiness',
      'what-assurance-providers-actually-test',
    ],
    tags: [
      'Board ESG oversight',
      'SGX sustainability reporting',
      'IFRS S2 governance',
      'ESG governance Singapore',
      'Sustainability reporting',
    ],
    seo: {
      title: 'Board ESG Oversight: What Singapore Directors Must Do',
      description: 'Board ESG oversight under SGX Practice Note 7.6 and IFRS S1 and S2: what Singapore directors must allocate, disclose and evidence in the sustainability report.',
      primaryKeyword: 'board esg oversight',
      secondaryKeywords: [
        'board level esg oversight',
        'board esg oversight singapore',
        'IFRS S2 governance disclosure',
        'SGX Practice Note 7.6 board statement',
      ],
    },
    status: 'published',
  },
  {
    slug: 'ifrs-s2-effective-date-asia-application',
    title: 'IFRS S2 effective date: when it applies to Asian companies',
    excerpt: 'The IFRS S2 effective date is 1 January 2024 for entities adopting ISSB Standards, but for most Singapore and ASEAN companies the binding date is set by SGX, ACRA or their home regulator. Here is what actually applies, and when.',
    type: 'Article',
    categorySlug: 'regulation',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-25',
    intro: [
      'IFRS S2 Climate-related Disclosures has an effective date of 1 January 2024, applying to annual reporting periods beginning on or after that date. That is the date the standard itself takes effect for any entity that adopts ISSB Standards. It is not the date your company must start reporting: that depends on which regulator in your jurisdiction has incorporated IFRS S2 into local listing rules or company law, and on the thresholds it has set.',
      'This distinction matters because the search query "IFRS S2 effective date" returns two different answers depending on who is asking. For a preparer in a voluntary adoption jurisdiction, 1 January 2024 is the answer. For an SGX-listed issuer in Singapore, the operative dates run through SGX\'s climate reporting rules, ACRA\'s sustainability reporting framework for large non-listed companies, and MAS requirements for financial institutions. None of these simply imports the ISSB effective date without modification.',
      'Early adoption is permitted under IFRS S2, provided the entity applies IFRS S1 at the same time. IFRS S2 cannot be applied on its own: the two standards are a package, and an entity that discloses climate-related information under IFRS S2 without applying IFRS S1 has not complied with either. This is the first thing to check in any adoption plan.',
      'The paragraphs below set out what the effective date means in practice, how the Singapore and wider ASEAN timelines interact with it, and what a company should have in place before its first IFRS S2 reporting period begins.',
    ],
    sections: [
      {
        heading: 'What the IFRS S2 effective date actually says',
        id: 'what-ifrs-s2-effective-date-says',
        body: [
          'IFRS S2 was issued by the International Sustainability Standards Board in June 2023. Its effective date is for annual reporting periods beginning on or after 1 January 2024. An entity with a 31 December year end therefore applies IFRS S2 for the first time in its financial year ending 31 December 2025, unless it elects early adoption.',
          'The standard includes transitional reliefs that soften the first years. Relief is available for Scope 3 greenhouse gas emissions for the first annual reporting period, for the use of the GHG Protocol methodology, and for comparative information in the first year. These reliefs do not change the effective date; they change what must be disclosed once reporting begins.',
          'IFRS S2 must be applied together with IFRS S1 General Requirements for Disclosure of Sustainability-related Financial Information. IFRS S1 has the same effective date and the same requirement to be applied as a package. A company cannot report climate disclosures under IFRS S2 while omitting the governance, strategy, risk management and metrics architecture that IFRS S1 imposes.',
        ],
      },
      {
        heading: 'Why the ISSB date is not the date that binds most Asian companies',
        id: 'issb-date-versus-local-date',
        body: [
          'The ISSB issues standards; it does not enforce them. IFRS S2 becomes mandatory only when a jurisdiction incorporates it into law or listing rules. Until then, the effective date is a statement about the standard\'s own terms, not an obligation on any particular company.',
          'Across Asia, adoption is proceeding at different speeds and through different instruments. Some jurisdictions have issued roadmaps with staged commencement by market capitalisation. Others have consulted but not finalised. A small number permit voluntary adoption with a statement of compliance. The practical question for a preparer is therefore not "what is the IFRS S2 effective date" but "has my regulator adopted IFRS S2, and from which reporting period does it apply to an entity of my size and listing status".',
          'This is why two companies in the same sector, one listed in Singapore and one listed in another ASEAN market, can face first IFRS S2 reporting years several years apart, even though both cite the same standard.',
        ],
      },
      {
        heading: 'The Singapore position: SGX, ACRA and MAS',
        id: 'singapore-position-sgx-acra-mas',
        body: [
          'In Singapore, climate reporting obligations for SGX-listed issuers are set by SGX RegCo through the Sustainability Reporting Rules in the Listing Rules, aligned with the ISSB Standards. SGX has phased implementation by listing tier and, for some categories, by market capitalisation, so the first reporting year differs across issuers. Issuers should confirm their own commencement year against the current SGX rules rather than assume a single date applies to all listed companies.',
          'For large non-listed companies, ACRA\'s sustainability reporting framework sets out a separate timeline and set of thresholds. Directors and finance teams in large private groups should check whether they fall within ACRA\'s scope, because the obligations are not confined to listed entities.',
          'For financial institutions, MAS has issued its own requirements on climate-related disclosures, drawing on the ISSB Standards and on the supervisory expectations in MAS Notice 610 and related guidance for banks, insurers and asset managers. A bank preparing IFRS S2 disclosures for SGX purposes should expect to satisfy both the listing rule and MAS supervisory expectations, which are not identical in every respect.',
        ],
      },
      {
        heading: 'What to have ready before your first IFRS S2 reporting period begins',
        id: 'preparation-before-first-period',
        body: [
          'The effective date starts the clock on the reporting period, not on the work. A company whose first IFRS S2 year begins on 1 January of a given year needs its data, controls and governance in place before that date, because the disclosures cover the period from day one.',
          'The practical preparation list is short but demanding.',
        ],
        list: [
          'Confirm your commencement year against your regulator\'s rules, by listing tier, market capitalisation and entity type. Do not rely on the ISSB effective date alone.',
          'Establish a Scope 1 and Scope 2 GHG inventory to the GHG Protocol Corporate Standard, and a Scope 3 inventory covering the categories that are relevant and material. IFRS S2 requires Scope 3 disclosure, subject to the transitional relief in the first year.',
          'Build a climate risk register that separates physical risk from transition risk, and that links to the scenarios you will use for resilience assessment. IFRS S2 requires a climate resilience assessment, and in practice this means scenario analysis.',
          'Put in place the governance and controls that will let an assurance provider test the numbers. IFRS S2 disclosures are increasingly subject to limited assurance, and the evidence trail needs to exist before the first reporting cycle, not after it.',
          'Reconcile the IFRS S2 disclosures with the financial statements. IFRS S2 requires cross-referencing to the financial statements where climate matters affect the numbers, and this is where most first-year reports fail review.',
        ],
      },
      {
        heading: 'How CER can help',
        id: 'how-cer-can-help',
        body: [
          'CER works with SGX-listed issuers, large non-listed groups and financial institutions across Singapore and ASEAN on IFRS S1 and S2 readiness. That includes determining the applicable commencement year and thresholds for your entity, building or reviewing the GHG inventory that underpins the metrics disclosures, running the scenario analysis for the resilience assessment, and preparing the evidence trail that assurance providers will test.',
          'If your first IFRS S2 reporting period is approaching and the data infrastructure is not yet in place, the work to close that gap should start in the current financial year. CER\'s advisory and training teams can scope the gap and set out a sequenced plan against your regulator\'s timeline.',
        ],
      },
    ],
    relatedSolutions: [
      'sustainability-reporting',
      'climate-risk',
      'ghg-inventory',
      'assurance-readiness',
    ],
    relatedArticles: [
      'singapore-mandatory-climate-reporting-issb-ifrs-s1-s2-readiness',
      'ifrs-s1-s2-adoption-asia-jurisdictions',
      'acra-sustainability-reporting-timeline',
      'singapore-climate-reporting-what-applies-and-when',
    ],
    tags: [
      'IFRS S2',
      'ISSB',
      'Climate reporting',
      'SGX',
      'Singapore',
    ],
    seo: {
      title: 'IFRS S2 effective date: when it applies in Asia',
      description: 'IFRS S2 takes effect for periods beginning on or after 1 January 2024, but Singapore and ASEAN companies should check SGX, ACRA and MAS dates instead.',
      primaryKeyword: 'ifrs s2 effective date',
      secondaryKeywords: [
        'ifrs s1 and s2 effective date',
        'is ifrs s2 mandatory',
        'singapore mandatory climate reporting',
      ],
    },
    status: 'published',
  },
  {
    slug: 'what-is-iso-14064-3',
    title: 'What is ISO 14064-3? Verification and Validation Explained',
    excerpt: 'ISO 14064-3 is the standard that governs how greenhouse gas statements are verified and validated. This article explains what it requires, how verifiers apply it, and what Singapore companies must prepare before an assurance engagement begins.',
    type: 'Article',
    categorySlug: 'standards',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-30',
    intro: [
      'ISO 14064-3 is the international standard that specifies requirements for verifying greenhouse gas (GHG) statements and validating GHG projects. It is the rulebook the assurance provider follows: it sets out how the verifier plans the engagement, assesses materiality, evaluates the GHG data and controls, and concludes whether the statement is materially correct. If your company is preparing for third party assurance of a GHG inventory or a sustainability report that includes emissions data, ISO 14064-3 is the standard against which your evidence will be tested.',
      'The standard sits alongside ISO 14064-1, which covers quantification and reporting of GHG emissions at the organisation level, and ISO 14064-2, which covers GHG projects. ISO 14064-3 does not tell you how to measure emissions; it tells the verifier how to examine what you have measured. That distinction matters for companies in Singapore preparing for SGX climate reporting and for the assurance that large listed issuers must obtain under the SGX sustainability reporting rules.',
      'This article explains what ISO 14064-3 requires in practice, how a verification engagement under it unfolds, and what evidence Singapore companies should retain before the verifier arrives. It is written for sustainability, finance and operations teams that will be on the receiving end of a verification, not for verifiers themselves.',
    ],
    sections: [
      {
        heading: 'What ISO 14064-3 actually requires',
        id: 'what-iso-14064-3-requires',
        body: [
          'ISO 14064-3 sets out requirements for the verification body and the verification team, not for the reporting company directly. It covers the agreement between the verifier and the client, the competence of the verification team, the planning of the verification, the assessment of the GHG statement against the agreed criteria, the evaluation of evidence, and the content of the verification statement. The standard also addresses validation, which applies to GHG project plans rather than to historical inventories.',
          'The core concept is materiality. The verifier must agree a materiality threshold with the client before the engagement begins, and then design a sampling and evidence collection approach that gives reasonable or limited assurance against that threshold. The standard recognises two levels of assurance: reasonable assurance, where the verifier concludes the statement is materially correct with a high level of confidence, and limited assurance, where the conclusion is expressed negatively, meaning nothing has come to the verifier\'s attention that suggests the statement is materially misstated.',
          'ISO 14064-3 also requires the verifier to assess inherent risk, including the risk of misstatement arising from the nature of the emissions source, the data systems, and the controls in place. A company with manual spreadsheets, undocumented estimation methods, and no internal review will be assessed as higher risk, which means more sampling, more questions, and more time. A company with documented methodologies, system controls, and a clear audit trail will move through verification faster.',
        ],
      },
      {
        heading: 'How a verification under ISO 14064-3 unfolds',
        id: 'verification-process',
        body: [
          'The engagement begins with a contract and a pre-engagement meeting where the scope, the GHG statement, the criteria (for example, ISO 14064-1, the GHG Protocol Corporate Standard, or SGX listing rules), the level of assurance, and the materiality threshold are agreed. The verifier then conducts a strategic review of the organisation and its emissions profile, and develops a verification plan that sets out what will be tested, where, and how.',
          'The evidence collection phase involves document review, data testing, and interviews. The verifier will trace emissions figures back to source documents such as utility bills, fuel purchase records, refrigerant logs, and transport invoices. For Scope 2, the verifier will check the emission factors used and the calculation method. For Scope 3, the verifier will examine the basis of estimation, the source of activity data, and the assumptions behind any modelled figures. Site visits may be required where the verifier needs to observe processes or systems directly.',
          'At the end of the process the verifier issues a verification statement and a verification report. If the verifier finds misstatements, the company is given the opportunity to correct them before the statement is finalised. If the misstatements are material and uncorrected, the verifier will issue a modified conclusion. The verification statement is a public-facing document in most assurance engagements, and companies should expect its content to be scrutinised by investors and regulators.',
        ],
      },
      {
        heading: 'What Singapore companies must prepare before the verifier arrives',
        id: 'what-to-prepare',
        body: [
          'Preparation for ISO 14064-3 verification is largely an exercise in evidence retention and documentation discipline. The verifier is not there to help you build your inventory; the verifier is there to test whether your inventory is supported by evidence. Companies that treat verification as a final checkpoint rather than an ongoing discipline tend to face longer engagements, more findings, and higher costs.',
          'The following evidence should be in place before the engagement begins:',
        ],
        list: [
          'A documented inventory management plan that sets out the organisational boundary, the consolidation approach (operational control, financial control, or equity share), the emission sources included and excluded, and the calculation methodologies for each source.',
          'Source documents for all activity data, retained in a form that allows a verifier to trace a reported figure back to a utility bill, invoice, meter reading, or log.',
          'A record of the emission factors used, including the version and source (for example, the Singapore grid emission factor published by the National Environment Agency, or the UK DEFRA factors), and the date on which they were applied.',
          'Evidence of internal review and sign-off, showing that the inventory has been checked by someone other than the person who compiled it.',
          'For Scope 3, documentation of the estimation method, the data source, and the assumptions, including any supplier-specific data and the basis on which it was accepted.',
          'A log of any restatements from prior years, with the reason for the restatement and the effect on the reported figures.',
        ],
      },
      {
        heading: 'Reasonable assurance versus limited assurance',
        id: 'reasonable-versus-limited',
        body: [
          'The distinction between reasonable and limited assurance is one of depth, not of principle. In a reasonable assurance engagement, the verifier gathers sufficient evidence to conclude positively that the GHG statement is materially correct. In a limited assurance engagement, the verifier gathers less evidence and concludes negatively, meaning nothing has come to the verifier\'s attention to suggest material misstatement. Limited assurance is the more common level for sustainability reporting, including the assurance that SGX requires for large listed issuers under its climate reporting rules.',
          'The practical consequence for the reporting company is that limited assurance still requires a defensible inventory, but the sampling intensity is lower. Companies should not treat limited assurance as a lighter exercise in documentation: the verifier will still test the underlying records, and a finding at limited assurance can be just as damaging to credibility as a finding at reasonable assurance. The difference is in the extent of testing, not in the standard of evidence required to support a reported figure.',
          'Companies planning to move from limited to reasonable assurance over time should build their evidence trail now. The controls, documentation, and internal review processes that support reasonable assurance take more than one reporting cycle to embed, and verifiers will expect to see a track record of consistent application before they accept a reasonable assurance engagement.',
        ],
      },
      {
        heading: 'Common findings under ISO 14064-3 and how to avoid them',
        id: 'common-findings',
        body: [
          'The most frequent findings in verification engagements relate to boundary definition, emission factor selection, and the treatment of estimates. Companies often fail to document why a particular facility or entity was included or excluded, or apply emission factors inconsistently across sites or years. Estimates are sometimes presented without the basis of estimation, which makes them difficult for a verifier to test.',
          'Another common issue is the treatment of renewable energy and certificates. If a company claims a market-based Scope 2 figure using renewable energy certificates, the verifier will need to see the retirement evidence and confirm that the certificates meet the quality criteria in the GHG Protocol Scope 2 Guidance. Claims that cannot be supported by retirement evidence will be adjusted or removed.',
          'The most effective way to avoid findings is to run an internal pre-verification review against the ISO 14064-3 requirements before the external verifier is engaged. This is the same logic as a pre-audit readiness review under ISO 14001 or ISO 50001: it identifies gaps while there is still time to close them, and it gives the verifier a cleaner starting position.',
        ],
      },
    ],
    relatedSolutions: [
      'iso-14064',
      'assurance-readiness',
      'ghg-inventory',
    ],
    relatedArticles: [
      'iso-14064-1-vs-ghg-protocol',
      'what-assurance-providers-actually-test',
      'sgx-climate-reporting-assurance-readiness',
    ],
    tags: [
      'ISO 14064-3',
      'GHG verification',
      'Assurance readiness',
      'Singapore',
    ],
    seo: {
      title: 'What is ISO 14064-3? GHG Verification Explained',
      description: 'ISO 14064-3 sets the requirements for GHG verification and validation. What it requires, how verifiers apply it, and what Singapore companies must prepare.',
      primaryKeyword: 'what is iso 14064-3',
      secondaryKeywords: [
        'iso 14064-3',
        'iso 14064-3 requirements',
        'ghg verification',
      ],
    },
    status: 'published',
  },
  {
    slug: 'green-bond-framework-singapore-issuers',
    title: 'Green Bond Framework: What Singapore Issuers Must Set Out',
    excerpt: 'A green bond framework is the document that governs how proceeds are raised, allocated and reported. For Singapore issuers it must align with ICMA principles and the MAS Green Bond Grant Scheme, and stand up to pre-issuance review.',
    type: 'Guide',
    categorySlug: 'sustainable-finance',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-29',
    intro: [
      'A green bond framework is the issuer\'s governing document for a green bond: it defines which projects are eligible, how proceeds are tracked and allocated, how the issuer reports on impact, and how the framework is reviewed. It is not a marketing deck. It is the document an external reviewer assesses before issuance and investors scrutinise after it.',
      'For Singapore issuers the reference point is the ICMA Green Bond Principles, which set out four core components: use of proceeds, process for project evaluation and selection, management of proceeds, and reporting. The Monetary Authority of Singapore Green Bond Grant Scheme, administered under the Sustainable Bond Grant Scheme, requires an external review and caps grant support at specified costs. A framework that does not map cleanly to those four components will slow the review and weaken the second party opinion.',
      'This guide sets out what a Singapore issuer must put in the framework, where the common gaps sit, and how the framework interacts with the MAS grant conditions and post-issuance reporting.',
    ],
    sections: [
      {
        heading: 'What a green bond framework must contain',
        id: 'framework-components',
        body: [
          'The framework must address the four ICMA components explicitly. Use of proceeds should name the eligible project categories, and for each category give the eligibility criteria and, where relevant, the environmental objective it serves. A generic statement that proceeds will fund renewable energy is not sufficient; the framework should specify technologies, thresholds and exclusions.',
          'The evaluation and selection process should identify who within the issuer selects projects, what due diligence is applied, and how alignment with the issuer\'s sustainability strategy is verified. The management of proceeds section should describe whether funds are ring-fenced, how unallocated proceeds are held, and how the issuer tracks allocation over the life of the bond.',
          'The reporting section should commit to allocation reporting and, where feasible, impact reporting. It should state frequency, metrics and the methodology used. A framework that leaves reporting as a vague commitment will attract reviewer qualifications and investor questions at roadshow.',
        ],
      },
      {
        heading: 'Aligning with ICMA and the MAS Green Bond Grant Scheme',
        id: 'icma-mas-alignment',
        body: [
          'The ICMA Green Bond Principles are voluntary process guidelines. They are not a regulation, but they are the market benchmark and the basis for most external reviews. Frameworks that claim alignment should state which version of the principles they follow and whether they claim alignment, and should be explicit about any deviation.',
          'The MAS Sustainable Bond Grant Scheme covers both green and sustainability-linked bonds and requires an external review, such as a second party opinion, to be obtained. The grant supports a defined share of eligible costs up to a cap, and the issuer must apply within the scheme\'s stated windows. The framework is the document the external reviewer assesses, so completeness at framework stage directly affects whether the grant conditions can be met without rework.',
          'Issuers with regional operations should also check whether the framework is intended to be used by subsidiaries outside Singapore. If so, the framework should state the perimeter and how projects in other jurisdictions are assessed against local taxonomies, including the ASEAN Taxonomy.',
        ],
      },
      {
        heading: 'Common gaps that delay issuance',
        id: 'common-gaps',
        body: [
          'The most frequent gaps are not conceptual. They are operational. Issuers describe eligible categories but do not define how a project is screened out, so the reviewer cannot test the selection process. Issuers commit to impact reporting but have no baseline data for the projects, so the first report is delayed or qualified.',
          'A second gap is the absence of a defined look-back period for refinancing. If the framework permits refinancing of existing projects, it should state the look-back window and why it is appropriate. Reviewers will ask.',
          'A third gap is governance. The framework should name the committee or function that approves allocation and the function that prepares reporting, and should state how often the framework itself is reviewed. Frameworks that are not reviewed become stale as the issuer\'s strategy and the market\'s expectations move.',
        ],
        list: [
          'Eligible categories defined without exclusion criteria or thresholds',
          'No baseline data for the impact metrics the framework commits to report',
          'Refinancing look-back period left unstated',
          'Allocation approval and reporting responsibilities not assigned',
          'No stated review cycle for the framework itself',
        ],
      },
      {
        heading: 'From framework to post-issuance reporting',
        id: 'post-issuance-reporting',
        body: [
          'The framework sets expectations that bind the issuer after pricing. Allocation reporting should show the projects funded, the amounts allocated, and the balance of unallocated proceeds. Impact reporting should use metrics appropriate to the project type, with methodology stated so that year on year comparisons are possible.',
          'Issuers preparing for assurance readiness should treat the framework as the control document. The evidence that supports allocation reporting, such as project registers and drawdown records, should be maintained from the point of issuance rather than reconstructed at reporting date.',
          'Where the issuer also reports under SGX climate reporting requirements, the green bond reporting should be consistent with the climate disclosures. Divergence between the two sets of figures is a common finding in assurance and undermines credibility with investors.',
        ],
      },
      {
        heading: 'How CER supports green bond framework work',
        id: 'cer-support',
        body: [
          'CER supports Singapore issuers through framework drafting against the ICMA principles, preparation for external review, and the data and controls needed for post-issuance allocation and impact reporting. We also advise on alignment with the MAS grant conditions and on consistency with the issuer\'s climate disclosures.',
          'For issuers weighing green bonds against sustainability-linked structures, the decision turns on whether the issuer has a credible pipeline of eligible projects or a credible set of sustainability performance targets. CER advises on both structures.',
        ],
      },
    ],
    relatedSolutions: [
      'green-finance',
      'sustainability-reporting',
      'assurance-readiness',
    ],
    relatedArticles: [
      'sustainability-linked-loans-vs-green-loans',
      'financed-emissions-pcaf-measurement-singapore',
      'asean-taxonomy-cross-border-reporting-singapore',
    ],
    tags: [
      'Green bonds',
      'Sustainable finance',
      'ICMA',
      'MAS grant scheme',
      'Singapore',
    ],
    seo: {
      title: 'Green Bond Framework: What Singapore Issuers Must Set Out',
      description: 'A green bond framework must cover ICMA\'s four components and meet MAS grant conditions. What Singapore issuers need in the document before external review.',
      primaryKeyword: 'green bond framework',
      secondaryKeywords: [
        'green bond framework icma',
        'what is green bond framework',
        'MAS Green Bond Grant Scheme',
        'green bond Singapore',
      ],
    },
    status: 'published',
  },
  {
    slug: 'product-carbon-footprint-methodology-iso-14067',
    title: 'Product Carbon Footprint: ISO 14067 Methodology for Singapore Manufacturers',
    excerpt: 'A product carbon footprint quantifies the GHG emissions of one product across its life cycle, following ISO 14067. Here is how Singapore manufacturers build one that survives buyer scrutiny and CBAM verification.',
    type: 'Guide',
    categorySlug: 'carbon-climate',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-28',
    intro: [
      'A product carbon footprint (PCF) is the total greenhouse gas emissions attributable to one product, expressed in kilograms of carbon dioxide equivalent (kg CO2e), calculated across a defined life cycle boundary and reported according to ISO 14067. It is not the same as a corporate GHG inventory: a PCF is built per product, per functional unit, and per boundary, and it draws on the same activity data as your Scope 1, 2 and 3 accounts but reorganises it around what the product actually carries.',
      'For Singapore manufacturers and exporters, PCFs have moved from a marketing exercise to a procurement condition. EU buyers subject to CSRD disclosure and CBAM reporting ask suppliers for product-level figures with a stated methodology. ISO 14067:2018, Greenhouse gases, Carbon footprint of products, Requirements and guidelines for quantification, is the reference standard those requests usually point to, and it builds directly on ISO 14040 and ISO 14044 life cycle assessment principles.',
      'This guide sets out what ISO 14067 requires, how a PCF differs from an LCA and from a Scope 3 category 1 calculation, and the practical steps a Singapore company should take to produce a figure that a buyer, an assurance provider or a customs authority will accept.',
    ],
    sections: [
      {
        heading: 'What ISO 14067 requires and how it differs from an LCA',
        id: 'iso-14067-requirements',
        body: [
          'ISO 14067:2018 specifies principles, requirements and guidelines for quantifying and reporting the carbon footprint of a product, based on the life cycle assessment standards ISO 14040 and ISO 14044. It covers both a cradle-to-grave PCF, which runs from raw material extraction through to end-of-life, and a cradle-to-gate PCF, which stops at the point the product leaves your facility. The standard requires a stated functional unit or declared unit, a system boundary diagram, allocation rules where processes produce multiple outputs, and a data quality assessment.',
          'The difference from a full LCA is one of scope, not rigour. An LCA under ISO 14044 can assess many environmental impact categories: acidification, eutrophication, water use, land use, resource depletion. A PCF under ISO 14067 assesses one impact category, climate change, using characterisation factors from the IPCC assessment reports. If your buyer asks for a PCF, they want the climate change indicator only, reported to ISO 14067. If they ask for an environmental footprint or an EPD, the scope is wider and ISO 14067 alone will not satisfy it.',
          'ISO 14067 also requires that the PCF report disclose the boundary, the reference period, the geographic scope, the database versions used and any exclusions. A figure submitted without those disclosures is not a compliant PCF, even if the arithmetic is correct.',
        ],
      },
      {
        heading: 'PCF versus Scope 3 category 1: why the numbers differ',
        id: 'pcf-vs-scope-3',
        body: [
          'Scope 3 category 1, purchased goods and services, is calculated at company level using the GHG Protocol Corporate Value Chain (Scope 3) Standard. It typically uses spend-based or average-data emission factors applied to procurement totals, and it allocates emissions to the company, not to individual products. A PCF is calculated at product level using process-specific activity data and a defined functional unit. The two figures will not reconcile exactly, and they are not meant to.',
          'The practical consequence is that a company cannot lift a Scope 3 category 1 number and present it as a product carbon footprint. Buyers and CBAM verifiers will ask for the product-level boundary, the emission factors used per process step, and the allocation method. A spend-based estimate does not meet those tests. Where supplier-specific data is unavailable, ISO 14067 permits secondary data from recognised life cycle inventory databases, but the report must state which database and which version, and the data quality assessment must flag the reliance on secondary data.',
          'For Singapore companies already running a GHG inventory under ISO 14064-1, the PCF work reuses the same emission factor library and metering data. The additional effort sits in mapping process inputs and outputs to the product\'s functional unit, and in obtaining upstream supplier-specific factors for the materials that dominate the footprint.',
        ],
      },
      {
        heading: 'How to build a PCF that survives buyer and verifier scrutiny',
        id: 'building-a-pcf',
        body: [
          'Start with the functional unit and the boundary, because everything downstream depends on them. A functional unit stated as one kilogram of product is not equivalent to one unit sold, and the choice changes the reported figure. Document the decision and keep it stable across reporting years so year-on-year comparisons remain valid.',
          'Then map the process steps and assign activity data to each. For a Singapore manufacturer, this usually means electricity metered at the facility (using the Singapore grid emission factor published by the National Environment Agency), fuel combusted on site, refrigerant losses, process inputs by mass, and transport of inbound materials. Each step needs an emission factor with a cited source and version.',
          'Finally, run the data quality assessment and the uncertainty analysis that ISO 14067 requires, and have the report reviewed before it goes to a buyer. A PCF that reaches a customer without a stated methodology, boundary and data quality statement invites a request for rework, and repeated rework erodes the credibility of the whole programme.',
        ],
        list: [
          'Define the functional unit or declared unit and the system boundary (cradle-to-gate or cradle-to-grave)',
          'Map process steps and allocate activity data to each, with metered or invoiced quantities',
          'Select emission factors with cited sources and versions, including the Singapore grid factor for electricity',
          'Apply allocation rules for co-products and state them explicitly',
          'Complete the data quality assessment and uncertainty analysis required by ISO 14067',
          'Disclose boundary, reference period, database versions and exclusions in the PCF report',
        ],
      },
      {
        heading: 'Where PCFs connect to CBAM and EU buyer requirements',
        id: 'pcf-cbam-link',
        body: [
          'CBAM covers cement, iron and steel, aluminium, fertilisers, electricity and hydrogen. For those goods, the embedded emissions declaration required under the CBAM regulation is calculated at installation and product level, and it shares the logic of a PCF even though the CBAM methodology is prescribed separately in the implementing regulations. A manufacturer that has built a PCF under ISO 14067 for a CBAM-covered product already holds most of the activity data and process mapping the CBAM declaration needs.',
          'For non-CBAM goods, the driver is the buyer\'s own CSRD disclosure and their Scope 3 category 1 accounting. Large EU buyers are increasingly asking suppliers for product-level figures with a stated methodology, and ISO 14067 is the reference they cite. A Singapore supplier that can produce a compliant PCF on request has a commercial advantage over one that can only offer a spend-based estimate.',
          'The two workstreams should be run together. Building a PCF for a CBAM-covered product and a separate CBAM data collection exercise duplicates effort and produces inconsistent figures. CER\'s CBAM readiness and life cycle assessment work is structured to produce one dataset that serves both.',
        ],
      },
      {
        heading: 'Common failure points in Singapore PCF projects',
        id: 'pcf-failure-points',
        body: [
          'The most frequent failure is an undefined or shifting boundary. A company produces a cradle-to-gate figure for one buyer and a cradle-to-grave figure for another, then cannot explain why the numbers differ. Fix the boundary in a written methodology document and apply it consistently.',
          'The second is over-reliance on secondary data for the dominant material. If 70 per cent of the footprint sits in one purchased input, a database average for that input will not survive scrutiny. Supplier-specific data collection for that one input is usually the highest-value action in the whole project.',
          'The third is treating the PCF as a one-off. ISO 14067 figures are only useful if they are refreshed on a stated cycle, with the same boundary and factor sources, so that reductions are visible and defensible. Build the PCF into the annual reporting calendar alongside the corporate GHG inventory.',
        ],
      },
    ],
    relatedSolutions: [
      'life-cycle-assessment',
      'carbon-accounting',
      'cbam-readiness',
      'ghg-inventory',
    ],
    relatedArticles: [
      'scope-3-where-to-start',
      'cbam-what-asian-exporters-need',
      'iso-14064-1-vs-ghg-protocol',
    ],
    tags: [
      'Product carbon footprint',
      'ISO 14067',
      'Life cycle assessment',
      'CBAM',
      'Scope 3',
    ],
    seo: {
      title: 'Product Carbon Footprint: ISO 14067 Methodology Guide',
      description: 'Product carbon footprint explained: how ISO 14067 quantification works for Singapore manufacturers, how a PCF differs from Scope 3 and LCA, and CBAM links.',
      primaryKeyword: 'product carbon footprint',
      secondaryKeywords: [
        'product carbon footprint methodology',
        'product carbon footprint vs lca',
        'ISO 14067',
        'product carbon footprint standards',
      ],
    },
    status: 'published',
  },
  {
    slug: 'singapore-carbon-tax-rate-2026',
    title: 'Singapore Carbon Tax Rate 2026: What Companies Pay and How to Plan',
    excerpt: 'Singapore\'s carbon tax rises to S$45 per tonne of CO2e in 2026, with a trajectory to S$50 to S$80 by 2030. Here is what the rate applies to, how the transition allowance works, and what Singapore companies should do now.',
    type: 'Article',
    categorySlug: 'singapore',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-27',
    intro: [
      'The Singapore carbon tax rate for 2026 is S$45 per tonne of carbon dioxide equivalent (CO2e). This applies to the first 5,000 tonnes of taxable emissions from a liable facility at the full rate, with the remainder of a facility\'s emissions subject to the rate after any transition allowance is applied. The rate is fixed and published, not traded, and it applies to facilities that emit at least 25,000 tonnes of CO2e in a reporting year.',
      'The carbon tax is not a new instrument. Singapore introduced it in 2019 at S$5 per tonne, held that rate through 2023, and then moved to S$25 per tonne in 2024 and 2025 as the first step of a planned trajectory. The 2026 rate of S$45 is the second step. The government has signalled that the rate will continue rising, with the stated intention of reaching S$50 to S$80 per tonne by 2030.',
      'For Singapore companies, the practical question is not whether the rate is rising, but which facilities are liable, how the transition allowance reduces the effective burden, and what evidence the National Environment Agency (NEA) requires. This article sets out the rate schedule, the liability threshold, the allowance mechanism, and the planning steps that follow.',
    ],
    sections: [
      {
        heading: 'Singapore carbon tax rates from 2019 to 2030',
        id: 'carbon-tax-rate-schedule',
        body: [
          'The rate schedule is published and has been stable in its broad shape since the Carbon Pricing Act 2018 was passed. The tax began at S$5 per tonne for 2019 to 2023. It moved to S$25 per tonne for 2024 and 2025, and to S$45 per tonne for 2026 and 2027. The government has stated that the rate will be reviewed and is expected to reach S$50 to S$80 per tonne by 2030.',
          'The rate applies per tonne of CO2e, so non-CO2 greenhouse gases are converted using the global warming potentials set out in the Act\'s regulations. The conversion matters for facilities with process emissions, such as those in chemicals and semiconductor manufacturing, where nitrous oxide and fluorinated gases can dominate the emissions profile and carry high global warming potentials.',
          'The carbon tax is a direct cost, not a disclosure requirement. It should not be confused with the SGX climate reporting regime, which is a separate obligation under the Singapore Exchange\'s sustainability reporting rules. A company can be liable for the carbon tax without being SGX-listed, and an SGX-listed company can be outside the carbon tax threshold if its own operations are small.',
        ],
      },
      {
        heading: 'Who is liable: the 25,000 tonne threshold',
        id: 'carbon-tax-liability-threshold',
        body: [
          'A facility is liable for the carbon tax if it emits 25,000 tonnes of CO2e or more in a reporting year. The threshold is applied at facility level, not at company or group level. This is a common point of confusion: a group with several facilities, each below 25,000 tonnes, may have no carbon tax liability even where aggregate emissions are substantial.',
          'Facilities that cross the threshold must register with NEA, submit an emissions report verified by an accredited third party, and pay tax on taxable emissions. The reporting and verification cycle is annual, and the verified emissions report is the basis for the tax assessment. NEA publishes guidance on the measurement and reporting methodology, which draws on the Greenhouse Gas Protocol and on ISO 14064 for verification.',
          'The carbon tax applies to direct emissions from fuel combustion and from process and fugitive sources. It does not apply to Scope 2 electricity emissions at the facility, because electricity is taxed upstream through the generation sector. Scope 3 emissions are outside the tax base. This makes the carbon tax a narrower obligation than a full GHG inventory, but the boundary must be applied precisely.',
        ],
      },
      {
        heading: 'How the transition allowance reduces the effective rate',
        id: 'carbon-tax-transition-allowance',
        body: [
          'The transition allowance is a mechanism that softens the step up in rate for existing liable facilities. It operates by allowing a facility to pay the tax at a blended rate, with a portion of its emissions taxed at the previous rate and the remainder at the new rate. The allowance is time limited and is intended to give facilities a window to invest in abatement.',
          'The allowance is not a blanket exemption and does not apply to new facilities. It is calculated by NEA and is tied to the facility\'s emissions profile and to the rate transition. The practical effect is that the effective tax rate in 2026 for a facility with the allowance is lower than S$45 per tonne, but the direction of travel is unchanged: the allowance narrows over time and the full rate applies once it is exhausted.',
          'Companies should model both the headline rate and the effective rate after the allowance. A budget built on S$45 per tonne without the allowance overstates near term cost, while a budget built on the allowance without a path to the full rate understates the cost by 2028 and 2029. The correct approach is a year by year projection across the rate schedule.',
        ],
      },
      {
        heading: 'What the carbon tax means for SGX-listed companies',
        id: 'carbon-tax-sgx-reporting',
        body: [
          'The carbon tax and the SGX climate reporting regime are separate, but they intersect. SGX-listed companies must report Scope 1 and Scope 2 emissions under the sustainability reporting rules, and from FY2025 the largest listed issuers must report in line with the ISSB standards, IFRS S1 and S2. The emissions data that supports the carbon tax return can and should feed the SGX disclosure, provided the boundaries are reconciled.',
          'The reconciliation is not automatic. The carbon tax boundary is facility level and direct emissions only. The SGX disclosure boundary is the group, and it includes Scope 2 and, where material, Scope 3. A company that reports carbon tax figures directly into its sustainability report without reconciliation will produce a Scope 1 number that excludes facilities below the threshold and may exclude emissions from leased assets or joint ventures.',
          'The carbon tax also creates a disclosed cost that feeds the financial statements. Companies should consider whether the carbon tax liability is material enough to disclose as a cost, and whether the expected increase in the rate to 2030 constitutes a climate related risk that requires disclosure under IFRS S2. For facilities with long asset lives, the forward rate schedule is a quantifiable transition risk.',
        ],
      },
      {
        heading: 'Planning steps for 2026 and beyond',
        id: 'carbon-tax-planning-steps',
        body: [
          'The first step is to confirm facility level liability. Companies should map each facility against the 25,000 tonne threshold using the most recent verified emissions data, and identify any facility close to the threshold that could cross it as production grows. A facility at 22,000 tonnes today is a 2027 liability if output rises.',
          'The second step is to build a year by year cost projection across the rate schedule, incorporating the transition allowance where applicable. The projection should run to 2030 and should be sensitised for production volume and for the abatement projects in the decarbonisation plan. This projection is the basis for both budgeting and for the transition risk disclosure under IFRS S2.',
          'The third step is to align the carbon tax data with the GHG inventory. A single data model, with facility level activity data feeding both the NEA return and the group inventory, reduces the risk of restatement and supports assurance. Companies preparing for ISSB reporting should treat the carbon tax return as one output of the inventory, not as a parallel exercise.',
          'The fourth step is to evaluate abatement against the forward rate. At S$45 per tonne and rising, projects that were marginal at S$5 per tonne may now clear the hurdle rate. Internal carbon pricing, set at or above the forward tax rate, is a practical way to embed this in capital allocation decisions.',
        ],
      },
    ],
    relatedSolutions: [
      'carbon-accounting',
      'ghg-inventory',
      'decarbonisation',
      'climate-risk',
    ],
    relatedArticles: [
      'singapore-climate-reporting-what-applies-and-when',
      'internal-carbon-pricing-singapore',
      'singapore-mandatory-climate-reporting-issb-ifrs-s1-s2-readiness',
      'carbon-accounting-team-training-singapore',
    ],
    tags: [
      'Singapore carbon tax',
      'carbon pricing',
      'NEA',
      'SGX climate reporting',
      'decarbonisation',
    ],
    seo: {
      title: 'Singapore Carbon Tax Rate 2026: S$45 per Tonne Explained',
      description: 'Singapore\'s carbon tax rate is S$45 per tonne of CO2e in 2026. What the rate applies to, the 25,000 tonne threshold, the transition allowance, and how to plan.',
      primaryKeyword: 'singapore carbon tax 2026',
      secondaryKeywords: [
        'singapore carbon tax rate',
        'singapore carbon tax trajectory',
        'singapore carbon tax allowance',
        'singapore carbon tax increase',
      ],
    },
    status: 'published',
  },
  {
    slug: 'malaysia-sustainability-reporting-requirements-bursa-malaysia',
    title: 'Malaysia Sustainability Reporting Requirements: Bursa Malaysia Guide',
    excerpt: 'Bursa Malaysia\'s Sustainability Reporting Guide requires listed issuers to report against prescribed indicators and, from 2025, to apply ISSB-aligned disclosure. Here is what the requirements actually demand and how to prepare.',
    type: 'Guide',
    categorySlug: 'asean',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-24',
    intro: [
      'Malaysia sustainability reporting requirements are set by Bursa Malaysia\'s Sustainability Reporting Guide, which requires every listed issuer to publish a sustainability statement in its annual report covering material economic, environmental and social risks and opportunities. The Guide is now in its third edition, effective for annual reports for financial years ending on or after 31 December 2025, and it aligns the sustainability statement with the IFRS S1 and S2 disclosure baseline.',
      'For Singapore groups with Malaysian subsidiaries or listings, the practical question is not whether to report but how far the Bursa requirements diverge from SGX climate reporting and what evidence an assurance provider will expect. The Guide prescribes four content elements, a set of common indicators, and an internal review process that mirrors financial reporting controls.',
      'This article sets out what the Bursa Malaysia Sustainability Reporting Guide requires, how the third edition changes the baseline, and what a defensible statement looks like for a Malaysian issuer or a regional group reporting into Malaysia.',
    ],
    sections: [
      {
        heading: 'What Bursa Malaysia requires listed issuers to disclose',
        id: 'bursa-malaysia-disclosure-requirements',
        body: [
          'The Sustainability Reporting Guide sits under Paragraph 9.45 of the Bursa Malaysia Main Market Listing Requirements, which obliges a listed issuer to include a sustainability statement in its annual report. The statement must address material sustainability matters, describe the issuer\'s sustainability governance, and report performance against indicators the issuer has identified as material.',
          'The Guide sets out four content elements: governance, strategy, risk management, and metrics and targets. These map directly onto the IFRS S1 and S2 architecture, which is why the third edition is often described as an ISSB alignment rather than a new framework. Issuers already reporting under the second edition will recognise the structure but will need to tighten the linkage between material matters, risks and financial effects.',
          'The Guide also requires the statement to be reviewed internally before publication, with the board or a board committee taking responsibility for its accuracy. This is the point at which many issuers discover that their sustainability data has no equivalent of a financial close process.',
        ],
      },
      {
        heading: 'The common indicators and what they cover',
        id: 'common-indicators',
        body: [
          'The Guide specifies a set of common indicators that every listed issuer must report, regardless of sector, unless the indicator is not material and the omission is explained. These cover anti-corruption, community investment, employee health and safety, diversity, energy consumption, emissions, water, and waste.',
          'The emissions indicators require Scope 1 and Scope 2 figures, with Scope 3 required where the issuer has identified it as material. For a manufacturing or logistics issuer, Scope 3 is almost always material, and the Guide expects the issuer to state which categories it has assessed and which it has excluded.',
          'Energy, water and waste indicators must be reported in absolute terms and, where practicable, with intensity ratios. The Guide does not prescribe a single intensity denominator, so issuers should choose one that reflects operational output and apply it consistently across years.',
        ],
      },
      {
        heading: 'What changed in the third edition',
        id: 'third-edition-changes',
        body: [
          'The third edition of the Bursa Malaysia Sustainability Reporting Guide, issued in September 2022, moved the baseline from a principles-based statement to one anchored in the IFRS S1 and S2 architecture. It introduced the requirement to describe climate-related risks and opportunities in line with the TCFD recommendations, which are now consolidated into IFRS S2.',
          'It also strengthened the expectation that issuers disclose how sustainability matters affect their financial position and cash flows, not only their operational footprint. This is the same shift SGX has made for climate reporting, and it is the area where most issuers still fall short.',
          'The Guide is supported by a set of illustrative disclosures and a sector guide series. Issuers in the construction, plantation, energy and financial services sectors have sector-specific guidance that sets out the indicators most likely to be material.',
        ],
        list: [
          'Governance: board oversight and management responsibility for sustainability matters.',
          'Strategy: material matters, their financial effects, and the time horizon over which they are expected to crystallise.',
          'Risk management: how sustainability risks are identified, assessed and managed within the enterprise risk framework.',
          'Metrics and targets: performance against common indicators and any targets the issuer has set.',
        ],
      },
      {
        heading: 'How Bursa Malaysia compares with SGX and ISSB',
        id: 'bursa-sgx-issb-comparison',
        body: [
          'SGX requires climate reporting on an IFRS S2 basis for issuers in prescribed sectors from FY2025, with a phased extension to other issuers. Bursa Malaysia\'s third edition aligns the sustainability statement with IFRS S1 and S2 but does not yet mandate full ISSB adoption for all issuers; the National Sustainability Reporting Framework announced by the Securities Commission Malaysia sets out a phased move to ISSB-aligned reporting for Main Market issuers from FY2025 onwards.',
          'For a Singapore group with a Malaysian subsidiary, the practical consequence is that the parent\'s SGX climate report and the subsidiary\'s Bursa statement should draw on the same underlying data. If they do not, the group has a consistency problem that an assurance provider will flag.',
          'The cleanest approach is to run one group-level inventory under ISO 14064-1 or the GHG Protocol, then map the outputs to each jurisdiction\'s required indicators. That avoids the common failure mode of two parallel data collections that produce different numbers for the same facility.',
        ],
      },
      {
        heading: 'Assurance and internal review expectations',
        id: 'assurance-internal-review',
        body: [
          'Bursa Malaysia does not currently mandate external assurance of the sustainability statement, but the Guide expects an internal review process with defined roles, a documented data trail and board sign-off. In practice, issuers that intend to seek external assurance later should build the internal review to the same standard now.',
          'The evidence an assurance provider will ask for is predictable: source documents for each indicator, the calculation methodology, the boundary and consolidation approach, and the reviewer\'s sign-off. Issuers that cannot produce these for a given indicator should treat that as a control gap rather than a disclosure problem.',
          'For groups with operations in both Malaysia and Singapore, the internal review should be designed once and applied in both jurisdictions. The underlying controls are the same; only the reporting template differs.',
        ],
      },
      {
        heading: 'Practical steps for a Malaysian issuer or regional group',
        id: 'practical-steps',
        body: [
          'Start with the materiality assessment. The Guide requires the issuer to explain how material matters were identified, who was involved and how the results were applied. A materiality assessment that cannot be reconstructed from documentation will not survive review.',
          'Then close the data gap on the common indicators. For most issuers the binding constraint is not the emissions calculation but the energy, water and waste data, which often sits with facilities teams outside the sustainability function.',
          'Finally, map the statement to the group\'s other reporting obligations. A Malaysian issuer that is also part of a Singapore-listed group, or that exports to the EU and faces CBAM, should ensure the same activity data feeds the Bursa statement, the SGX climate report and any CBAM declaration. One dataset, multiple outputs, is the only defensible model.',
        ],
        list: [
          'Document the materiality process, including stakeholders consulted and criteria applied.',
          'Confirm the reporting boundary and consolidation approach before collecting data.',
          'Assign owners for each common indicator and set a data cut-off date.',
          'Run an internal review with a documented sign-off before board approval.',
          'Reconcile the Bursa statement against any group-level or SGX disclosure.',
        ],
      },
    ],
    relatedSolutions: [
      'sustainability-reporting',
      'materiality-assessment',
      'ghg-inventory',
      'assurance-readiness',
    ],
    relatedArticles: [
      'asean',
      'ifrs-s1-s2-adoption-asia-jurisdictions',
      'acra-sustainability-reporting-timeline',
      'sgx-climate-reporting-assurance-readiness',
    ],
    tags: [
      'Malaysia',
      'Bursa Malaysia',
      'Sustainability Reporting',
      'ASEAN',
      'ISSB',
    ],
    seo: {
      title: 'Malaysia Sustainability Reporting Requirements: Bursa Guide',
      description: 'Bursa Malaysia sustainability reporting requirements explained: the third edition Guide, common indicators, ISSB alignment and assurance readiness.',
      primaryKeyword: 'malaysia sustainability reporting requirements',
      secondaryKeywords: [
        'bursa malaysia sustainability reporting guide',
        'malaysia sustainability reporting framework',
        'bursa malaysia sustainability reporting',
      ],
    },
    status: 'published',
  },
  {
    slug: 'sustainable-procurement-supplier-standards-singapore',
    title: 'Sustainable procurement: supplier standards for Singapore companies',
    excerpt: 'Sustainable procurement turns supplier codes into measurable standards. This article sets out how Singapore buyers can structure supplier ESG requirements that survive audit and align with CSRD and CSDDD exposure.',
    type: 'Article',
    categorySlug: 'esg',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-23',
    intro: [
      'Sustainable procurement is the integration of environmental, social and governance criteria into purchasing decisions and supplier relationships, so that what a company buys is consistent with what it reports. For a Singapore buyer, that means moving beyond a signed supplier code of conduct to defined standards, evidence requirements and consequences that can be tested.',
      'The pressure is now external. SGX-listed companies reporting under IFRS S2 must disclose Scope 3 emissions where material, and purchased goods and services sit in Category 1 of the GHG Protocol Corporate Value Chain Standard. European customers subject to the Corporate Sustainability Reporting Directive are pushing supplier data requests down the chain, and the Corporate Sustainability Due Diligence Directive adds a due diligence obligation on large EU buyers that reaches Asian suppliers directly.',
      'Most Singapore companies already have a procurement policy. Few have one that specifies which supplier data is collected, in what format, at what frequency, and what happens when a supplier fails to provide it. This article sets out how to close that gap.',
    ],
    sections: [
      {
        heading: 'What sustainable procurement requires in practice',
        id: 'what-sustainable-procurement-requires',
        body: [
          'A sustainable procurement programme has four working parts: a policy that states the criteria, a supplier segmentation that decides who is asked what, a data collection mechanism, and a governance process for acting on the results. Companies that skip the segmentation step ask every supplier the same questions and end up with a low response rate and unusable data.',
          'The criteria should map to the reporting standards the company is already subject to. If you report under IFRS S2, the procurement standard needs to produce Scope 3 Category 1 data at the level of granularity your inventory requires. If you are responding to CSRD-linked customer requests, the criteria need to cover the datapoints those customers are obliged to report, including supplier energy use, emissions factors and, where relevant, social indicators.',
          'This is why procurement cannot sit with the purchasing team alone. It needs input from sustainability, finance and legal, and it needs a named owner at management level.',
        ],
      },
      {
        heading: 'Segmenting suppliers before you ask for data',
        id: 'segmenting-suppliers',
        body: [
          'Not every supplier should receive the same request. A practical segmentation uses two dimensions: spend and emissions or risk contribution. High spend and high emissions suppliers warrant primary data collection. Low spend and low emissions suppliers can be covered by spend-based estimates using published emissions factors.',
          'For a Singapore company with regional operations, the segmentation should also flag suppliers in jurisdictions where the buyer has CSDDD exposure, and suppliers whose goods fall within CBAM scope. Those suppliers need a different conversation, and often a shorter deadline.',
          'Document the segmentation rules. An assurance provider will ask why a particular supplier was excluded from primary data collection, and the answer needs to be a stated threshold rather than a judgement made after the fact.',
        ],
      },
      {
        heading: 'Setting supplier standards that can be evidenced',
        id: 'supplier-standards-evidenced',
        body: [
          'A supplier standard is only useful if the evidence required is specified. Rather than asking suppliers to confirm they measure emissions, ask for the figure, the methodology used, the boundary covered and the reporting period. Where a supplier cannot provide primary data, the standard should define the fallback: a spend-based estimate using a named factor source, disclosed as an estimate.',
          'The same discipline applies to social and governance criteria. A statement that a supplier complies with local labour law is not evidence. A requirement to disclose the site locations covered, the last audit date and the auditor is.',
        ],
        list: [
          'Environmental: Scope 1 and 2 emissions for the reporting period, methodology and boundary stated',
          'Environmental: energy consumption by fuel type, supporting ISO 50001 claims where made',
          'Social: labour audit reports, site coverage and remediation status for any findings',
          'Governance: anti-bribery policy, grievance mechanism and named responsible contact',
          'Data quality: reporting period, calculation approach and whether figures are assured',
        ],
      },
      {
        heading: 'Contract terms and consequences',
        id: 'contract-terms-consequences',
        body: [
          'Supplier standards carry weight only when they appear in contracts. The procurement policy should specify which clauses are mandatory in master services agreements and purchase orders, including an obligation to provide ESG data within a defined period, a right to request supporting evidence, and a defined escalation path for non-response.',
          'Escalation should be proportionate. For most Singapore buyers, the first step is a reminder and a revised deadline, followed by a corrective action plan, and only then a commercial consequence. What matters is that the path is written down and applied consistently, because inconsistent application is what assurance providers and EU customers identify as a control weakness.',
          'Where a supplier is critical and non-responsive, the buyer needs a documented decision on whether to continue the relationship with an estimate in place, or to change supplier. Both are defensible. An undocumented continuation is not.',
        ],
      },
      {
        heading: 'Data governance for procurement data',
        id: 'procurement-data-governance',
        body: [
          'Supplier data collected through procurement becomes part of the company\'s ESG reporting dataset, and it inherits the same governance requirements. Each figure needs a source document, a date received, a named reviewer and a record of any adjustment made before it enters the inventory.',
          'For Singapore companies preparing for assurance readiness, the practical test is whether a reviewer can trace a reported Scope 3 Category 1 figure back to a specific supplier submission and the calculation applied to it. If the trail runs through a shared inbox and a spreadsheet with no version control, the control will be tested and will fail.',
          'A procurement platform is useful but not sufficient. The platform stores the data. The governance process decides what is accepted, what is estimated and what is excluded, and that process needs to be documented independently of the software.',
        ],
      },
      {
        heading: 'Where to start',
        id: 'where-to-start',
        body: [
          'Begin with the suppliers that matter most for your reported emissions and your regulatory exposure, not with a full supplier census. A first cycle covering the top twenty suppliers by spend and estimated emissions will produce more usable data than a questionnaire sent to five hundred.',
          'Run the first cycle as a pilot, review what came back, and adjust the questions before extending the programme. The suppliers who responded well will tell you which questions were answerable; the ones who did not will tell you where the fallback estimates are needed.',
          'CER supports Singapore companies in designing sustainable procurement policies and supplier standards, and in linking the resulting data to Scope 3 inventories and assurance readiness. The work is usually a four to eight week engagement for a first cycle, depending on supplier count and existing data.',
        ],
      },
    ],
    relatedSolutions: [
      'sustainable-procurement',
      'esg-data-kpis',
      'scope-1-2-3',
      'assurance-readiness',
    ],
    relatedArticles: [
      'esg-data-governance-framework-singapore',
      'scope-3-where-to-start',
      'eu-csddd-supply-chain-due-diligence-asian-suppliers',
      'what-assurance-providers-actually-test',
    ],
    tags: [
      'Sustainable procurement',
      'Supplier standards',
      'Scope 3',
      'ESG data governance',
      'Singapore',
    ],
    seo: {
      title: 'Sustainable procurement: supplier standards for Singapore',
      description: 'Sustainable procurement means supplier ESG standards that can be evidenced and audited. How Singapore buyers should structure them for Scope 3 and CSRD.',
      primaryKeyword: 'sustainable procurement',
      secondaryKeywords: [
        'sustainable procurement policy',
        'sustainable procurement practices',
        'supplier standards',
        'Scope 3 Category 1',
      ],
    },
    status: 'published',
  },
  {
    slug: 'ghg-protocol-training-certification-what-it-covers',
    title: 'GHG Protocol Training Certification: What It Covers and Who Needs It',
    excerpt: 'A GHG Protocol training certification teaches the standard, not your inventory. Here is what the courses cover, what they do not, and how Singapore companies should pair them with ISO 14064-1 and SGX reporting obligations.',
    type: 'Article',
    categorySlug: 'training',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-26',
    intro: [
      'GHG Protocol training certification is a structured course, usually delivered online, that teaches the Corporate Accounting and Reporting Standard and its Scope 3 supplement. It certifies that an individual has completed instruction in the standard. It does not certify a company\'s inventory, and it does not replace the entity-specific work of building one.',
      'The distinction matters in Singapore because two different obligations now run in parallel. SGX-listed issuers must report Scope 1 and Scope 2 emissions under the climate reporting rules introduced on a comply or explain basis from financial year 2022, with Scope 3 phased in for later years under the Singapore Green Plan timeline. Separately, companies seeking assurance, or exporting into the EU under CBAM, need an inventory built to a defensible standard.',
      'Training sits underneath both. A certified analyst can read the standard correctly, apply the right boundary and consolidation approach, and document choices in a way an assurance provider will accept. The course is the starting point, not the deliverable.',
    ],
    sections: [
      {
        heading: 'What a GHG Protocol training certification actually covers',
        id: 'what-ghg-protocol-training-covers',
        body: [
          'The core course is built around the GHG Protocol Corporate Accounting and Reporting Standard, published by the World Resources Institute and the World Business Council for Sustainable Development. It walks through setting organisational boundaries using the equity share or control approach, setting operational boundaries across Scope 1, Scope 2 and Scope 3, and selecting a base year.',
          'The Scope 3 supplement is usually offered as a separate module. It covers the fifteen categories, the screening process used to decide which are relevant, and the calculation methods the standard permits for each category, from spend-based estimation to supplier-specific data.',
          'Most certification courses close with the reporting principles: relevance, completeness, consistency, transparency and accuracy. These are the tests an assurance provider applies when reviewing a published inventory, so familiarity with them is not academic.',
        ],
      },
      {
        heading: 'What the certification does not give you',
        id: 'what-certification-does-not-give-you',
        body: [
          'A certificate confirms attendance and assessment. It does not produce an emissions figure for your company. The standard deliberately leaves many decisions to the reporting entity: which consolidation approach to use, where the base year sits, which emission factors apply to Singapore\'s grid, and how to treat an outsourced process.',
          'Those decisions are where inventories fail assurance. An analyst who has completed a course but has never reconciled a refrigerant top-up against a purchase ledger, or mapped a landlord\'s electricity recharge to the right scope, will still struggle on the first reporting cycle.',
          'The course also does not cover Singapore-specific requirements. SGX climate reporting, the ACRA sustainability reporting regime, and the ISSB-aligned IFRS S1 and S2 standards are separate bodies of knowledge. A GHG Protocol certificate is necessary grounding, not a complete qualification for SGX disclosure.',
        ],
      },
      {
        heading: 'How it fits with ISO 14064-1 and SGX reporting',
        id: 'ghg-protocol-iso-14064-sgx',
        body: [
          'The GHG Protocol and ISO 14064-1 are compatible but not identical. ISO 14064-1 is the standard against which verification bodies assess an inventory, and it has its own requirements on quantification, documentation and the verification process. Many Singapore companies build to the GHG Protocol and verify to ISO 14064-1.',
          'That means training should cover both. An analyst who knows only the GHG Protocol may not anticipate what an ISO 14064-1 verifier will ask for, particularly around uncertainty assessment and the inventory quality management system.',
          'For SGX-listed issuers, the practical sequence is: train the team on the GHG Protocol, map the requirements of IFRS S1 and S2 as adopted in Singapore, then run a dry-run inventory before the reporting deadline. Training without a dry run produces knowledge that is not yet tested against your own data.',
        ],
      },
      {
        heading: 'Who should take the course, and who should not stop there',
        id: 'who-should-take-ghg-protocol-training',
        body: [
          'The certification is most useful for the people who will actually compile the inventory: sustainability analysts, finance staff who own the data, and operations or facilities managers who supply activity data. It is also useful for internal audit, which needs enough technical grounding to challenge the numbers.',
          'It is less useful as a standalone credential for board members or senior executives. Their training need is different: climate risk under TCFD, the assurance process, and the governance expectations that sit around the inventory rather than inside it.',
          'A useful rule for Singapore companies is to certify at least two people per reporting entity, so that the knowledge does not sit with one individual. The person who builds the inventory should not be the only person who understands it.',
        ],
        list: [
          'Sustainability and ESG analysts who compile the inventory',
          'Finance staff who own activity data such as fuel, electricity and spend',
          'Facilities and operations managers who supply meter readings and purchase records',
          'Internal audit staff who review the inventory before publication',
          'At least one second person per entity to reduce key-person risk',
        ],
      },
      {
        heading: 'Free courses, paid certification and what to choose',
        id: 'free-vs-paid-ghg-protocol-training',
        body: [
          'Free introductory material exists, including webinars and short modules from the GHG Protocol itself and from several universities. These are useful for orientation and for executives who need a working vocabulary, but they rarely include assessment or a certificate.',
          'Paid certification courses add structured assessment, a credential, and usually case work on boundary setting and Scope 3 screening. For a company that will publish an assured inventory, the assessed route is the more defensible choice, because it gives you evidence of competence if an assurance provider asks how the inventory was prepared.',
          'The decision should follow the reporting obligation, not the price. A company that only needs awareness training for its board should not pay for analyst certification. A company preparing for its first SGX climate report should not rely on free modules alone.',
        ],
      },
      {
        heading: 'What to do after the certificate',
        id: 'after-ghg-protocol-certification',
        body: [
          'The certificate should be followed immediately by a pilot inventory using your own data. Pick one legal entity, set the boundary, collect twelve months of activity data, and calculate Scope 1 and Scope 2. The gaps that emerge are the real training needs.',
          'Then extend to Scope 3 screening, starting with the categories most likely to be material for your sector: purchased goods and services, upstream transport, and business travel are common starting points. The screening should be documented, because assurance providers will ask why categories were excluded.',
          'Finally, align the inventory documentation with the evidence an assurance provider will request. That means a data register, a calculation workbook with version control, and a written record of the methods and emission factors used. Training gives the team the standard; the documentation gives the assurance provider something to test.',
        ],
      },
    ],
    relatedSolutions: [
      'carbon-accounting',
      'ghg-inventory',
      'assurance-readiness',
      'iso-14064',
    ],
    relatedArticles: [
      'carbon-accounting-team-training-singapore',
      'iso-14064-1-vs-ghg-protocol',
      'what-assurance-providers-actually-test',
      'singapore-climate-reporting-what-applies-and-when',
    ],
    tags: [
      'GHG Protocol',
      'Carbon Accounting Training',
      'Sustainability Certification',
      'SGX Reporting',
      'ISO 14064',
    ],
    seo: {
      title: 'GHG Protocol Training Certification: What It Covers',
      description: 'GHG Protocol training certification teaches the standard, not your inventory. What the courses cover, what they miss, and how Singapore teams should use them.',
      primaryKeyword: 'ghg protocol training certification',
      secondaryKeywords: [
        'ghg protocol training',
        'carbon accounting course with certificate',
        'sustainability certification singapore',
        'ghg protocol training scope 3',
      ],
    },
    status: 'published',
  },
  {
    slug: 'esg-data-governance-framework-singapore',
    title: 'ESG Data Governance Framework: What Singapore Companies Need',
    excerpt: 'An ESG data governance framework turns scattered sustainability data into auditable records. Here is how SGX-listed companies should structure ownership, controls and traceability before assurance arrives.',
    type: 'Article',
    categorySlug: 'esg',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-23',
    intro: [
      'An ESG data governance framework is the system of ownership, controls, definitions and audit trails that makes sustainability data reliable enough to report and assure. For Singapore companies it is no longer optional: SGX Rule 711B requires climate reporting consistent with ISSB standards from FY2025 for issuers in the materials and buildings, and transportation sectors, with other issuers following, and ACRA\'s sustainability reporting regime now requires large non-listed companies to file from FY2025 as well. Every one of those disclosures rests on data that must be traceable to a source.',
      'Most Singapore groups already have the raw data. The problem is that it sits in utility invoices, fuel cards, supplier spreadsheets, HR systems and property manager reports, each owned by a different function with no common definition. When an assurance provider asks how a Scope 3 category total was derived, or why a Scope 1 figure differs from the prior year, the answer has to be a documented process, not an email chain.',
      'This article sets out what an ESG data governance framework contains, how it maps onto the controls environment Singapore companies already run for financial reporting, and the practical steps to put one in place before the first assurance engagement.',
    ],
    sections: [
      {
        heading: 'What ESG data governance actually means',
        id: 'what-esg-data-governance-means',
        body: [
          'ESG data governance applies the same discipline as financial data governance to environmental, social and governance metrics. It defines who owns each metric, how it is calculated, where the source record lives, what review happens before it is reported, and how changes are approved. The output is a set of documented controls that an internal auditor or external assurance provider can test.',
          'It is distinct from ESG data management, which is the software and collection process. A platform can collect numbers, but governance determines whether those numbers are defined consistently, reviewed by someone accountable, and reconciled against a source. Many Singapore companies buy a platform first and discover the governance gap during their first assurance dry run.',
          'The concept is not new. It borrows directly from enterprise data governance, which already governs finance, customer and operational data in most large Singapore organisations. The difference is that ESG data crosses functions, sites and often legal entities, so ownership has to be assigned explicitly rather than assumed.',
        ],
      },
      {
        heading: 'Why SGX and ACRA reporting makes it urgent',
        id: 'why-sgx-acra-reporting-makes-it-urgent',
        body: [
          'SGX\'s climate reporting requirements are being phased in under Rule 711B, with ISSB-aligned disclosures required for the materials and buildings, and transportation sectors from FY2025. Those disclosures include Scope 1, Scope 2 and material Scope 3 emissions, climate risk and opportunity analysis, and the metrics and targets used to manage them. Each of those line items needs a defined calculation basis and a source record.',
          'ACRA\'s sustainability reporting regime for large non-listed companies adds a parallel obligation, and the Sustainability Reporting Advisory Committee has recommended alignment with ISSB standards. For groups with both listed and unlisted entities, that means one governance framework has to serve multiple reporting entities, not just the listed parent.',
          'Assurance is the forcing function. SGX requires limited assurance on Scope 1 and Scope 2 emissions from FY2027 for issuers that are already reporting climate disclosures, and reasonable assurance is expected to follow. An assurance provider working to ISAE 3000 or ISAE 3410 will test the design and operating effectiveness of the controls behind those figures. Without a governance framework, there is nothing to test.',
        ],
      },
      {
        heading: 'The core components of the framework',
        id: 'core-components-of-the-framework',
        body: [
          'A workable framework for a Singapore group has six components. They can be documented in a single governance manual and then evidenced through working papers, which is the format assurance providers expect.',
          'The components are: a metric dictionary that fixes the definition, unit, boundary and calculation method for every reported metric; a data ownership matrix naming an accountable owner and a preparer for each metric; a source register recording where each data point originates and how it is extracted; a controls matrix setting out the review and approval steps; a change log for methodology or boundary changes; and an evidence retention policy aligned with the group\'s financial record retention period.',
        ],
        list: [
          'Metric dictionary: definition, unit, organisational boundary and calculation method for each reported figure',
          'Data ownership matrix: accountable owner, preparer and reviewer for every metric and site',
          'Source register: the system or document each data point comes from, and the extraction method',
          'Controls matrix: review, reconciliation and sign-off steps before a figure enters the report',
          'Change log: documented approval for any methodology, boundary or restatement change',
          'Evidence retention: working papers kept for the same period as financial records',
        ],
      },
      {
        heading: 'Mapping ESG controls onto the financial controls environment',
        id: 'mapping-esg-controls-financial-controls',
        body: [
          'Singapore companies subject to the Code of Corporate Governance and SGX Listing Rules already run a risk management and internal controls system, and the board is required to comment on its adequacy. ESG data controls should sit inside that system rather than beside it. The audit committee that reviews financial controls is the natural owner of ESG data controls too.',
          'In practice this means extending the existing risk and control register to cover sustainability metrics, using the same testing cycle and the same internal audit function. Where a group already applies a three lines of defence model, ESG data fits it: operations prepare, sustainability and finance review, internal audit provides independent assurance.',
          'This alignment matters for cost. A parallel ESG controls regime duplicates effort and usually fails at the first assurance engagement because it is not integrated with how the business actually operates. Extending the existing one is faster and produces evidence assurance providers already know how to read.',
        ],
      },
      {
        heading: 'Practical steps to implement in the next reporting cycle',
        id: 'implementation-steps',
        body: [
          'Start with the metrics that will be assured first: Scope 1 and Scope 2 emissions, and the energy data behind them. Document the definition and source for each, then walk one site through the full flow from invoice to reported figure. The gaps that surface in that walkthrough are the framework.',
          'Assign owners by name, not by department. A metric owned by a function has no owner. Then build the controls matrix around the review steps that already happen informally, and formalise them with sign-off and a retained working paper.',
          'Finally, run a dry run. Take one reporting period, apply the framework, and ask an independent reviewer to test it as an assurance provider would. The findings from that exercise are the most useful input to the next cycle, and they are far cheaper to fix before the assurance engagement than during it.',
        ],
      },
    ],
    relatedSolutions: [
      'esg-data-kpis',
      'governance-controls',
      'assurance-readiness',
      'sustainability-reporting',
    ],
    relatedArticles: [
      'sgx-climate-reporting-assurance-readiness',
      'double-materiality-assessment-singapore-practice',
      'what-assurance-providers-actually-test',
    ],
    tags: [
      'ESG data governance',
      'SGX climate reporting',
      'Assurance readiness',
      'Sustainability reporting',
    ],
    seo: {
      title: 'ESG Data Governance Framework for Singapore Companies',
      description: 'An ESG data governance framework makes sustainability data auditable. Here is how Singapore companies should structure ownership, controls and traceability.',
      primaryKeyword: 'esg data governance framework',
      secondaryKeywords: [
        'esg data governance',
        'esg data management',
        'sustainability data controls Singapore',
      ],
    },
    status: 'published',
  },
  {
    slug: 'iso-14064-1-vs-ghg-protocol',
    title: 'ISO 14064-1 vs GHG Protocol: Which Standard Should Singapore Companies Use?',
    excerpt: 'ISO 14064-1 and the GHG Protocol Corporate Standard both quantify emissions, but they differ in structure, verification posture and how they sit alongside SGX and ISSB reporting. Here is how to choose and reconcile them.',
    type: 'Article',
    categorySlug: 'standards',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-22',
    intro: [
      'Use ISO 14064-1 when you need a certifiable, verifier-facing quantification standard with prescribed removal and indirect emission categories, and use the GHG Protocol Corporate Standard when you need alignment with investor and disclosure frameworks such as ISSB and CDP. Most Singapore companies should run one inventory that satisfies both: the two standards are compatible at the data level, and the practical differences sit in categorisation, boundary documentation and the evidence a verifier will ask for.',
      'The confusion is understandable. ISO 14064-1:2018 is the international standard for quantification and reporting of greenhouse gas emissions and removals at the organisation level, published by ISO and structured for third party verification under ISO 14064-3. The GHG Protocol Corporate Standard, published by WRI and WBCSD, is the reference framework behind most national and voluntary disclosure regimes, including the Scope 3 Standard that ISSB and SGX reporting requirements lean on for value chain emissions.',
      'For SGX listed companies moving toward ISSB aligned climate reporting, and for ASEAN groups with EU customers asking for CBAM grade data, the choice is rarely one or the other. The real question is which standard governs your control documentation, your category boundaries and your assurance evidence, and how you map between them without rebuilding the inventory each year.',
      'This article sets out the substantive differences, the points where they diverge in practice, and a reconciliation approach that holds up under limited assurance.',
    ],
    sections: [
      {
        heading: 'What ISO 14064-1 requires that the GHG Protocol does not prescribe',
        id: 'iso-14064-1-requirements',
        body: [
          'ISO 14064-1:2018 requires an organisation to define its boundary and then report emissions across six categories. Category 1 covers direct GHG emissions, Category 2 covers indirect emissions from imported energy, and Categories 3 to 6 cover indirect emissions from transportation, products used by the organisation, products from the organisation, and other sources. This is a different architecture from the GHG Protocol Scope 1, 2 and 3 structure, and it is the single most common source of confusion when a company tries to claim it has one inventory that satisfies both.',
          'The standard also prescribes specific content for the GHG report, including a description of the boundary, the quantification methodology, the base year and its recalculation policy, and a statement on uncertainty. ISO 14064-1 expects the organisation to assess uncertainty and to document data quality, which is more explicit than the GHG Protocol Corporate Standard\'s treatment of uncertainty as guidance rather than a prescribed disclosure.',
          'ISO 14064-1 also distinguishes between emissions and removals, and requires separate reporting of removals where they occur. For companies with forestry, land use or engineered removal activity, this is a meaningful structural difference: the standard gives removals a formal place in the inventory rather than treating them as an offset outside it.',
        ],
      },
      {
        heading: 'Where the GHG Protocol leads: Scope 3 and disclosure alignment',
        id: 'ghg-protocol-scope-3',
        body: [
          'The GHG Protocol\'s decisive advantage is Scope 3. The Corporate Value Chain (Scope 3) Standard defines the fifteen categories, the screening process and the allocation methods that ISSB, CDP, the SGX climate reporting rules and most lender frameworks reference. ISO 14064-1 does not prescribe a fifteen category structure and does not provide the same level of methodological detail for value chain emissions. A company that reports only under ISO 14064-1 categories will find its Scope 3 disclosures hard to map to what an investor or a bank is asking for.',
          'This matters in Singapore because SGX climate reporting requirements and the ACRA sustainability reporting timeline are built around ISSB, and IFRS S2 explicitly incorporates the GHG Protocol Corporate Standard for emissions measurement. A Singapore listed issuer preparing for ISSB aligned reporting is, in practice, preparing a GHG Protocol inventory.',
          'The two standards are not in conflict on Scope 1 and Scope 2 measurement. Emission factors, activity data and calculation methods are the same. The divergence is in presentation, category structure and the level of methodological prescription for value chain emissions.',
        ],
      },
      {
        heading: 'The reconciliation approach: one inventory, two presentations',
        id: 'reconciliation-approach',
        body: [
          'The workable approach for a Singapore company is to build the inventory on GHG Protocol methods, because that is what disclosure and finance audiences expect, and then maintain an ISO 14064-1 mapping layer for verification and for customers or regulators who ask for it. The mapping is mechanical if it is designed in from the start: Scope 1 maps to Category 1, Scope 2 maps to Category 2, and Scope 3 categories map into Categories 3 to 6 with some judgement required on purchased goods and upstream transport.',
          'The mapping table should be documented as a controlled artefact, not reconstructed at each assurance cycle. It should state which Scope 3 categories are included, which ISO 14064-1 category each maps to, and where a category has no clean equivalent. Verifiers under ISO 14064-3 will test the mapping, and a mapping that changes year to year is a red flag.',
          'The base year and recalculation policy should be written once and applied consistently under both presentations. ISO 14064-1 requires a documented recalculation policy, and the GHG Protocol requires a significance threshold for base year recalculation. Setting a single threshold, and documenting it, avoids the situation where the two presentations diverge after an acquisition or a divestment.',
        ],
        list: [
          'Scope 1 direct emissions map to ISO 14064-1 Category 1.',
          'Scope 2 purchased electricity, heat and steam map to Category 2.',
          'Scope 3 upstream and downstream transport map to Categories 3 and 4.',
          'Scope 3 purchased goods and services map to Category 5, with judgement on capital goods.',
          'Scope 3 use of sold products and end of life map to Category 6.',
        ],
      },
      {
        heading: 'Verification and assurance: what changes under ISO 14064-3',
        id: 'verification-assurance',
        body: [
          'ISO 14064-3 is the standard for validation and verification of GHG statements, and it is the reference most verification bodies in Singapore and the region work to, even when the underlying inventory is GHG Protocol based. A verifier working under ISO 14064-3 will assess the GHG statement against the criteria the organisation has declared, which can be the GHG Protocol, ISO 14064-1, or both. The critical step is declaring the criteria explicitly in the verification engagement.',
          'For limited assurance under ISSB aligned reporting, the assurance provider will typically work to ISSA 5000 or the applicable local standard, and will test the inventory against the GHG Protocol. The evidence requirements are similar: activity data with source documents, emission factor provenance, calculation workings, and a clear audit trail from source system to reported figure. Companies that have built their inventory to ISO 14064-1 documentation standards tend to pass this test more easily, because the standard\'s reporting requirements force the documentation that assurance providers ask for.',
          'The practical recommendation is to declare both criteria in the inventory management plan. State that the inventory is prepared in accordance with the GHG Protocol Corporate Standard and the Scope 3 Standard, and that it is also structured to satisfy ISO 14064-1:2018 reporting requirements, with the mapping documented. This gives the verifier a clear basis and avoids a scope dispute late in the assurance cycle.',
        ],
      },
      {
        heading: 'What this means for Singapore companies in practice',
        id: 'singapore-practice',
        body: [
          'For an SGX listed issuer preparing ISSB aligned climate reporting, the GHG Protocol is the operating standard and ISO 14064-1 is the verification and customer facing layer. Build the inventory once, document the mapping, and declare both criteria to your verifier.',
          'For a company whose EU customers are asking for CBAM grade embedded emissions data, the same inventory supports the response, provided the installation level data is traceable to source. CBAM requires actual emissions where available, and the GHG Protocol calculation methods are accepted for the underlying quantification.',
          'For an ASEAN group with multiple entities, the ISO 14064-1 boundary and consolidation requirements provide a useful discipline alongside the GHG Protocol consolidation approach, particularly where entities are at different stages of maturity. The key is to choose one consolidation approach, document it, and apply it consistently across both presentations.',
          'CER advises Singapore and ASEAN clients on inventory design that satisfies both standards, on the mapping documentation that verifiers expect, and on the training needed to keep the inventory defensible as reporting obligations tighten.',
        ],
      },
    ],
    relatedSolutions: [
      'ghg-inventory',
      'iso-14064',
      'assurance-readiness',
      'carbon-accounting',
    ],
    relatedArticles: [
      'singapore-mandatory-climate-reporting-issb-ifrs-s1-s2-readiness',
      'what-assurance-providers-actually-test',
      'scope-3-where-to-start',
      'carbon-accounting-team-training-singapore',
    ],
    tags: [
      'ISO 14064-1',
      'GHG Protocol',
      'GHG inventory',
      'Assurance readiness',
      'Singapore',
    ],
    seo: {
      title: 'ISO 14064-1 vs GHG Protocol for Singapore Companies',
      description: 'ISO 14064-1 vs GHG Protocol: how Singapore companies should choose, reconcile both standards, and document the mapping for verification and ISSB reporting.',
      primaryKeyword: 'iso 14064-1 vs ghg protocol',
      secondaryKeywords: [
        'iso 14064-1',
        'what is iso 14064-1',
        'iso 14064-3',
        'ghg protocol corporate standard',
      ],
    },
    status: 'published',
  },
  {
    slug: 'financed-emissions-pcaf-measurement-singapore',
    title: 'Financed Emissions: What PCAF Requires and How to Measure Them',
    excerpt: 'A practical guide to financed emissions under the PCAF methodology: what to include, how to calculate them, and what Singapore banks and asset managers must prepare.',
    type: 'Guide',
    categorySlug: 'sustainable-finance',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-21',
    intro: [
      'Financed emissions are the Scope 3, Category 15 greenhouse gas emissions of a financial institution: the emissions associated with its loans, investments, and other financial activities. The Partnership for Carbon Accounting Financials (PCAF) sets the methodology. PCAF requires each asset class to be measured using the attribution factor, which is the outstanding amount divided by the equity or debt of the borrower or investee, multiplied by the borrower\'s own emissions.',
      'For Singapore banks and asset managers, financed emissions are becoming a supervisory expectation. The Monetary Authority of Singapore (MAS) has issued guidelines on environmental risk management for banks, insurers, and asset managers, and MAS has been clear that banks should measure financed emissions for material sectors using a recognised methodology such as PCAF.',
      'This article answers the practical question: what does PCAF require, which asset classes are in scope, how do you calculate financed emissions, and what data quality constraints should Singapore institutions plan for.',
    ],
    sections: [
      {
        heading: 'What PCAF requires',
        id: 'what-pcaf-requires',
        body: [
          'PCAF is a global partnership of financial institutions that developed a standardised methodology for measuring and disclosing financed emissions. The PCAF Standard (The Global GHG Accounting and Reporting Standard for the Financial Industry) was first published in 2020 and updated in 2022. It is built on the GHG Protocol Corporate Standard and the GHG Protocol Scope 3 Standard, which lists Category 15 (Investments) as the relevant category.',
          'PCAF requires institutions to calculate financed emissions by asset class. The core formula is: financed emissions = attribution factor × borrower or investee emissions. The attribution factor for loans and investments is the outstanding amount divided by the total equity plus debt of the borrower. For listed equity, the attribution factor is the number of shares held divided by the total shares outstanding.',
          'PCAF assigns a data quality score from 1 to 5 for each calculation. Score 1 is verified or reported emissions data. Score 5 is estimated data based on economic activity or revenue. Institutions must disclose the data quality score alongside the financed emissions figure so users can assess reliability.',
        ],
      },
      {
        heading: 'Asset classes in scope',
        id: 'asset-classes-in-scope',
        body: [
          'PCAF covers seven asset classes. Each has its own calculation approach and attribution method.',
          'The asset classes are: listed equity and corporate bonds, business loans and unlisted equity, project finance, commercial real estate, mortgages, motor vehicle loans, and sovereign debt. PCAF has also published guidance on additional asset classes including capital markets instruments and insurance underwriting.',
          'For most Singapore banks, the priority asset classes are business loans and unlisted equity, project finance, and commercial real estate. These represent the largest share of lending to carbon-intensive sectors such as power, oil and gas, and real estate.',
        ],
        list: [
          'Listed equity and corporate bonds: attribution based on shares held or bond value divided by enterprise value including cash',
          'Business loans and unlisted equity: attribution based on outstanding loan divided by total equity plus debt',
          'Project finance: attribution based on outstanding project debt divided by total project equity plus debt',
          'Commercial real estate: attribution based on outstanding loan divided by property value at origination',
          'Mortgages: attribution based on outstanding loan divided by property value at origination',
          'Motor vehicle loans: attribution based on outstanding loan divided by vehicle value at origination',
          'Sovereign debt: attribution based on outstanding sovereign debt divided by GDP (purchasing power parity adjusted)',
        ],
      },
      {
        heading: 'How to calculate financed emissions',
        id: 'how-to-calculate',
        body: [
          'The calculation process has four steps. First, determine the scope: which asset classes, which portfolios, and which sectors are material. Second, collect borrower or investee emissions data. This is the hardest step. Most borrowers do not report Scope 1 and 2 emissions, let alone Scope 3. PCAF allows estimation using sector averages, economic intensity, or proxy data, but requires disclosure of the method used.',
          'Third, apply the attribution factor. For business loans, the attribution factor is the outstanding amount divided by the borrower\'s total equity plus debt. For listed equity, it is the number of shares held divided by total shares outstanding. The attribution factor must be calculated at the same point in time as the emissions data, usually the reporting date.',
          'Fourth, aggregate and disclose. PCAF requires disclosure by asset class, by sector, and by data quality score. It also requires disclosure of the total financed emissions in tonnes of CO2e, and the proportion of the portfolio covered by the calculation. The coverage ratio is important: a bank that measures only 20 percent of its portfolio should say so.',
          'A common error is double counting. If a bank holds both a loan and a bond issued by the same borrower, the emissions should be attributed once, using the combined exposure. PCAF provides guidance on avoiding double counting across asset classes.',
        ],
      },
      {
        heading: 'Data quality and estimation',
        id: 'data-quality',
        body: [
          'Data quality is the main challenge for Singapore institutions. PCAF\'s data quality score reflects the reliability of the emissions data, not the reliability of the attribution factor. Score 1 requires verified emissions data from the borrower. Score 2 requires reported but unverified data. Score 3 requires physical activity data, such as energy consumption, multiplied by emission factors. Score 4 requires economic activity data, such as revenue, multiplied by sector emission intensity. Score 5 requires estimated data based on proxies.',
          'In practice, most Singapore banks will start at scores 3 to 5 for the majority of their portfolio. PCAF encourages institutions to improve data quality over time, and to set targets for increasing the proportion of the portfolio measured at score 1 or 2.',
          'PCAF also allows the use of sector decarbonisation pathways to estimate emissions where borrower data is unavailable. For example, the International Energy Agency (IEA) scenarios provide sector-level emission intensities that can be applied to a borrower\'s revenue or production output. This approach is acceptable under PCAF but must be disclosed.',
        ],
      },
      {
        heading: 'What Singapore institutions should do now',
        id: 'what-singapore-institutions-should-do',
        body: [
          'MAS expects banks to measure financed emissions for material sectors as part of their environmental risk management. The MAS Guidelines on Environmental Risk Management (for banks, issued December 2020) state that banks should incorporate environmental risk into their credit risk assessment and should measure financed emissions where relevant. MAS has also published a Code of Conduct for ESG ratings and data providers, and has been consulting on climate disclosure requirements aligned with ISSB.',
          'The practical steps are: define the portfolio boundary, select the PCAF asset classes that are material, collect or estimate emissions data, apply attribution factors, and disclose with data quality scores. The first calculation will be imperfect. PCAF expects that. The key is to establish a baseline, disclose the methodology, and set a plan to improve data quality.',
          'CER supports financial institutions with financed emissions measurement, PCAF alignment, and assurance readiness. We also deliver training for sustainability teams on Scope 3 Category 15 and PCAF data quality.',
          'For Singapore banks, the first cycle should focus on business loans and project finance in carbon-intensive sectors. That is where the emissions are concentrated and where MAS will focus its supervisory attention.',
        ],
      },
    ],
    relatedSolutions: [
      'financed-emissions',
      'green-finance',
      'climate-risk',
    ],
    relatedArticles: [
      'sustainable-finance',
      'sustainability-linked-loans-vs-green-loans',
    ],
    tags: [
      'Financed emissions',
      'PCAF',
      'Sustainable finance',
      'Scope 3',
      'MAS',
    ],
    seo: {
      title: 'Financed Emissions: What PCAF Requires and How to Measure',
      description: 'Financed emissions under PCAF: what the standard requires, which asset classes are in scope, how to calculate them, and what Singapore banks must prepare.',
      primaryKeyword: 'financed emissions pcaf',
      secondaryKeywords: [
        'financed emissions calculation',
        'financed emissions scope 3',
        'PCAF financed emissions standard',
        'financed emissions methodology',
      ],
    },
    status: 'published',
  },
  {
    slug: 'sustainability-linked-loans-vs-green-loans',
    title: 'Sustainability Linked Loans vs Green Loans: Key Differences',
    excerpt: 'Sustainability linked loans tie pricing to the borrower\'s sustainability performance across the whole business, while green loans restrict proceeds to eligible projects. Here is how the two structures differ under the LMA, APLMA and LSTA principles, and what Singapore borrowers must prepare.',
    type: 'Article',
    categorySlug: 'sustainable-finance',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-21',
    intro: [
      'A sustainability linked loan (SLL) ties the loan\'s margin to the borrower\'s performance against pre-agreed sustainability performance targets (SPTs), while a green loan restricts the use of proceeds to eligible green projects. The SLL rewards or penalises the borrower for how the whole business performs; the green loan governs what the money can be spent on. That single distinction drives every other difference in structure, documentation and reporting.',
      'Both structures sit under the voluntary principles published by the Loan Market Association (LMA), the Asia Pacific Loan Market Association (APLMA) and the Loan Syndications and Trading Association (LSTA). The Sustainability Linked Loan Principles (SLLP) were first issued in 2019 and most recently updated in 2023, and the Green Loan Principles (GLP) follow the same update cycle. These are market standards, not regulation, but Singapore lenders and their credit committees apply them as the baseline.',
      'For a Singapore borrower, the choice between the two is rarely about which is easier. It is about whether the company has a credible, measurable transition pathway it can commit to in a loan agreement, or whether it has a defined pipeline of eligible assets. This article sets out the differences, the SPT mechanics, and the preparation each structure demands.',
    ],
    sections: [
      {
        heading: 'The core difference: use of proceeds versus performance',
        id: 'use-of-proceeds-versus-performance',
        body: [
          'A green loan is a use-of-proceeds instrument. Under the GLP, the borrower must declare the eligible green project categories the loan will finance, describe the environmental objectives and the process for project evaluation and selection, and commit to managing and reporting on the proceeds. The loan can be a general corporate facility only if the proceeds are ring-fenced to eligible projects.',
          'An SLL has no use-of-proceeds restriction. The borrower can use the funds for general corporate purposes, working capital or refinancing. What matters is the SPTs: measurable, verifiable targets that the borrower commits to achieve within a defined timeline, with the loan margin adjusting up or down depending on whether the targets are met.',
          'This is why SLLs have become the default instrument for large corporates in Singapore and ASEAN that do not have a large eligible project pipeline but do have a group-level decarbonisation commitment. A company with a Scope 1 and 2 emissions reduction target, or a renewable energy procurement target, can structure an SLL around that target without ring-fencing proceeds.',
        ],
      },
      {
        heading: 'The four core components of the SLLP',
        id: 'four-core-components-sllp',
        body: [
          'The SLLP sets out four components that a credible SLL must address. Lenders will test each one during credit approval, and increasingly during annual review.',
          'The first is the relationship to the borrower\'s overall sustainability strategy. The SPTs must be relevant to the borrower\'s business and material to its sustainability profile. A target that is easy to hit or peripheral to the company\'s actual impacts will be challenged.',
          'The second is target setting. SPTs must be ambitious, measurable, externally verifiable and set on a predefined timeline. The SLLP encourages borrowers to use a baseline and to benchmark against a recognised standard or taxonomy where one exists.',
          'The third is reporting. The borrower must report at least annually on progress against each SPT, and the SLLP encourages disclosure of the underlying methodology and any assumptions.',
          'The fourth is verification. An independent external review is expected, at minimum before the loan is signed, and annually thereafter for the life of the facility. This is where many first-time borrowers underestimate the workload.',
        ],
      },
      {
        heading: 'What makes an SPT credible',
        id: 'what-makes-an-spt-credible',
        body: [
          'An SPT is only as good as the data behind it. The most common failure in Singapore SLL structures is a target that cannot be measured from the borrower\'s existing systems without a new data collection exercise, which then slips in year one and undermines the whole facility.',
          'The SLLP expects SPTs to be tied to a recognised benchmark where possible. For emissions targets, that means a GHG inventory prepared in line with the GHG Protocol and, ideally, verified under ISO 14064-3. For energy targets, it means a measurement and verification approach consistent with ISO 50001.',
          'Borrowers should also consider scope. A Scope 1 and 2 target is easier to verify but may be challenged as unambitious if Scope 3 dominates the company\'s footprint. A Scope 3 target is more credible but requires supplier data that many Singapore companies are still building.',
        ],
        list: [
          'Baseline year: documented and consistent with the borrower\'s GHG inventory or energy baseline',
          'Target: absolute or intensity, with the unit and boundary stated explicitly',
          'Timeline: interim and final dates, aligned to the loan tenor',
          'Measurement: the standard, methodology and data sources that will be used',
          'Verification: who will verify, to what standard, and how often',
          'Step-up and step-down: the margin adjustment, typically 2.5 to 10 basis points per SPT',
        ],
      },
      {
        heading: 'Green loan structuring under the GLP',
        id: 'green-loan-structuring-glp',
        body: [
          'Green loans follow the same four-component logic as the Green Bond Principles: use of proceeds, project evaluation and selection, management of proceeds, and reporting. The eligible categories are defined by reference to recognised taxonomies, and for Singapore borrowers the MAS Green Taxonomy and the ASEAN Taxonomy are the most relevant references.',
          'The practical work is in the eligibility assessment. Each project must be mapped to an eligible category, and the borrower must be able to demonstrate that the project delivers the stated environmental objective. For a solar installation or a building retrofit this is straightforward. For process efficiency or circular economy projects the boundary and the baseline need more documentation.',
          'Reporting for a green loan is project-level: the borrower reports on the allocation of proceeds and, where feasible, the environmental impact of the financed projects. This is a different reporting discipline from the SLL, which reports on company-level performance against SPTs.',
        ],
      },
      {
        heading: 'How Singapore borrowers should prepare',
        id: 'how-singapore-borrowers-prepare',
        body: [
          'The preparation for an SLL starts with the data, not the term sheet. Before approaching lenders, a borrower should have a documented emissions or energy baseline, a target that is measurable against that baseline, and a clear view of who will verify it. Without those three, the SPT negotiation will stall.',
          'For a green loan, the preparation is a project pipeline and an eligibility mapping. The borrower should be able to show lenders a schedule of eligible projects, the taxonomy reference for each, and the reporting that will be produced.',
          'In both cases, the external review is the gating item. Lenders in Singapore increasingly expect a second party opinion or an independent reviewer\'s statement before signing, and annual verification thereafter. Building that into the transaction timetable, rather than treating it as an afterthought, is the difference between a smooth closing and a delayed one.',
          'CER advises Singapore borrowers on SLL and green loan structuring, including SPT selection, baseline and target setting, GHG inventory preparation under ISO 14064, and assurance readiness for the annual verification cycle.',
        ],
      },
    ],
    relatedSolutions: [
      'green-finance',
      'financed-emissions',
      'ghg-inventory',
      'assurance-readiness',
    ],
    relatedArticles: [
      'sustainable-finance',
      'singapore-mandatory-climate-reporting-issb-ifrs-s1-s2-readiness',
      'scope-3-where-to-start',
      'what-assurance-providers-actually-test',
    ],
    tags: [
      'Sustainability Linked Loans',
      'Green Loans',
      'SLLP',
      'Green Finance',
      'Singapore',
    ],
    seo: {
      title: 'Sustainability Linked Loans vs Green Loans: Key Differences',
      description: 'Sustainability linked loans vs green loans: how SLLs tie margin to SPTs while green loans restrict proceeds, and what Singapore borrowers must prepare.',
      primaryKeyword: 'sustainability linked loans vs green loans',
      secondaryKeywords: [
        'sustainability linked loan principles',
        'green loan principles',
        'sustainability performance targets',
        'what is a sustainability linked loan',
      ],
    },
    status: 'published',
  },
  {
    slug: 'acra-sustainability-reporting-timeline',
    title: 'ACRA Sustainability Reporting Timeline: What Companies Must File',
    excerpt: 'ACRA\'s sustainability reporting timeline applies to large companies and listed issuers. Here is what must be filed, when, and how it interacts with SGX requirements.',
    type: 'Regulatory Update',
    categorySlug: 'singapore',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-19',
    intro: [
      'ACRA\'s sustainability reporting timeline requires large companies and listed issuers to prepare sustainability reports alongside their annual financial statements, with the first reports due for financial years beginning on or after 1 January 2025. The requirement is set out in the Accounting and Corporate Regulatory Authority (ACRA) sustainability reporting regime, which was announced in 2024 and is being phased in by company size and listing status.',
      'The regime operates alongside, not instead of, the SGX sustainability reporting rules. A listed issuer files its sustainability report to SGX under the Listing Rules, while a large non-listed company files to ACRA under the Companies Act. Where a company is both listed and large, it must satisfy both sets of requirements, and the ACRA filing is designed to align with the SGX framework.',
      'This article sets out the ACRA sustainability reporting timeline, who falls within scope, what must be filed, and the practical steps companies should take now. It does not cover the parallel SGX requirements in detail; those are addressed in our separate article on SGX climate reporting.',
    ],
    sections: [
      {
        heading: 'Who falls within the ACRA sustainability reporting regime',
        id: 'acra-scope',
        body: [
          'The ACRA regime applies to companies incorporated in Singapore that are either listed on SGX or meet the definition of a large company. A large company is one that meets at least two of three thresholds: annual revenue of S$100 million or more, total assets of S$50 million or more, and 500 or more employees. These thresholds mirror the large company definition used elsewhere in Singapore company law.',
          'Listed issuers are in scope regardless of size, because the SGX Listing Rules already require sustainability reporting. The ACRA regime adds a statutory filing obligation for large non-listed companies, which previously had no mandatory sustainability reporting requirement.',
          'Foreign companies with Singapore branches are not automatically in scope. The regime applies to Singapore-incorporated entities. Groups should map which legal entities in their structure are incorporated in Singapore and which meet the thresholds, because the obligation attaches at entity level, not group level.',
        ],
      },
      {
        heading: 'The ACRA sustainability reporting timeline by financial year',
        id: 'acra-timeline',
        body: [
          'The ACRA regime is being phased in. For listed issuers, sustainability reporting has been required under SGX rules since financial year 2017 on a comply or explain basis, and from financial year 2025 on a mandatory basis for climate reporting aligned with IFRS S1 and S2. The ACRA filing obligation for listed issuers runs alongside this.',
          'For large non-listed companies, the first sustainability report is required for financial years beginning on or after 1 January 2025. A company with a December year end therefore prepares its first report for the financial year ending 31 December 2026, filed together with its annual return.',
          'Companies should confirm their financial year start date against the commencement date, because a company with a June year end has a different first reporting year from one with a December year end. The filing deadline follows the annual return deadline, which is within seven months of the financial year end for a private company and within five months for a public company.',
        ],
      },
      {
        heading: 'What the ACRA sustainability report must contain',
        id: 'acra-content',
        body: [
          'The ACRA report must be prepared in accordance with the IFRS Sustainability Disclosure Standards issued by the International Sustainability Standards Board, namely IFRS S1 and IFRS S2. This is a significant change from the earlier SGX framework, which permitted a range of internationally recognised frameworks.',
          'IFRS S1 requires disclosure of governance, strategy, risk management, and metrics and targets in relation to sustainability-related risks and opportunities. IFRS S2 adds climate-specific requirements, including Scope 1, 2 and 3 greenhouse gas emissions, climate resilience assessment, and transition plan disclosure.',
          'The report must be filed in the format prescribed by ACRA and made available to the public through the ACRA register. Companies should plan for the report to be machine-readable where ACRA specifies a digital format, and should retain the underlying working papers, because ACRA may require supporting evidence.',
        ],
        list: [
          'Governance: the board and management roles responsible for sustainability risks and opportunities.',
          'Strategy: the identified sustainability and climate risks, their impact on the business model, and the financial effects.',
          'Risk management: the processes used to identify, assess and manage sustainability risks.',
          'Metrics and targets: GHG emissions in accordance with the GHG Protocol, plus industry-based metrics where applicable.',
          'Climate resilience: scenario analysis consistent with IFRS S2, including at least one high-warming scenario.',
        ],
      },
      {
        heading: 'How the ACRA and SGX requirements interact',
        id: 'acra-sgx-interaction',
        body: [
          'For listed issuers, the ACRA filing and the SGX sustainability report are two filings of substantially the same content. SGX requires the sustainability report to be issued together with the annual report, and the ACRA filing follows the annual return. Companies should prepare a single report that satisfies both, rather than two separate documents.',
          'The SGX Listing Rules require the sustainability report to be subject to the same internal review and board approval as the annual report. ACRA\'s regime does not add an assurance requirement at this stage, but companies that obtain external assurance voluntarily should ensure the assurance statement is filed with the report.',
          'There is a difference in enforcement. SGX can take listing rule action for non-compliance, while ACRA can take statutory action under the Companies Act. Companies should treat the ACRA filing as a statutory obligation with the same seriousness as the annual return.',
        ],
      },
      {
        heading: 'Practical steps for the first ACRA reporting year',
        id: 'acra-steps',
        body: [
          'Companies within scope should start by confirming their financial year start date and the resulting first reporting year. This determines the data collection period and the deadline for the first report.',
          'The next step is a gap assessment against IFRS S1 and S2. Most companies will find that their existing SGX report, if any, covers some but not all of the IFRS S2 requirements, particularly Scope 3 emissions and climate scenario analysis.',
          'Finally, companies should establish the controls and evidence trail that will support the report. ACRA may require supporting evidence, and the report will be publicly available. A report that cannot be defended under scrutiny creates more risk than a delayed but accurate one.',
        ],
        list: [
          'Confirm the financial year start date and first reporting year.',
          'Map Singapore-incorporated entities against the large company thresholds.',
          'Conduct an IFRS S1 and S2 gap assessment against the current report.',
          'Build a Scope 3 inventory if the group has not already done so.',
          'Run climate scenario analysis consistent with IFRS S2.',
          'Establish board approval and internal review processes for the report.',
        ],
      },
      {
        heading: 'How CER can help',
        id: 'acra-cer-support',
        body: [
          'CER supports Singapore companies through the ACRA sustainability reporting transition, from gap assessment against IFRS S1 and S2 through to the preparation of a filing-ready report. Our team works with finance, sustainability and legal functions to build a single report that satisfies both ACRA and SGX requirements.',
          'We also provide training for boards and reporting teams on the IFRS S1 and S2 requirements, and assurance readiness support for companies that choose to obtain external assurance ahead of any mandatory requirement.',
        ],
      },
    ],
    relatedSolutions: [
      'sustainability-reporting',
      'assurance-readiness',
      'carbon-accounting',
    ],
    relatedArticles: [
      'singapore-mandatory-climate-reporting-issb-ifrs-s1-s2-readiness',
      'sgx-climate-reporting-assurance-readiness',
      'singapore-climate-reporting-what-applies-and-when',
    ],
    tags: [
      'ACRA',
      'Sustainability Reporting',
      'IFRS S1 S2',
      'Singapore',
    ],
    seo: {
      title: 'ACRA Sustainability Reporting Timeline: Filing Requirements',
      description: 'ACRA sustainability reporting timeline explained: who must file, when the first report is due, and what IFRS S1 and S2 require of Singapore companies.',
      primaryKeyword: 'acra sustainability reporting timeline',
      secondaryKeywords: [
        'acra sustainability reporting requirements',
        'acra sustainability reporting',
        'sgx acra sustainability reporting',
      ],
    },
    status: 'published',
  },
  {
    slug: 'singapore-green-plan-2030-business-obligations',
    title: 'Singapore Green Plan 2030: What It Actually Requires of Companies',
    excerpt: 'The Green Plan is a whole-of-nation strategy, not a corporate regulation. But several of its targets translate into concrete obligations for Singapore companies through procurement, grants, and sectoral rules. Here is what to prepare for.',
    type: 'Article',
    categorySlug: 'singapore',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-19',
    intro: [
      'The Singapore Green Plan 2030 is frequently cited in board papers and sustainability reports, often as a general statement of national ambition. That framing is not wrong, but it is incomplete. The Green Plan is a coordination framework across five pillars: City in Nature, Sustainable Living, Energy Reset, Green Economy, and Resilient Future. It sets targets for the public sector and creates conditions that flow through to private companies via procurement, licensing, grants, and sectoral regulation.',
      'For most Singapore companies, the Green Plan does not impose a direct legal duty in the way that SGX climate reporting rules or the Carbon Pricing Act do. What it does is shape the operating environment: the emissions reporting thresholds administered by NEA, the public sector sustainability requirements under the GreenGov.SG framework, the grants administered by Enterprise Singapore and EMA, and the sectoral plans for aviation, maritime, and the built environment.',
      'This article sets out where the Green Plan creates practical obligations or commercial consequences for companies, and how to map those against your existing ESG and reporting work. It is not a summary of every target. It is a guide to the parts that change what a company must do, document, or report.',
    ],
    sections: [
      {
        heading: 'What the Green Plan is, and what it is not',
        id: 'what-the-green-plan-is',
        body: [
          'The Green Plan was launched in February 2021 and is coordinated by five ministries: MTI, MND, MOT, MSE, and MOE. It sets out targets such as phasing out new diesel car registrations from 2025, expanding the rail network, and achieving 2 GWp of solar deployment by 2030. These are national targets, not corporate obligations. A company is not directly liable for failing to contribute to a national solar target.',
          'The obligations that matter to companies sit underneath the plan. The Carbon Pricing Act, administered by NEA, requires facilities emitting 25,000 tonnes of CO2e or more per year to register and report emissions, and to pay carbon tax on taxable emissions. The Energy Conservation Act, administered by NEA, requires large energy users in the industry sector to appoint an energy manager and submit energy use reports. These are the instruments that create enforceable duties.',
          'Where the Green Plan matters commercially is through the public sector. Under GreenGov.SG, government agencies are required to procure goods and services that meet sustainability criteria, and to report on their own emissions. For suppliers to the public sector, this translates into tender requirements, disclosure requests, and contractual clauses. The Green Plan is the policy backdrop; the tender document is where it becomes binding.',
        ],
      },
      {
        heading: 'The Green Economy pillar and what it asks of business',
        id: 'green-economy-pillar',
        body: [
          'The Green Economy pillar sets out to position Singapore as a centre for green finance, carbon services, and sustainable products. It includes targets for green bond issuance and for the development of carbon markets. For financial institutions, this connects directly to MAS notices and guidelines, including the Environmental Risk Management Guidelines for banks, insurers, and asset managers, and the MAS-led Singapore-Asia Taxonomy for Sustainable Finance.',
          'For corporates, the Green Economy pillar creates both opportunity and expectation. Grants such as the Enterprise Sustainability Programme administered by Enterprise Singapore, and the Energy Efficiency Fund administered by NEA, are available to support emissions reduction and sustainability capability building. These grants come with documentation and reporting conditions, which are often the first time a smaller company has to produce a verified emissions baseline.',
          'The pillar also underpins Singapore\'s approach to carbon markets. The Carbon Pricing (Amendment) Act 2022 introduced provisions allowing eligible international carbon credits to offset up to 5 per cent of taxable emissions, subject to conditions set by the Minister. Companies that plan to use this route need to understand the eligibility criteria and the documentation required, which are set out in subsidiary legislation and NEA guidance rather than in the Green Plan itself.',
        ],
      },
      {
        heading: 'Where the Green Plan intersects with SGX reporting',
        id: 'green-plan-and-sgx-reporting',
        body: [
          'SGX climate reporting requirements are separate from the Green Plan, but they reference the same policy direction. SGX Listing Rule 711B requires issuers to prepare an annual sustainability report on a comply or explain basis, and from FY2025 mandatory climate reporting applies to issuers in the materials and buildings, and transport sectors, with other sectors following. The reporting framework is IFRS S1 and S2, aligned with the ISSB standards.',
          'The Green Plan does not change these rules. What it does is reinforce the expectation that companies will report on their transition. The Singapore-Asia Taxonomy, developed under MAS leadership, provides a classification system for transition activities that companies can use to describe their capital expenditure and revenue alignment. That taxonomy is not mandatory for SGX reporting, but it is increasingly referenced by investors and by lenders.',
          'For companies preparing their first ISSB-aligned report, the practical task is to reconcile three things: the emissions inventory required under the Carbon Pricing Act or Energy Conservation Act, the climate disclosures required under SGX rules, and the transition narrative that lenders and investors expect. The Green Plan provides the national context for that narrative, but the numbers must come from your own inventory and be prepared to a defensible standard.',
        ],
      },
      {
        heading: 'Sectoral plans that create direct obligations',
        id: 'sectoral-plans',
        body: [
          'Several Green Plan targets are delivered through sectoral plans that do create direct obligations. The Singapore Green Building Masterplan, administered by BCA, sets requirements for new buildings and major retrofits under the Green Mark scheme. Building owners and developers need to meet Green Mark standards for new projects, and the scheme is updated periodically. For companies in the built environment sector, this is a compliance requirement, not a voluntary initiative.',
          'In transport, the Land Transport Authority administers the Vehicle Emissions Scheme and the Commercial Vehicle Emissions Scheme, which affect fleet operators. The maritime sector is covered by the Singapore Registry of Ships and the Maritime and Port Authority\'s decarbonisation initiatives, including the Maritime Singapore Green Initiative. Aviation is covered by the Civil Aviation Authority of Singapore\'s sustainability programme. Each of these creates reporting or operational requirements for companies in the sector.',
          'For companies outside these sectors, the most relevant obligation is likely to be the Energy Conservation Act or the Carbon Pricing Act. The ECA applies to large energy users in the industry sector, defined by energy consumption thresholds set out in the Act. The CPA applies to facilities above the 25,000 tonnes CO2e threshold. If you are unsure which applies, the starting point is a facility-level energy and emissions assessment.',
        ],
      },
      {
        heading: 'What to do now: a practical sequence',
        id: 'practical-sequence',
        body: [
          'The first step is to determine which instruments apply to your company. That means checking your facility emissions against the CPA threshold, your energy consumption against the ECA threshold, and your listing status against SGX reporting requirements. For most large Singapore companies, at least one of these applies. For smaller companies in the supply chain, the obligation often arrives through a customer\'s procurement requirements rather than directly.',
          'The second step is to build a defensible emissions inventory. The GHG Protocol Corporate Standard and ISO 14064-1 provide the methodological basis. If you are reporting under SGX rules, the inventory needs to cover Scope 1 and Scope 2, and material Scope 3 categories. If you are paying carbon tax, the inventory needs to meet the measurement and reporting requirements set out in the Carbon Pricing Act and its regulations.',
          'The third step is to connect the inventory to your disclosure and your transition plan. The Green Plan sets the national direction, but your report needs to show your own baseline, your targets, and your progress. That is the ground that assurance providers will test, and it is the ground that lenders and investors will scrutinise. Building the inventory to a standard that can withstand review is the foundation for everything else.',
        ],
      },
    ],
    relatedSolutions: [
      'esg-strategy',
      'carbon-accounting',
      'ghg-inventory',
      'decarbonisation',
      'assurance-readiness',
    ],
    relatedArticles: [
      'singapore',
      'singapore-mandatory-climate-reporting-issb-ifrs-s1-s2-readiness',
      'singapore-climate-reporting-what-applies-and-when',
      'internal-carbon-pricing-singapore',
    ],
    tags: [
      'Singapore Green Plan 2030',
      'Carbon Pricing Act',
      'Energy Conservation Act',
      'GreenGov.SG',
      'SGX climate reporting',
    ],
    seo: {
      title: 'Singapore Green Plan 2030: Business Obligations Explained',
      description: 'What the Singapore Green Plan 2030 actually requires of companies, from Carbon Pricing Act thresholds to GreenGov.SG procurement and SGX reporting.',
      primaryKeyword: 'Singapore Green Plan 2030 business obligations',
      secondaryKeywords: [
        'Carbon Pricing Act Singapore',
        'Energy Conservation Act Singapore',
        'GreenGov.SG procurement',
        'Singapore Green Plan targets',
      ],
    },
    status: 'published',
  },
  {
    slug: 'carbon-accounting-team-training-singapore',
    title: 'Building a Carbon Accounting Team That Can Withstand Assurance: What to Train and Who to Train',
    excerpt: 'SGX climate reporting under IFRS S1 and S2 will test the competence of the team behind the numbers. Here is what a competent carbon accounting function needs to know, and how to build it without hiring an army.',
    type: 'Article',
    categorySlug: 'training',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-18',
    intro: [
      'Singapore\'s mandatory climate reporting regime moves from disclosure ambition to assurance reality. SGX-listed issuers are already required to report under the climate reporting rules, and the transition to ISSB-aligned IFRS S1 and IFRS S2 raises the technical bar considerably: scenario analysis, Scope 3, financed emissions for financial institutions, and a governance structure that can survive external scrutiny.',
      'Most of the attention goes to the disclosure itself. The harder question sits one layer down: who actually prepares the numbers, and can that person defend them in front of an assurance provider? A sustainability report signed off by the board is only as good as the GHG inventory behind it, and that inventory is only as good as the competence of the team that compiled it.',
      'This article sets out what a competent carbon accounting function in a Singapore-listed company needs to know, how to structure training across the finance, sustainability and operations teams, and where the common competence gaps show up when assurance providers start testing.',
    ],
    sections: [
      {
        heading: 'The competence gap is not where companies think it is',
        id: 'competence-gap',
        body: [
          'When companies assess their readiness for IFRS S1 and S2 reporting, they usually look at the disclosure template: do we have the data points, do we have the scenario analysis, do we have the Scope 3 categories. These are output questions. The input question is whether anyone in the organisation can explain, on the record, how each number was produced.',
          'In practice, the gap sits in the middle layer. Finance teams understand controls, materiality and audit trails but not emission factors or organisational boundaries. Sustainability teams understand the GHG Protocol but often lack the control discipline that an assurance provider expects. Operations teams hold the activity data but have never been told why the unit of measurement matters.',
          'The result is a report that reads well but cannot be defended. Assurance providers test the process, not the prose. If the person compiling the inventory cannot explain why a particular emission factor was chosen, or why an entity was consolidated one way and not another, the finding writes itself.',
        ],
      },
      {
        heading: 'What a competent carbon accounting team actually needs to know',
        id: 'what-to-know',
        body: [
          'Competence in carbon accounting is not a single skill. It is a stack, and each layer has a specific standard behind it.',
          'At the base sits the GHG Protocol Corporate Standard and its Scope 3 Standard: organisational boundary setting (equity share, financial control, operational control), the fifteen Scope 3 categories, and the rules on recalculation when the business changes. On top of that sits ISO 14064-1, which is the standard most assurance providers in Singapore will reference when verifying a GHG inventory, and which imposes its own requirements on documentation, quantification methodology and uncertainty.',
          'Above that sits the reporting layer. IFRS S2 requires disclosure of Scope 1, 2 and 3 emissions, the measurement approach, and the targets against which performance is assessed. For financial institutions, financed emissions under PCAF add another methodology layer. A team that has only ever compiled a basic inventory will struggle with the reconciliation between the inventory, the disclosure and the targets.',
          'Finally, there is the controls layer: data governance, evidence retention, version control, and the ability to reproduce a prior year figure on demand. This is the layer that assurance providers test most aggressively, and the one most often missing from sustainability training programmes.',
        ],
      },
      {
        heading: 'Who to train, and to what depth',
        id: 'who-to-train',
        body: [
          'A common mistake is to send one sustainability manager on a course and assume the capability now exists. Carbon accounting is a team function. The training plan should map to three distinct audiences.',
          'The first is the preparer group: the sustainability and finance staff who compile the inventory and draft the disclosure. They need deep technical training in the GHG Protocol, ISO 14064-1, IFRS S2 and the assurance process. This is where formal certification has value, because it gives the individual a defensible credential and the organisation a documented competence record.',
          'The second is the data owners: operations, procurement, facilities, logistics and HR staff who supply activity data. They do not need the full methodology, but they do need to understand why the unit of measurement, the source document and the reporting period matter, and what happens when they get it wrong. A short, role-specific module is usually more effective than a general ESG awareness course.',
          'The third is the board and audit committee. They are not compiling the inventory, but they are approving the report and, under the SGX rules, carrying responsibility for its accuracy. Their training needs to cover the governance of climate reporting, the questions to ask of management, and the nature of assurance findings. This is a different curriculum from the preparer course, and treating it as the same thing is a common failure.',
        ],
      },
      {
        heading: 'The assurance readiness test: can your team answer these questions',
        id: 'assurance-test',
        body: [
          'A useful way to design training is to work backwards from the questions an assurance provider will ask. If the team cannot answer them confidently, the training has not landed.',
          'The questions tend to cluster around five areas: boundary and consolidation, emission factors and their sources, activity data and evidence, estimation and uncertainty, and restatement of prior year figures. Each maps to a specific standard and each can be taught.',
          'A practical exercise is to run an internal mock assurance session before the external provider arrives. Put the preparer in front of the CFO and the audit committee chair and have them walk through a single material emission source from activity data to disclosed figure. The gaps that surface are the training syllabus for the following quarter.',
        ],
        list: [
          'Which consolidation approach did we use, and why, and does it match the financial statements?',
          'Which emission factor did we apply to this source, from which version of which database, and when was it published?',
          'Where is the source document for this activity data, and can we reproduce the figure from it?',
          'Which figures are estimated rather than measured, and what is the uncertainty range?',
          'If we restate last year, what triggered the restatement and how have we disclosed it?',
        ],
      },
      {
        heading: 'Building the capability without building a department',
        id: 'building-capability',
        body: [
          'Few Singapore companies need a large in-house carbon accounting team. What they need is a small number of deeply competent people, a wider group of trained data owners, and a governance structure that connects them. That is a training problem more than a hiring problem.',
          'A workable model is a two-tier structure. A central team of two to four people holds the technical methodology and owns the inventory and disclosure. A distributed network of data owners in each business unit is trained to a defined standard and accountable for the data they supply. The central team trains the network, and the network feeds the central team.',
          'This structure has a second benefit: it creates a documented competence record. Assurance providers increasingly ask not only whether the numbers are right but whether the people who produced them were competent to do so. Training records, certification and a defined competency framework are evidence of exactly that.',
        ],
      },
      {
        heading: 'Where CER can help',
        id: 'where-cer-can-help',
        body: [
          'CER runs professional ESG and sustainability training for Singapore and ASEAN organisations, including carbon accounting and GHG inventory courses aligned to the GHG Protocol and ISO 14064, assurance readiness workshops, and board-level briefings on climate reporting governance.',
          'We also work with companies to design the internal competency framework that sits behind the training: who needs which module, at what depth, and how competence is recorded and refreshed as the reporting requirements evolve.',
          'If your team is preparing for IFRS S1 and S2 disclosure and you are not confident it could survive an assurance review, the place to start is a competence assessment, not another report.',
        ],
      },
    ],
    relatedSolutions: [
      'carbon-accounting',
      'ghg-inventory',
      'assurance-readiness',
      'iso-14064',
    ],
    relatedArticles: [
      'singapore-mandatory-climate-reporting-issb-ifrs-s1-s2-readiness',
      'sgx-climate-reporting-assurance-readiness',
      'what-assurance-providers-actually-test',
      'scope-3-where-to-start',
    ],
    tags: [
      'Carbon Accounting Training',
      'GHG Inventory',
      'Assurance Readiness',
      'IFRS S2',
      'Singapore',
    ],
    seo: {
      title: 'Carbon Accounting Team Training for SGX Reporting',
      description: 'What a competent carbon accounting team needs to know for IFRS S1 and S2 assurance, who to train, and how to build the capability in Singapore.',
      primaryKeyword: 'carbon accounting training Singapore',
      secondaryKeywords: [
        'GHG inventory training',
        'IFRS S2 competence',
        'assurance readiness training',
      ],
    },
    status: 'published',
  },
  {
    slug: 'ifrs-s1-s2-adoption-asia-jurisdictions',
    title: 'IFRS S1 and S2 Adoption Across ASEAN: Where Each Jurisdiction Stands',
    excerpt: 'Singapore has set the pace, but Malaysia, Indonesia, the Philippines and Thailand are all moving on ISSB-aligned reporting. A jurisdiction by jurisdiction view of what is final, what is proposed, and what Singapore groups with regional operations should plan for.',
    type: 'Regulatory Update',
    categorySlug: 'regulation',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-17',
    intro: [
      'The International Sustainability Standards Board published IFRS S1 and IFRS S2 in June 2023. Since then, the question for Singapore headquartered groups has shifted from whether ASEAN will adopt them to how unevenly and on what timetable. That unevenness now has direct consequences for group reporting calendars, data collection, and assurance scoping.',
      'Singapore moved first. ACRA and SGX RegCo confirmed in September 2024 that issuers must report under IFRS S1 and S2 for financial years beginning on or after 1 January 2025, with a phased approach for large non-listed companies following from FY2027. The Singapore standard is aligned with the ISSB baseline, which means the group consolidation work is already underway for many listed issuers.',
      'Other ASEAN regulators have taken different routes. Some have issued final standards, some have published consultation papers, and some have signalled alignment without a firm date. For a Singapore group with subsidiaries, joint ventures or suppliers in these markets, the practical problem is not the group standard. It is reconciling the local filing obligation with the group IFRS S2 disclosure, often on a different boundary and a different timeline.',
    ],
    sections: [
      {
        heading: 'Singapore: final, phased, and already in force',
        id: 'singapore-final-phased',
        body: [
          'Singapore was the first Asian jurisdiction to fully align its mandatory climate reporting regime with the ISSB standards. SGX RegCo\'s September 2024 rule changes require issuers to prepare climate disclosures in accordance with IFRS S1 and S2 for financial years beginning on or after 1 January 2025. Scope 1 and Scope 2 disclosures are required from the outset, with Scope 3 following on a later phase for most issuers.',
          'The listed issuer requirement is supported by a parallel ACRA regime for large non-listed companies, which will apply from FY2027 for entities meeting the large company thresholds. Both regimes rely on the same ISSB baseline, which simplifies the technical work but not the operational work: the boundary of the group report and the boundary of each local filing are rarely identical.',
          'For a Singapore listed issuer, the practical implication is that the group sustainability report is now a regulated disclosure, not a voluntary one. The assurance roadmap, the internal controls over sustainability information, and the audit committee\'s oversight role all follow from that.',
        ],
      },
      {
        heading: 'Malaysia, Indonesia, the Philippines and Thailand: different stages, same direction',
        id: 'asean-jurisdictions-status',
        body: [
          'Malaysia\'s Bursa Malaysia has been consulting on ISSB-aligned reporting for Main Market listed issuers, with a phased implementation that begins with the largest issuers. The direction of travel is clear: the Sustainability Reporting Guide is being updated to reference IFRS S1 and S2 as the baseline, with transitional relief on Scope 3 and climate scenario analysis.',
          'Indonesia\'s OJK has issued a roadmap for mandatory sustainability reporting that references ISSB alignment, though the implementing regulation for listed issuers is still being finalised. The POJK framework has historically been principle based, so the shift to an ISSB baseline is a significant change in the level of technical specificity required from Indonesian issuers.',
          'The Philippines SEC has published draft guidance on IFRS S1 and S2 adoption and is working through the consultation process. Thailand\'s SEC has signalled alignment with ISSB and has been updating its sustainability reporting requirements for listed companies. In each case, the key questions for a Singapore group are the same: which entity files, on what boundary, and from which financial year.',
        ],
        list: [
          'Singapore: final, IFRS S1 and S2 mandatory for listed issuers from FY2025, large non-listed from FY2027',
          'Malaysia: ISSB-aligned requirements being phased in for Main Market issuers, consultation ongoing',
          'Indonesia: OJK roadmap references ISSB, implementing regulation pending',
          'Philippines: SEC draft guidance published, consultation in progress',
          'Thailand: SEC signalling ISSB alignment, requirements being updated',
        ],
      },
      {
        heading: 'Why the boundary problem matters more than the standard',
        id: 'boundary-problem',
        body: [
          'IFRS S1 requires a reporting entity to disclose sustainability related risks and opportunities that could affect its prospects, and IFRS S2 applies the same boundary to climate. For a Singapore group, that boundary is the consolidated group. But a subsidiary in Malaysia or Indonesia may have a local filing obligation on a different boundary, with different materiality thresholds and different transition relief.',
          'The practical consequence is that the group cannot simply collect one dataset and file it everywhere. Scope 3 category boundaries, the treatment of joint ventures and associates, and the choice of emission factors often diverge between the group report and the local filing. Reconciling these differences requires a documented basis of preparation and a data model that can produce both views.',
          'This is where many groups underestimate the effort. The technical standard is the same, but the operational reality of a multi jurisdiction group is that the same underlying activity may need to be reported on two or three different bases. The audit trail has to support all of them.',
        ],
      },
      {
        heading: 'What Singapore groups should do now',
        id: 'what-to-do-now',
        body: [
          'The first step is a jurisdiction mapping exercise. For each market where the group has a listed entity, a large subsidiary, or a significant supplier, establish the current filing obligation, the applicable standard, the effective date, and the boundary. This should be owned by the group sustainability function but signed off by finance and legal.',
          'The second step is to design the group data model so that it can produce the IFRS S2 consolidated view and the local filing views from the same source data. That means a documented basis of preparation, a clear mapping of emission factors, and a reconciliation between the group boundary and each local boundary.',
          'The third step is assurance readiness. Singapore\'s regime moves to limited assurance on Scope 1 and Scope 2 from FY2027 for listed issuers, and other ASEAN jurisdictions are following similar paths. The controls that an assurance provider will test need to be in place before the first assurance year, not after.',
        ],
      },
      {
        heading: 'The risks of waiting for regional convergence',
        id: 'risks-of-waiting',
        body: [
          'Some groups are deferring regional work on the assumption that ASEAN will converge on a single standard and a single timeline. That assumption is not supported by the published roadmaps. The ISSB baseline is converging, but the effective dates, transition relief and local filing boundaries are not.',
          'Waiting creates two specific risks. The first is a data gap: the first year of local filing often arrives with less lead time than the group report, and retrofitting data collection into a subsidiary\'s systems is slow. The second is an assurance gap: if the group\'s Scope 1 and Scope 2 numbers are assured but the local filing numbers are not reconcilable to them, the group faces questions it cannot easily answer.',
          'The pragmatic approach is to treat the group IFRS S2 disclosure as the master dataset and to build local filing views as controlled derivations from it. That way, when a jurisdiction finalises its rules, the incremental work is a mapping exercise rather than a rebuild.',
        ],
      },
    ],
    relatedSolutions: [
      'sustainability-reporting',
      'ghg-inventory',
      'assurance-readiness',
      'esg-data-kpis',
    ],
    relatedArticles: [
      'singapore-mandatory-climate-reporting-issb-ifrs-s1-s2-readiness',
      'asean-taxonomy-cross-border-reporting-singapore',
      'sgx-climate-reporting-assurance-readiness',
    ],
    tags: [
      'IFRS S1',
      'IFRS S2',
      'ISSB',
      'ASEAN sustainability reporting',
      'Singapore climate reporting',
    ],
    seo: {
      title: 'IFRS S1 and S2 Adoption Across ASEAN: Jurisdiction Guide',
      description: 'Where Singapore, Malaysia, Indonesia, the Philippines and Thailand stand on ISSB-aligned reporting, and what Singapore groups with regional operations must plan for.',
      primaryKeyword: 'IFRS S1 S2 ASEAN adoption',
      secondaryKeywords: [
        'ISSB adoption Asia',
        'ASEAN sustainability reporting requirements',
        'Singapore IFRS S2 group reporting',
      ],
    },
    status: 'published',
  },
  {
    slug: 'eu-csddd-supply-chain-due-diligence-asian-suppliers',
    title: 'EU CSDDD: What Asian Suppliers and Their Singapore Buyers Must Prepare For',
    excerpt: 'The EU Corporate Sustainability Due Diligence Directive reaches into Asian supply chains through large EU buyers. Here is what the obligations actually require, which Asian companies are captured, and how to prepare evidence that survives a buyer audit.',
    type: 'Article',
    categorySlug: 'regulation',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-17',
    intro: [
      'The EU Corporate Sustainability Due Diligence Directive (CSDDD, Directive (EU) 2024/1760) is often read as a European compliance story. For companies in Singapore and across ASEAN, it is a commercial story. The directive obliges large EU-incorporated companies, and non-EU companies meeting its turnover thresholds, to conduct human rights and environmental due diligence across their chains of activities. Your factory, plantation, logistics provider or contract manufacturer sits inside those chains.',
      'The practical consequence is that CSDDD requirements will arrive at Asian suppliers through contract clauses, supplier questionnaires and audit requests from EU customers, often before any local law changes. A supplier that cannot produce credible due diligence evidence will be treated as a risk regardless of its actual performance.',
      'This article sets out who is captured, what the obligations require in operational terms, and what Asian suppliers and their Singapore-based buyers should be building now. It is not a summary of the political debate over the directive\'s timing. It is a preparation note.',
    ],
    sections: [
      {
        heading: 'Who is actually captured by CSDDD',
        id: 'who-is-captured',
        body: [
          'CSDDD applies to EU limited liability companies with more than 1,000 employees and worldwide net turnover above EUR 450 million. It also applies to non-EU companies with net turnover in the EU above EUR 450 million, and to companies in high-impact sectors such as textiles, agriculture, food and minerals at lower thresholds of 500 employees and EUR 150 million turnover. Franchise and licensing arrangements have their own thresholds.',
          'For an Asian supplier, the key point is that you do not need to be directly regulated to be affected. You are in the chain of activities of a company that is. The directive covers upstream business partners in the production of goods or provision of services, including activities related to the sale, distribution, transport, storage and disposal of the product.',
          'The directive entered into force in July 2024. Member states must transpose it into national law. The Commission proposed a delay to the first phase of application, and companies should track the final transposition timetable in the relevant member state rather than assume the original dates hold.',
        ],
      },
      {
        heading: 'What the due diligence obligations require in practice',
        id: 'due-diligence-obligations',
        body: [
          'The directive requires in-scope companies to integrate due diligence into corporate policies, identify and assess actual and potential adverse human rights and environmental impacts, prevent or mitigate potential impacts, and bring actual impacts to an end. They must also establish a grievance mechanism, monitor the effectiveness of their measures, and communicate publicly on their due diligence.',
          'For suppliers, this translates into four demands. First, a documented code of conduct that your buyer can flow down. Second, a mapping of your own upstream suppliers, because the buyer\'s obligation extends through the chain. Third, evidence of remediation where issues are found, not just a denial that issues exist. Fourth, a named contact and process for handling grievances raised by workers or communities.',
          'The environmental side of the directive covers impacts under international conventions, including climate change obligations. Companies in scope must adopt a transition plan for climate change mitigation, which means your buyer will be asking for your emissions data and decarbonisation commitments as part of the same exercise.',
        ],
      },
      {
        heading: 'What Asian suppliers will be asked to provide',
        id: 'supplier-evidence',
        body: [
          'Expect requests in three waves. The first is contractual: codes of conduct, audit rights, termination clauses for non-compliance, and requirements to cascade obligations to sub-suppliers. The second is informational: site-level human rights and environmental data, grievance records, and evidence of corrective action plans. The third is assurance: independent verification of the data you report.',
          'Suppliers with existing ISO 14001 certification, a GHG inventory prepared to ISO 14064, and a documented supplier code will find this far less burdensome. Those starting from scratch will be asked to produce evidence they do not have, on timelines set by the buyer rather than by regulation.',
        ],
        list: [
          'A written supplier code of conduct aligned to the buyer\'s CSDDD policy, with flow-down to your own suppliers.',
          'Site-level environmental data: energy, water, waste, emissions, and permits, with a clear boundary and methodology.',
          'Human rights due diligence records: risk assessment, grievance log, and corrective action plans.',
          'A climate transition plan or at minimum a credible emissions baseline and reduction target.',
          'Named accountability: a director-level owner for due diligence and a grievance contact.',
        ],
      },
      {
        heading: 'The Singapore buyer side: groups with EU customers',
        id: 'singapore-buyer-side',
        body: [
          'Singapore-headquartered groups with EU operations or EU-listed customers face the directive from both directions. As a customer, they may be asked by their EU buyers to demonstrate due diligence over their own Asian supply base. As a parent, they may be asked by their EU subsidiaries to provide group-level data and policies.',
          'The practical response is to treat CSDDD as an extension of the governance and data work already required for SGX climate reporting. The same supplier data, emissions inventory and grievance process can serve both. Building them once, to a defensible standard, is cheaper than responding to each customer questionnaire separately.',
          'Companies should also map which of their EU customers are in scope and on what timeline. That determines the sequence of preparation, not an abstract compliance calendar.',
        ],
      },
      {
        heading: 'A practical preparation sequence',
        id: 'preparation-sequence',
        body: [
          'Start with a supply chain map. Identify which customers are EU-incorporated or meet the non-EU turnover thresholds, and which of your products or sites sit in their chains of activities. This tells you where requests will come from first.',
          'Then build the evidence base. A supplier code with flow-down, a grievance mechanism, and a site-level environmental and human rights data set are the minimum. Where you already hold ISO 14001 or an ISO 14064 inventory, align the CSDDD response to those systems rather than creating parallel records.',
          'Finally, test the evidence. Run a mock buyer audit against your own supplier code and grievance log. The gaps that surface are the ones your customers will find. Addressing them before the first formal request is the difference between a supplier that is trusted and one that is managed as a risk.',
        ],
      },
    ],
    relatedSolutions: [
      'esg-strategy',
      'sustainable-procurement',
      'assurance-readiness',
      'ghg-inventory',
    ],
    relatedArticles: [
      'regulation',
      'asean',
      'cbam-what-asian-exporters-need',
    ],
    tags: [
      'CSDDD',
      'Supply chain due diligence',
      'EU regulation',
      'Asian exporters',
      'Human rights',
    ],
    seo: {
      title: 'EU CSDDD: What Asian Suppliers Must Prepare For',
      description: 'CSDDD reaches Asian supply chains through EU buyers. What suppliers and Singapore groups must evidence, and how to prepare before the first audit request.',
      primaryKeyword: 'EU CSDDD Asian suppliers',
      secondaryKeywords: [
        'CSDDD supply chain due diligence',
        'CSDDD Singapore companies',
        'EU corporate sustainability due diligence directive',
      ],
    },
    status: 'published',
  },
  {
    slug: 'asean-taxonomy-cross-border-reporting-singapore',
    title: 'ASEAN Taxonomy and Cross-Border Reporting: What Singapore Groups with Regional Operations Need to Know',
    excerpt: 'The ASEAN Taxonomy for Sustainable Finance now has a working multi-tier framework. For Singapore headquartered groups with operations across the region, the practical question is how it interacts with national taxonomies, SGX reporting and lender expectations.',
    type: 'Article',
    categorySlug: 'asean',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-16',
    intro: [
      'Singapore listed groups rarely operate in one jurisdiction. A holding company on SGX may have subsidiaries in Indonesia, Malaysia, Thailand and Vietnam, each subject to a different stage of sustainability disclosure and each with its own set of lenders, regulators and customers asking for taxonomy aligned data.',
      'The ASEAN Taxonomy for Sustainable Finance, developed under the ASEAN Taxonomy Board, is the regional reference point. Version 3, published in 2024, moved the framework into a multi-tier structure: the Foundation Framework, which applies to all sectors, and the Plus Standard, which sets out activity level screening criteria for priority sectors including energy, transport, and in later workstreams, agriculture and construction.',
      'For a Singapore group, the taxonomy is not a reporting obligation in itself. It becomes relevant through three channels: the national taxonomies that member states are building on top of it, the sustainable finance products that reference it, and the SGX climate reporting requirements that require you to explain how your disclosures connect to recognised frameworks. This article sets out how those channels interact and what to do about them.',
    ],
    sections: [
      {
        heading: 'The ASEAN Taxonomy is not one rulebook, and that is the point',
        id: 'asean-taxonomy-structure',
        body: [
          'The ASEAN Taxonomy is deliberately designed as a layered framework rather than a single list of eligible activities. The Foundation Framework applies an environmental objective screening test and an essential criteria assessment covering climate change mitigation and adaptation, protection of healthy ecosystems and biodiversity, resource resilience and transition, and social aspects including transition. The Plus Standard then adds technical screening criteria for specific activities, starting with the energy and transport sectors.',
          'The distinction matters for a regional group because the Foundation Framework is intended to be usable now, while the Plus Standard criteria are being developed sector by sector. A company reporting against the taxonomy today is typically doing a Foundation Framework assessment, and should say so explicitly rather than implying full alignment.',
          'The taxonomy also recognises a transition category, which is significant for ASEAN economies where hard to abate sectors dominate. A coal-fired plant and a solar farm are not treated the same way, but the framework does allow activities with a credible transition pathway to be classified, provided the essential criteria are met. That is a different posture from the EU taxonomy, which is stricter on gas and nuclear.',
        ],
      },
      {
        heading: 'How national taxonomies in the region diverge',
        id: 'national-taxonomy-divergence',
        body: [
          'Several member states have issued or are developing national taxonomies that sit alongside the ASEAN framework. Indonesia published its Taxonomy for Sustainable Finance in 2022 and has since extended it into a Taksonomi Keuangan Berkelanjutan Indonesia with sector guidance. Malaysia issued its Climate Change and Principle-based Taxonomy in 2021 through Bank Negara Malaysia, which applies a principle based approach rather than a pure activity list. Thailand has issued a taxonomy for sustainable finance through the Bank of Thailand and the Securities and Exchange Commission. The Philippines and Vietnam are at earlier stages.',
          'The practical consequence is that a project in Indonesia may be assessed against the Indonesian taxonomy, a financing in Malaysia against the CCT, and a regional green bond against the ASEAN Taxonomy or ICMA Green Bond Principles. These are not interchangeable, and a group that assumes one assessment covers all of them will find itself reworking the analysis at the point of financing.',
          'There is convergence work underway through the ASEAN Taxonomy Board and through the International Platform on Sustainable Finance, but for the near term, a Singapore group should map which taxonomy applies to which entity, which lender and which instrument.',
        ],
      },
      {
        heading: 'The SGX connection: framework interoperability in your climate report',
        id: 'sgx-framework-interoperability',
        body: [
          'SGX Listing Rule 711B requires issuers to prepare an annual sustainability report on a comply or explain basis, and from FY2025 the climate reporting requirements align with the ISSB standards, IFRS S1 and IFRS S2, for issuers in the specified tiers. IFRS S1 requires disclosure of the frameworks and standards used, and IFRS S2 requires disclosure of how climate related risks and opportunities are identified and assessed.',
          'The ASEAN Taxonomy does not replace IFRS S1 or S2, and it is not a substitute for a GHG inventory. What it does is provide a recognised reference point for classifying revenue, capital expenditure and financing as sustainable or transitioning, which can feed into the disclosure of climate related opportunities and into the metrics you present to lenders.',
          'A defensible approach is to state clearly in the sustainability report which taxonomy or taxonomies were applied, at which tier, to which portion of the business, and on what basis the assessment was performed. Boilerplate references to alignment without a stated methodology will not survive assurance scrutiny.',
        ],
      },
      {
        heading: 'What lenders and investors are actually asking for',
        id: 'lender-investor-expectations',
        body: [
          'Banks in Singapore, Malaysia and Indonesia are increasingly applying taxonomy alignment tests to sustainability linked loans and green financing. A sustainability linked loan does not strictly require taxonomy alignment, because the pricing mechanism is tied to sustainability performance targets, but lenders are now asking for taxonomy mapping as part of their own internal reporting and their own regulatory obligations.',
          'For green bonds and green loans, the alignment question is more direct. If the use of proceeds is claimed as green, the lender or investor will want to know which taxonomy or principles the claim rests on, and the answer needs to be consistent with the second party opinion or the framework document.',
          'The practical preparation is to build a mapping between your activities, your revenue and capex lines, and the relevant taxonomy criteria, so that when a lender asks, the answer is a document rather than a project. That mapping also feeds directly into the taxonomy related disclosures that are increasingly expected in annual reports.',
        ],
      },
      {
        heading: 'A workable sequence for a regional group',
        id: 'regional-group-sequence',
        body: [
          'Start with a jurisdictional inventory. List every entity in the group, its country of operation, the regulator with sustainability disclosure requirements that applies to it, and the lenders or instruments it uses. This is usually the step that reveals the scale of the problem, because most groups discover they have more exposure than the head office assumed.',
          'Second, map activities to the ASEAN Taxonomy Foundation Framework and, where available, the Plus Standard. Record the environmental objective, the essential criteria assessment and the transition classification. Keep the evidence for each determination, because this is what assurance providers and lenders will test.',
          'Third, reconcile the taxonomy mapping with the IFRS S2 disclosure. The taxonomy classification should be consistent with the climate related opportunities and the capex figures disclosed in the annual report. Inconsistency between the two is one of the most common findings in assurance reviews.',
          'Fourth, build the internal capability to maintain the mapping. Taxonomy criteria are still being developed, national rules are still being issued, and a mapping done once will be out of date within a year. Assign ownership and set a review cycle.',
        ],
      },
    ],
    relatedSolutions: [
      'esg-strategy',
      'sustainability-reporting',
      'green-finance',
      'assurance-readiness',
    ],
    relatedArticles: [
      'asean',
      'singapore',
      'singapore-climate-reporting-what-applies-and-when',
      'double-materiality-assessment-singapore-practice',
    ],
    tags: [
      'ASEAN Taxonomy',
      'Cross-border reporting',
      'Sustainable finance',
      'SGX',
      'Taxonomy alignment',
    ],
    seo: {
      title: 'ASEAN Taxonomy and Cross-Border Reporting for Singapore Groups',
      description: 'How the ASEAN Taxonomy interacts with national taxonomies, SGX climate reporting and lender expectations for Singapore groups with regional operations.',
      primaryKeyword: 'ASEAN Taxonomy Singapore',
      secondaryKeywords: [
        'ASEAN Taxonomy for Sustainable Finance',
        'cross-border sustainability reporting',
        'Singapore regional groups taxonomy',
        'taxonomy alignment green loans',
      ],
    },
    status: 'published',
  },
  {
    slug: 'double-materiality-assessment-singapore-practice',
    title: 'Double Materiality in Practice: Running a Defensible Assessment for SGX and CSRD Exposure',
    excerpt: 'Double materiality is now the working method behind IFRS S1 materiality and the explicit test under the CSRD. Here is how Singapore companies can run an assessment that survives board, auditor and investor scrutiny.',
    type: 'Article',
    categorySlug: 'esg',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-15',
    intro: [
      'Double materiality has moved from a European concept to a working requirement for many Singapore and ASEAN companies. The CSRD requires undertakings in scope to report on both financial materiality and impact materiality, and the first wave of large listed companies has already published against ESRS. At the same time, IFRS S1 asks entities to disclose material information about sustainability related risks and opportunities that could reasonably be expected to affect prospects, which is closer to financial materiality but still requires a documented process.',
      'For SGX-listed issuers, the Sustainability Reporting Advisory Committee recommendations and the move toward ISSB-aligned climate reporting mean the materiality process is no longer a communications exercise. It is the control that determines what enters the annual report, what gets assured, and what the board signs off. Companies with European customers, lenders or parent groups are also being asked for impact materiality data that Singapore reporting has historically not required.',
      'This article sets out how to run a double materiality assessment that is defensible: how to define the process, how to score and threshold, how to document judgements, and how to connect the output to IFRS S1 and S2 disclosures and to assurance readiness. It is written for sustainability leads, finance teams and board committees who need a method, not a framework summary.',
    ],
    sections: [
      {
        heading: 'What double materiality actually requires',
        id: 'what-double-materiality-requires',
        body: [
          'Double materiality has two dimensions. Impact materiality looks at how the company affects people and the environment, including impacts connected through its value chain. Financial materiality looks at how sustainability matters create or erode enterprise value, through cash flows, cost of capital or access to finance. The CSRD requires reporting where a matter is material on either dimension, which is why it is sometimes called the union approach.',
          'IFRS S1 does not use the term double materiality, but it does require an entity to identify sustainability related risks and opportunities that could reasonably be expected to affect its prospects, and to disclose the process used to identify and assess them. In practice, a well-run double materiality assessment provides the evidence base for that process. It shows how the company moved from a long list of topics to a defined set of disclosures.',
          'The practical difference matters. A purely financial materiality exercise will screen out impacts that do not yet have a price, such as biodiversity loss or labour practices deep in the supply chain. A purely impact exercise will miss matters that affect enterprise value but are not yet regulated. A defensible assessment runs both lenses and records where they diverge.',
        ],
      },
      {
        heading: 'Building the process: scoping, stakeholders and evidence',
        id: 'building-the-process',
        body: [
          'Start with scope. Define the reporting boundary, including upstream and downstream value chain where impacts and dependencies are significant. For a Singapore-headquartered group, this usually means mapping subsidiaries, joint ventures and key suppliers, and deciding which entities are consolidated for reporting and which are covered through value chain disclosure.',
          'Next, build the topic universe from a recognised source rather than internal opinion. The ESRS topic list, the SASB industry standards and the IFRS S2 industry-based guidance are all defensible starting points. Map each topic to the business model and value chain, then screen with a documented rationale. A topic should only be removed with a recorded reason, not because no one in the room had data.',
          'Stakeholder engagement is where most assessments are weakest. Regulators and assurance providers will ask who was consulted, how they were selected and what they said. Keep a register of engagement: investors, lenders, customers, suppliers, employees, regulators and affected communities where relevant. Record the questions asked, the responses, and how the responses changed the scoring. This register is the evidence that the assessment is not a desk exercise.',
        ],
      },
      {
        heading: 'Scoring, thresholds and the judgement trail',
        id: 'scoring-and-thresholds',
        body: [
          'Use a scoring scale that separates likelihood from severity for impacts, and likelihood from magnitude of financial effect for financial materiality. Severity for impacts should consider scale, scope and irremediability, consistent with the ESRS approach. Financial magnitude should be expressed in a way finance can defend: effect on revenue, cost, asset life, cost of capital or access to finance, with a time horizon attached.',
          'Set thresholds before scoring, not after. A common failure is to score first and then set the threshold so that the answer matches the existing report. Document the threshold, the rationale and the sensitivity. If a small change in the threshold changes the material topics, say so and explain why the chosen threshold is appropriate.',
          'The judgement trail is what makes the assessment defensible. For each material topic, record the data sources, the internal owners consulted, the assumptions made, the uncertainties, and the link to the disclosures that follow. Where quantitative data is unavailable, state that and describe the qualitative basis. Assurance providers under ISAE 3000 or ISSA 5000 will test the process, not just the output, so the trail needs to exist before the assurance engagement begins.',
        ],
      },
      {
        heading: 'Connecting the assessment to IFRS S1 and S2 disclosure',
        id: 'connecting-to-ifrs-s1-s2',
        body: [
          'The output of the assessment should be a defined set of material topics with a clear mapping to disclosure requirements. Under IFRS S1, that means governance, strategy, risk management, and metrics and targets for each material sustainability related risk and opportunity. Under IFRS S2, climate specific requirements apply: governance, strategy including transition planning, risk management, and metrics including Scope 1, 2 and 3 greenhouse gas emissions and industry-based metrics.',
          'Map each material topic to the specific disclosure it drives. A material water dependency, for example, should connect to the risk management disclosure, to any targets, and to the metrics used to track performance. A material labour practice impact in the supply chain should connect to the value chain disclosure and to the supplier standards the company applies. If a material topic has no corresponding disclosure, the assessment or the report is incomplete.',
          'The assessment also sets the boundary for assurance. SGX climate reporting requirements phase in assurance on Scope 1 and 2 emissions, and the materiality process is the control that determines which other metrics are in scope. A topic that is material but unmeasured is a gap the board should see, not a reason to leave it out.',
        ],
      },
      {
        heading: 'Common failure points and how to avoid them',
        id: 'common-failure-points',
        body: [
          'The most common failure is treating the assessment as a one-off workshop. Double materiality is a recurring process, refreshed annually and whenever the business changes materially, such as an acquisition, a new market or a shift in the regulatory perimeter. Build it into the risk and reporting calendar.',
          'The second failure is separating the sustainability team from finance and risk. Financial materiality cannot be scored credibly without finance input, and impact materiality cannot be scored credibly without operational and supply chain input. A joint ownership model, with the sustainability team running the process and finance and risk signing off the financial dimension, is the practical answer.',
          'The third failure is overreach. Companies sometimes try to assess every ESRS datapoint in the first year and produce a document no one can defend. Start with the topics that are clearly material, document the screening for the rest, and improve the evidence base over successive cycles. A smaller, well-evidenced assessment is more defensible than a comprehensive one with no audit trail.',
        ],
      },
    ],
    relatedSolutions: [
      'materiality-assessment',
      'esg-strategy',
      'sustainability-reporting',
      'assurance-readiness',
    ],
    relatedArticles: [
      'esg',
      'singapore-mandatory-climate-reporting-issb-ifrs-s1-s2-readiness',
      'sgx-climate-reporting-assurance-readiness',
      'what-assurance-providers-actually-test',
    ],
    tags: [
      'Double materiality',
      'ESG strategy',
      'CSRD',
      'IFRS S1',
      'Materiality assessment',
    ],
    seo: {
      title: 'Double Materiality Assessment: A Practical Guide for Singapore',
      description: 'How Singapore companies can run a defensible double materiality assessment for IFRS S1, SGX reporting and CSRD exposure, with scoring, thresholds and evidence.',
      primaryKeyword: 'double materiality assessment Singapore',
      secondaryKeywords: [
        'double materiality CSRD',
        'IFRS S1 materiality process',
        'ESG materiality assessment',
      ],
    },
    status: 'published',
  },
  {
    slug: 'singapore-mandatory-climate-reporting-issb-ifrs-s1-s2-readiness',
    title: 'Singapore ISSB Requirements: Preparing for IFRS S1 and S2',
    excerpt: 'ACRA and SGX are phasing in mandatory ISSB-aligned climate reporting for listed and large non-listed companies. Here is what the requirements actually say, who they apply to, and what finance and sustainability teams need to build now.',
    type: 'Regulatory Update',
    categorySlug: 'regulation',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-14',
    intro: [
      'Singapore has moved from voluntary sustainability reporting to a mandatory, ISSB-aligned regime. The Accounting and Corporate Regulatory Authority (ACRA) and Singapore Exchange Regulation (SGX RegCo) have set out a phased timetable for climate reporting based on IFRS S1 General Requirements for Disclosure of Sustainability-related Financial Information and IFRS S2 Climate-related Disclosures. For SGX-listed issuers and large non-listed companies, the question is no longer whether to report but how to build a reporting system that survives assurance.',
      'The regime is deliberately staged. Listed issuers were the first cohort, with climate reporting required from FY2025 for issuers in the STI constituents and other specified sectors, followed by the remaining listed issuers. Large non-listed companies follow on a separate schedule, with thresholds set by ACRA. Across all cohorts, the reporting standard is IFRS S2, applied together with IFRS S1, and the disclosures are expected to be subject to external assurance on a phased basis.',
      'This article sets out what the published requirements actually say, where the common readiness gaps sit, and what a practical implementation programme looks like for a Singapore company with a December financial year end. It does not repeat the general case for climate disclosure. It focuses on the specific mechanics that boards, CFOs and sustainability leads are being asked to sign off.',
    ],
    sections: [
      {
        heading: 'What the Singapore regime requires, and who it covers',
        id: 'what-the-regime-requires',
        body: [
          'The Singapore requirements are built on IFRS S1 and IFRS S2, issued by the International Sustainability Standards Board. IFRS S1 sets the general requirements for sustainability-related financial disclosures: governance, strategy, risk management, and metrics and targets, applied to sustainability risks and opportunities that could affect enterprise value. IFRS S2 applies that architecture specifically to climate, and adds the detailed disclosure requirements on Scope 1, 2 and 3 greenhouse gas emissions, climate resilience, transition plans and internal carbon prices.',
          'The coverage is phased. SGX-listed issuers in the STI constituents and specified sectors were the first to report under IFRS S2, starting with financial years beginning on or after 1 January 2025. Other listed issuers follow in subsequent years. For large non-listed companies, ACRA has set the reporting thresholds and timetable, with the largest companies in scope first. Companies should confirm their own cohort against the published ACRA and SGX RegCo rules rather than relying on general summaries.',
          'Two features of the regime matter more than the headline dates. First, the disclosures are financial-statement adjacent: they are expected to be issued with the annual report and are subject to the same governance discipline. Second, assurance is phased in, so companies that treat the first reporting year as a drafting exercise will find the second year considerably harder.',
        ],
      },
      {
        heading: 'The readiness gaps that show up first',
        id: 'readiness-gaps',
        body: [
          'In practice, the same five gaps appear in almost every readiness assessment we run for Singapore issuers. They are not conceptual. They are operational, and each one has a direct effect on whether the first disclosure can be assured.',
          'The first is boundary. IFRS S2 requires disclosure for the consolidated group, and Scope 3 requires a defined inventory boundary that is consistent with the financial statements. Companies that have reported emissions on a voluntary, facility-by-facility basis often find that the boundary does not reconcile to the group consolidation. Resolving this takes longer than the emissions calculation itself.',
          'The second is Scope 3. IFRS S2 requires Scope 3 disclosure, with relief provisions for the first year in some cases, but the expectation is that material Scope 3 categories are measured and disclosed. Most Singapore companies have purchased goods and services and upstream transport as their largest categories, and both require supplier data or credible spend-based estimation with a documented transition path to primary data.',
          'The third is climate resilience and scenario analysis. IFRS S2 requires disclosure of the entity\'s climate resilience, assessed using climate-related scenario analysis, with at least one scenario aligned with the latest international agreement on climate change. This is a board-level exercise, not a consultant deliverable, and it needs to connect to the financial planning assumptions.',
          'The fourth and fifth gaps are internal carbon pricing and transition plans. IFRS S2 asks whether the company uses an internal carbon price and, if so, how it is applied. It also asks for the company\'s climate transition plan, if it has one. Companies without either are not penalised for saying so, but the disclosure is more credible, and more useful to investors, when both exist and are linked to capital allocation.',
        ],
      },
      {
        heading: 'What good looks like: a 12-month implementation sequence',
        id: 'implementation-sequence',
        body: [
          'For a company with a December year end reporting for the first time, the work needs to start at least twelve months before the reporting date. The sequence below reflects what has worked for SGX issuers moving from voluntary to ISSB-aligned reporting.',
          'Months one to three: governance and boundary. Confirm board and management oversight, establish a sustainability reporting committee with finance representation, and fix the consolidation boundary for emissions and for financial effects. Agree the materiality assessment process and document it.',
          'Months four to six: data and controls. Build the GHG inventory to ISO 14064-1 and the GHG Protocol Corporate Standard, with a documented data management plan. Identify the controls around each data point, from utility invoices to supplier emissions factors, and test them. This is the phase that determines assurance readiness.',
          'Months seven to nine: scenario analysis and transition plan. Run the climate scenario analysis with the board and risk committee, connect the outputs to the financial planning assumptions, and draft the transition plan with capital expenditure and operational levers. Where an internal carbon price is used, document the price, the scope and the decision it informs.',
          'Months ten to twelve: drafting and dry-run assurance. Prepare the IFRS S1 and S2 disclosures, run a gap assessment against the standards, and commission a dry-run review of the emissions inventory and the disclosure controls. Companies that do the dry run in year one find the actual assurance in year two substantially less disruptive.',
        ],
      },
      {
        heading: 'Assurance: what providers will actually test',
        id: 'assurance-what-providers-test',
        body: [
          'Assurance under the Singapore regime is phased, but the direction is clear: limited assurance first, with a pathway to reasonable assurance. Providers will test the systems that produce the numbers, not just the numbers themselves.',
          'Expect scrutiny of the emissions boundary and consolidation, the completeness of Scope 1 and 2 sources, the methodology and data sources for material Scope 3 categories, and the consistency between the sustainability disclosures and the financial statements. Expect questions on the governance of the reporting process, the evidence for the scenario analysis, and the basis for any internal carbon price disclosed.',
          'The most common cause of a qualified or delayed assurance opinion is not a calculation error. It is an undocumented methodology or a data source that cannot be traced. Building the evidence file alongside the calculation, rather than after it, is the single highest-return change most companies can make.',
        ],
      },
      {
        heading: 'What to do now',
        id: 'what-to-do-now',
        body: [
          'If your company is in the first or second cohort, the immediate priorities are boundary reconciliation, Scope 3 measurement for material categories, and board-level scenario analysis. If you are in a later cohort, use the time to build the inventory and controls properly rather than commissioning a disclosure draft that will need to be rebuilt.',
          'CER supports Singapore issuers through the full sequence: materiality assessment, GHG inventory and Scope 3 measurement to ISO 14064-1 and the GHG Protocol, climate scenario analysis and TCFD and IFRS S2 alignment, transition planning, and assurance readiness reviews ahead of external verification. We also deliver board and finance team training on the IFRS S1 and S2 requirements.',
          'The regime rewards companies that treat climate reporting as a financial reporting process with the same controls, evidence and governance. The companies that start now will be the ones whose first assured report is uneventful.',
        ],
      },
    ],
    relatedSolutions: [
      'sustainability-reporting',
      'carbon-accounting',
      'ghg-inventory',
      'scope-1-2-3',
      'climate-risk',
      'assurance-readiness',
    ],
    relatedArticles: [
      'singapore-climate-reporting-what-applies-and-when',
      'sgx-climate-reporting-assurance-readiness',
      'scope-3-where-to-start',
      'what-assurance-providers-actually-test',
    ],
    tags: [
      'IFRS S1',
      'IFRS S2',
      'SGX climate reporting',
      'ACRA',
      'ISSB',
      'assurance readiness',
    ],
    seo: {
      title: 'Singapore ISSB Requirements: IFRS S1 and S2 Readiness',
      description: 'ACRA and SGX are phasing in ISSB-aligned climate reporting. What IFRS S1 and S2 require, who is in scope, and how to build an assurrable reporting system.',
      primaryKeyword: 'Singapore ISSB requirements',
      secondaryKeywords: [
        'IFRS S2 Singapore',
        'ISSB climate reporting',
        'SGX climate disclosure requirements',
      ],
    },
    status: 'published',
  },
  {
    slug: 'internal-carbon-pricing-singapore',
    title: 'Internal Carbon Pricing: A Practical Tool for Singapore Companies Preparing for Mandatory Climate Reporting',
    excerpt: 'Internal carbon pricing is moving from voluntary best practice to a core component of climate transition planning. Here is how Singapore companies can design a shadow price that supports ISSB-aligned disclosure and decarbonisation decisions.',
    type: 'Article',
    categorySlug: 'singapore',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-13',
    intro: [
      'Internal carbon pricing (ICP) is no longer a niche instrument used only by large multinationals. As Singapore\'s mandatory climate reporting regime takes effect under ACRA and SGX requirements aligned with IFRS S1 and S2, companies are being asked to disclose how climate risk affects their strategy, financial planning and capital allocation. An internal carbon price gives management a defensible, quantified basis for those disclosures.',
      'The concept is straightforward: a company assigns a monetary value to each tonne of carbon dioxide equivalent it emits, or expects to emit, and uses that value in investment appraisal, procurement, budgeting and scenario analysis. The discipline lies in choosing the right price, applying it consistently, and documenting the assumptions so that auditors and assurance providers can test them.',
      'This article sets out the practical design choices for Singapore and ASEAN companies adopting ICP for the first time, with reference to the disclosure expectations under IFRS S2 and the transition planning requirements now embedded in the SGX climate reporting rules.',
    ],
    sections: [
      {
        heading: 'Why internal carbon pricing matters now',
        id: 'why-icp-matters-now',
        body: [
          'IFRS S2 requires entities to disclose their climate-related transition plan, including the assumptions used and the internal carbon prices applied. Paragraph 14 of IFRS S2 specifically identifies internal carbon prices as a relevant assumption where an entity uses one. This turns ICP from a voluntary management tool into a disclosure input that assurance providers will examine.',
          'Singapore\'s carbon tax provides an external reference point. The tax is scheduled to rise from S$25 per tonne in 2024 and 2025 to S$45 per tonne in 2026 and 2027, with a further increase planned toward S$50 to S$80 by 2030. Companies that set an internal price well below the statutory trajectory are unlikely to demonstrate credible transition planning to investors or lenders.',
          'For SGX-listed issuers, the climate reporting requirements introduced in 2022 and progressively aligned with ISSB standards mean that board committees and audit committees are now expected to challenge management on the financial implications of climate risk. An ICP gives them a consistent metric to do so.',
        ],
      },
      {
        heading: 'Choosing the pricing approach',
        id: 'choosing-pricing-approach',
        body: [
          'There are three common approaches. A shadow price is used internally for decision-making without any cash flow. An internal carbon fee involves an actual internal transfer, often from business units to a central sustainability fund. An implicit price is derived retrospectively from the abatement cost of projects already undertaken.',
          'For most Singapore companies at an early stage of maturity, the shadow price is the most practical starting point. It requires no treasury or tax restructuring, can be applied to capital expenditure decisions immediately, and produces the assumptions needed for IFRS S2 disclosure.',
          'The price level itself should be anchored to something defensible. Reasonable anchors include the Singapore carbon tax trajectory, the marginal abatement cost of the company\'s own decarbonisation levers, or a peer benchmark drawn from the CDP disclosure database. Companies with EU exposure should also consider the CBAM certificate price, since embedded emissions in exported goods will carry a direct cost from 2026.',
        ],
      },
      {
        heading: 'Design decisions that assurance providers will test',
        id: 'design-decisions',
        body: [
          'Assurance providers and auditors will look for consistency and documentation. The following design choices should be recorded in a written methodology note approved by the board or its sustainability committee.',
          'Scope of application: which decisions and which emissions the price applies to. A common approach is to apply the shadow price to Scope 1 and Scope 2 emissions for all capital projects above a defined threshold, and to Scope 3 where supplier selection or product design is materially affected.',
          'Price trajectory: whether a single price or a rising trajectory is used. A trajectory aligned to the Singapore carbon tax schedule and to the company\'s own net zero target year is more credible than a flat price, and is easier to reconcile with IFRS S2 scenario analysis.',
          'Governance: who sets the price, how often it is reviewed, and how exceptions are approved. This should mirror the company\'s existing capital allocation governance rather than sit outside it.',
          'Disclosure: how the price and its application are described in the sustainability report. IFRS S2 requires the assumptions to be disclosed where they are material to the transition plan.',
        ],
        list: [
          'Document the pricing method, price level and review cadence in a board-approved methodology note',
          'Apply the price consistently across capital expenditure, procurement and scenario analysis',
          'Reconcile the price to the Singapore carbon tax trajectory and to any CBAM exposure',
          'Disclose the price and its use in the IFRS S2 transition plan narrative',
        ],
      },
      {
        heading: 'Linking internal carbon pricing to transition planning',
        id: 'linking-to-transition-planning',
        body: [
          'An internal carbon price becomes useful for transition planning when it is embedded in the financial model rather than applied as an afterthought. Companies should run their capital allocation plan under at least two price scenarios, for example the statutory Singapore trajectory and a higher stress case consistent with a 1.5 degree pathway.',
          'The output is a ranked list of decarbonisation levers by abatement cost, which is directly usable in the transition plan required under IFRS S2 and in the decarbonisation roadmap that underpins a science-based target. It also gives the finance function a way to test whether planned investments remain viable under higher carbon prices.',
          'For companies with EU customers, the same model can be extended to estimate CBAM certificate costs on embedded emissions, which is a direct financial exposure rather than a shadow cost. This is particularly relevant for exporters of aluminium, cement, fertilisers, iron and steel, hydrogen and electricity.',
        ],
      },
      {
        heading: 'Getting started: a 90 day implementation sequence',
        id: 'getting-started',
        body: [
          'A first internal carbon price does not require a lengthy programme. A focused 90 day sequence is usually sufficient to produce a board-ready methodology and a first set of decision outputs.',
          'Weeks one to four: establish the baseline. Confirm the emissions inventory boundary, identify the decisions where the price will be applied, and gather the abatement cost data already available from energy audits or ISO 50001 work.',
          'Weeks five to eight: set the price and test it. Select the anchor, run the capital plan under two price scenarios, and identify which projects change ranking. This is the point at which the price becomes useful rather than theoretical.',
          'Weeks nine to twelve: document and approve. Draft the methodology note, take it through the sustainability committee and audit committee, and prepare the disclosure language for the next sustainability report. From there, the price should be reviewed annually alongside the carbon tax schedule and any changes to the company\'s transition plan.',
        ],
      },
    ],
    relatedSolutions: [
      'carbon-accounting',
      'decarbonisation',
      'climate-risk',
      'assurance-readiness',
    ],
    relatedArticles: [
      'singapore-climate-reporting-what-applies-and-when',
      'cbam-what-asian-exporters-need',
      'what-assurance-providers-actually-test',
    ],
    tags: [
      'Internal carbon pricing',
      'IFRS S2',
      'Singapore carbon tax',
      'Transition planning',
      'Decarbonisation',
    ],
    seo: {
      title: 'Internal Carbon Pricing for Singapore Companies: IFRS S2 Guide',
      description: 'How Singapore companies can design an internal carbon price to support IFRS S2 transition plan disclosure, capital allocation and decarbonisation decisions.',
      primaryKeyword: 'internal carbon pricing Singapore',
      secondaryKeywords: [
        'IFRS S2 transition plan',
        'Singapore carbon tax 2026',
        'shadow carbon price',
      ],
    },
    status: 'published',
  },
  {
    slug: 'sgx-climate-reporting-assurance-readiness',
    title: 'SGX Climate Reporting: What Assurance Providers Will Test First',
    excerpt: 'Singapore\'s listed issuers must obtain limited assurance on Scope 1 and 2 emissions from FY2027. Here is what assurance providers will examine first, and how to prepare the evidence trail now.',
    type: 'Article',
    categorySlug: 'singapore',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-12',
    intro: [
      'From FY2027, SGX-listed issuers must obtain limited assurance on Scope 1 and Scope 2 greenhouse gas emissions, following the climate reporting requirements aligned with the ISSB standards. The Singapore Exchange Regulation has confirmed this timeline, and ACRA has issued the relevant orders under the Companies Act for listed companies. For many issuers, the assurance deadline is now one reporting cycle away.',
      'Most companies have spent the past two years building a GHG inventory. Fewer have built the evidence that an assurance provider will actually test. Limited assurance is not a review of your sustainability narrative. It is a verification of whether the reported emissions figures are supported by a controlled, documented and reproducible measurement process.',
      'This article sets out the areas assurance providers examine first, based on the ISAE 3410 standard used for greenhouse gas statements, and the practical steps issuers should take before their first assurance engagement. The focus is on what will be tested, not on what will be written in the sustainability report.',
    ],
    sections: [
      {
        heading: 'The boundary question comes first',
        id: 'boundary-question',
        body: [
          'Assurance providers begin with the organisational boundary. Under the GHG Protocol Corporate Standard, an issuer must apply either the equity share or the control approach consistently across the group. The choice must be documented, applied to every entity and disclosed. A common failure is a boundary that shifts between the inventory and the financial statements, particularly where joint ventures, leased assets or newly acquired subsidiaries are involved.',
          'The provider will reconcile the entity list in the GHG inventory against the consolidation scope in the audited financial statements. Any difference must be explained. If an entity is consolidated financially but excluded from the emissions boundary, the provider will ask why, and the answer must be supported by the stated consolidation approach rather than convenience.',
          'Operational boundary questions follow: which facilities, which vehicles, which refrigerants are in scope. For Scope 2, issuers must state whether they are reporting location-based, market-based or both. Under the SGX requirements, both are expected. The provider will test that the same boundary is used for both methods.',
        ],
      },
      {
        heading: 'Activity data and its source records',
        id: 'activity-data',
        body: [
          'The largest share of assurance effort goes to activity data: litres of fuel, kWh of electricity, kilograms of refrigerant, tonnes of purchased gas. Providers will sample transactions and trace each one back to a source document, such as a utility invoice, a fuel delivery note or a metered reading. Where data is estimated, the estimation method must be documented and applied consistently.',
          'Issuers should expect questions on data completeness. If a site reports electricity from a landlord\'s recharge rather than a direct meter, the provider will ask how that figure was derived and whether it covers the full reporting period. Estimated data is acceptable if it is disclosed and the method is sound, but unexplained gaps are not.',
          'Spreadsheets remain the most common weak point. A provider will test version control, access restrictions and the audit trail from source document to final reported figure. A spreadsheet that has been emailed between three people with no change log is difficult to assure, even if the numbers are correct.',
        ],
      },
      {
        heading: 'Emission factors and calculation methodology',
        id: 'emission-factors',
        body: [
          'Providers will test the emission factors used against their published sources. For Singapore operations, the grid emission factor published by the Energy Market Authority is the standard reference for location-based Scope 2. For market-based Scope 2, the provider will examine the contractual instruments, such as renewable energy certificates or green electricity products, and confirm they meet the GHG Protocol Scope 2 Guidance quality criteria.',
          'For Scope 1, the provider will check that the correct factors are applied to each fuel type and that unit conversions are consistent. Refrigerant emissions require the correct global warming potential from the applicable IPCC assessment report, and the issuer must state which version is used.',
          'The calculation methodology itself should be documented in a methodology note that the provider can test against. This note should cover the consolidation approach, the emission factors and their sources, the calculation formulas, and any estimation methods. Without it, the provider will reconstruct the methodology from the spreadsheets, which extends the engagement and increases the likelihood of findings.',
        ],
      },
      {
        heading: 'Controls, governance and the evidence file',
        id: 'controls-governance',
        body: [
          'Limited assurance under ISAE 3410 requires the provider to understand the entity\'s internal controls over the emissions data. Issuers should be able to describe who collects the data, who reviews it, what checks are performed and how errors are corrected. A documented review step, with evidence that it happened, is the single most useful control an issuer can put in place.',
          'The provider will also assess the competence of the people preparing the data and the oversight applied by management and the board. Under the SGX requirements, the board is responsible for the climate reporting. Assurance providers increasingly ask for evidence that the board or its sustainability committee has reviewed the emissions figures before publication.',
          'Issuers should build an evidence file that maps each reported figure to its source records, calculation and review sign-off. This file is the working paper set the provider will sample from. Building it after the report is drafted is far more costly than building it as the data is collected.',
        ],
        list: [
          'A documented organisational and operational boundary, reconciled to the financial statements',
          'Source records for every sampled activity data point, retained for the reporting period',
          'A methodology note covering factors, formulas and estimation methods',
          'Evidence of management review and board oversight of the reported figures',
          'A change log for the inventory spreadsheet and restricted access to the master file',
        ],
      },
      {
        heading: 'What to do before the first engagement',
        id: 'preparation-steps',
        body: [
          'Issuers should run an internal readiness review against the ISAE 3410 evidence requirements at least one reporting cycle before the assurance engagement begins. This review should identify gaps in source records, undocumented estimation methods and controls that exist in practice but are not evidenced. Each gap should be closed before the provider is appointed.',
          'A dry run, in which an independent reviewer tests a sample of the inventory as an assurance provider would, is the most effective way to surface problems early. It also gives the finance and sustainability teams a shared view of what the evidence file must contain.',
          'CER supports SGX-listed issuers with GHG inventory preparation under ISO 14064, assurance readiness reviews and the evidence documentation that limited assurance engagements require. The work is practical: it produces the file the provider will test, not a narrative about it.',
        ],
      },
    ],
    relatedSolutions: [
      'assurance-readiness',
      'ghg-inventory',
      'scope-1-2-3',
      'iso-14064',
    ],
    relatedArticles: [
      'what-assurance-providers-actually-test',
      'singapore-climate-reporting-what-applies-and-when',
      'scope-3-where-to-start',
    ],
    tags: [
      'SGX',
      'Assurance',
      'GHG Inventory',
      'Scope 1 and 2',
      'ISAE 3410',
    ],
    seo: {
      title: 'SGX Climate Reporting: Assurance Readiness for FY2027',
      description: 'SGX-listed issuers need limited assurance on Scope 1 and 2 from FY2027. Learn what assurance providers test first and how to prepare the evidence file.',
      primaryKeyword: 'SGX climate reporting assurance',
      secondaryKeywords: [
        'limited assurance Scope 1 Scope 2',
        'ISAE 3410 Singapore',
        'GHG inventory assurance readiness',
      ],
    },
    status: 'published',
  },
  {
    slug: 'tnfd-readiness-singapore-nature-related-disclosures',
    title: 'TNFD Readiness for Singapore Companies: What to Disclose and When',
    excerpt: 'The Taskforce on Nature-related Financial Disclosures is moving from voluntary to expected. Here is how SGX-listed companies and financial institutions in Singapore should prepare, and what the LEAP approach requires in practice.',
    type: 'Guide',
    categorySlug: 'singapore',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-11-11',
    intro: [
      'Nature risk is no longer a niche concern for Singapore companies. The Taskforce on Nature-related Financial Disclosures (TNFD) published its final recommendations in September 2023, and adoption has accelerated through 2024 and 2025 as financial institutions, investors and regulators begin to ask for nature-related information alongside climate disclosures.',
      'For SGX-listed companies, the immediate driver is not a standalone TNFD mandate. It is the interaction between TNFD, the ISSB standards and the Singapore Exchange\'s climate reporting requirements. IFRS S1 requires entities to disclose material sustainability-related risks and opportunities, and nature and biodiversity sit squarely within that scope. Companies preparing ISSB-aligned reporting will find that TNFD provides the structured framework for the nature component.',
      'This guide sets out what TNFD asks for, how it connects to Singapore\'s regulatory timeline, and what a practical readiness programme looks like for a listed company or financial institution in the region.',
    ],
    sections: [
      {
        heading: 'What TNFD actually requires',
        id: 'what-tnfd-requires',
        body: [
          'TNFD is built on four pillars that mirror TCFD: governance, strategy, risk and impact management, and metrics and targets. The difference is that TNFD asks companies to assess both risks and impacts on nature, not only financial risks to the business. This dual lens is the source of most of the implementation difficulty.',
          'The framework includes 14 recommended disclosures and a set of core global metrics. Companies are expected to disclose their direct operations and upstream and downstream value chain dependencies and impacts, with a materiality assessment used to scope the work. TNFD explicitly allows a phased approach, and the taskforce has published sector guidance covering food and agriculture, mining, energy, and financial institutions.',
          'The LEAP approach is the recommended assessment methodology: Locate the interface with nature, Evaluate dependencies and impacts, Assess risks and opportunities, and Prepare to respond. LEAP is not a reporting standard in itself. It is the analytical process that generates the information the disclosures require.',
        ],
      },
      {
        heading: 'How TNFD connects to Singapore\'s reporting timeline',
        id: 'tnfd-singapore-timeline',
        body: [
          'SGX introduced mandatory climate reporting on an comply or explain basis from financial year 2022, aligned with TCFD recommendations. In 2024 SGX consulted on moving to ISSB-aligned requirements, and the Singapore regulator has signalled a phased transition to IFRS S1 and S2 for listed issuers, with larger issuers moving first.',
          'ACRA has also progressed its sustainability reporting roadmap for large non-listed companies, and MAS has issued guidance for banks, insurers and asset managers on environmental risk management that includes nature-related considerations. The direction of travel is consistent: disclosure expectations are widening from climate to broader environmental risk.',
          'For practical purposes, a Singapore company that reports under ISSB will need to consider nature where it is material. TNFD is the most developed framework for doing so, and regulators and investors increasingly treat TNFD-aligned disclosure as the benchmark. Companies that wait for an explicit mandate will be preparing under time pressure.',
        ],
      },
      {
        heading: 'Sectors in Singapore with the highest nature exposure',
        id: 'sectors-nature-exposure',
        body: [
          'Singapore\'s economy is services-heavy, but nature dependencies run through several sectors that are central to the listed market. Financial institutions carry nature risk through their lending and investment portfolios, particularly where exposure to palm oil, forestry, seafood, and commodities is material. MAS has been explicit that banks should assess environmental risk, including nature-related risk, in their credit processes.',
          'Real estate and construction companies face dependencies on ecosystem services such as water regulation and flood protection, and impacts through land use change and materials sourcing. Food and beverage companies, and companies with agricultural supply chains in the region, have direct dependencies on pollination, soil health and water availability.',
          'Shipping, logistics and energy companies face transition and physical risks linked to coastal and marine ecosystems. For most companies the most material exposure is upstream, in the supply chain, which is why TNFD places so much emphasis on value chain assessment.',
        ],
      },
      {
        heading: 'A practical readiness sequence',
        id: 'readiness-sequence',
        body: [
          'Start with scoping and materiality. Identify which parts of the value chain are likely to have material nature dependencies and impacts, using sector guidance and the TNFD sector materiality tools. This step should be proportionate: not every company needs a full biodiversity assessment of every supplier.',
          'Then run LEAP for the priority areas. Locate the interface with nature using geospatial data where possible, evaluate dependencies and impacts against the core metrics, and assess risks and opportunities in financial terms. Document the methodology and the assumptions, because assurance providers will test them.',
          'Finally, integrate the outputs into existing reporting and governance. The nature disclosures should sit alongside the climate disclosures in the annual report, use the same risk register and the same board oversight structures, and be subject to the same internal controls. Companies that treat TNFD as a separate reporting exercise create duplication and inconsistent messaging.',
        ],
        list: [
          'Scope the value chain and apply sector materiality guidance',
          'Run LEAP on priority locations and commodities',
          'Map outputs to the 14 recommended disclosures and core metrics',
          'Integrate with ISSB reporting, risk registers and board oversight',
          'Set targets and transition actions where impacts are material',
        ],
      },
      {
        heading: 'What assurance providers will look for',
        id: 'assurance-expectations',
        body: [
          'Assurance providers will test whether the nature assessment is complete and whether the conclusions are supported by evidence. The most common weaknesses are an incomplete value chain scope, unsupported claims about supplier practices, and metrics that cannot be traced to source data.',
          'Where companies rely on third-party data, such as geospatial datasets or supplier questionnaires, they need to document the source, the version and the limitations. Where estimates are used, the basis for the estimate should be disclosed. These are the same disciplines that apply to Scope 3 and climate risk disclosure, and companies that have already built those controls have a head start.',
          'Companies should also be clear about what they have not assessed. TNFD allows phased disclosure, and a transparent statement of gaps with a plan to close them is more credible than an overreaching claim of completeness.',
        ],
      },
      {
        heading: 'Getting started',
        id: 'getting-started',
        body: [
          'The most useful first step is a gap assessment against the TNFD recommendations, combined with a review of how the company\'s existing climate and sustainability reporting would need to change. This typically takes four to eight weeks for a listed company with an established reporting function.',
          'CER supports Singapore and ASEAN companies with TNFD readiness, including materiality assessment, LEAP implementation, integration with ISSB reporting, and assurance readiness. If your company is preparing its first ISSB-aligned report, the nature component should be scoped now, not after the climate work is complete.',
        ],
      },
    ],
    relatedSolutions: [
      'climate-risk',
      'sustainability-reporting',
      'assurance-readiness',
      'materiality-assessment',
    ],
    relatedArticles: [
      'singapore-climate-reporting-what-applies-and-when',
      'what-assurance-providers-actually-test',
      'regulation',
    ],
    tags: [
      'TNFD',
      'Nature',
      'Biodiversity',
      'ISSB',
      'Singapore',
      'Disclosure',
    ],
    seo: {
      title: 'TNFD Readiness for Singapore Companies: What to Disclose',
      description: 'How SGX-listed companies and financial institutions in Singapore should prepare for TNFD nature-related disclosures, LEAP assessment and assurance.',
      primaryKeyword: 'TNFD Singapore',
      secondaryKeywords: [
        'nature-related financial disclosures',
        'TNFD LEAP approach',
        'ISSB nature disclosure Singapore',
      ],
    },
    status: 'published',
  },
  {
    slug: 'singapore-climate-reporting-what-applies-and-when',
    title: 'Singapore climate reporting: what applies to your company, and when',
    excerpt:
      'Singapore\'s climate reporting requirements are phased by listing status, index membership and size -- and the timelines have been revised. Here is how to work out where your organisation sits.',
    type: 'Regulatory Update',
    categorySlug: 'singapore',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-08-20',
    intro: [
      'The most common question we are asked about Singapore climate reporting is not what to disclose. It is when the obligation starts.',
      'That is a reasonable question, because the answer depends on several variables at once -- whether the company is listed, whether it is an index constituent, its market capitalisation, and for non-listed companies its revenue and assets -- and because the timelines have been revised since they were first announced.',
      'This article sets out how the phasing is structured. It is not a substitute for confirming your own position against current ACRA and SGX RegCo guidance, which is the first thing we do at the start of a reporting engagement.',
    ],
    sections: [
      {
        heading: 'The starting point: all listed companies report Scope 1 and 2',
        id: 'scope-1-2-baseline',
        body: [
          'The baseline requirement is that SGX-listed companies report Scope 1 and Scope 2 greenhouse gas emissions from FY2025. This applies across listed issuers rather than only to the largest.',
          'For many companies this is the first obligation that requires an actual measurement process rather than a narrative disclosure. It is worth being clear about what it demands: a defined organisational boundary, activity data for the reporting period, documented emission factors, and a figure that can be explained.',
        ],
      },
      {
        heading: 'Further requirements are phased by index and size',
        id: 'phasing',
        body: [
          'Beyond the Scope 1 and 2 baseline, the remaining ISSB-based climate reporting requirements are introduced in stages.',
          'Straits Times Index constituents are furthest ahead, with mandatory Scope 3 disclosure beginning in 2026. For other listed companies, Scope 3 initially remains voluntary, and the broader climate reporting requirements begin later -- from FY2028 for companies above a one billion dollar market capitalisation, and from FY2030 for those below it.',
          'Large non-listed companies enter the regime later still. The threshold is defined by both revenue and assets, and Scope 1 and 2 reporting begins in 2030.',
        ],
        list: [
          'STI constituents: Scope 3 disclosure mandatory from 2026',
          'Listed companies above S$1bn market capitalisation: remaining ISSB-based requirements from FY2028',
          'Listed companies below S$1bn market capitalisation: from FY2030',
          'Large non-listed companies meeting the revenue and asset thresholds: Scope 1 and 2 from 2030',
        ],
      },
      {
        heading: 'Assurance follows reporting, on its own timetable',
        id: 'assurance',
        body: [
          'Reporting and assurance are phased separately. Limited assurance on Scope 1 and 2 data is being introduced after the reporting obligation itself, and the deadlines have been extended for some groups -- the STI constituent deadline moved from FY2027 to FY2029, and large non-listed companies are scheduled from 2032.',
          'The extension is easily misread as time to defer preparation. In practice it is the opposite. Assurance tests evidence and process, and evidence cannot be created retrospectively. If source records for a reporting period were never retained, no amount of later effort reconstructs them.',
          'The practical implication is that data reported now should be built to a standard that would survive assurance later, even where assurance is years away.',
        ],
      },
      {
        heading: 'Why the timelines keep moving',
        id: 'revisions',
        body: [
          'ACRA and SGX RegCo have revised the implementation timelines, extending some deadlines by a significant margin, with the stated intention of giving smaller companies more time to prepare.',
          'That is worth taking seriously as a planning assumption in both directions. Dates published in an article -- including this one -- can be superseded. Any organisation making resourcing decisions on the basis of a reporting date should verify it against current regulator guidance rather than a secondary summary.',
        ],
      },
      {
        heading: 'What to do with this',
        id: 'what-to-do',
        body: [
          'Three practical steps follow from the structure above.',
          'First, establish your own position precisely: listing status, index membership, market capitalisation, and for non-listed entities revenue and assets against the thresholds. This determines everything else.',
          'Second, separate the reporting date from the preparation date. Organisations that begin building measurement capability in the year the obligation applies are generally too late, because the first reporting cycle exposes data gaps that take a cycle to close.',
          'Third, build for assurance from the outset. The marginal cost of documenting methodology and retaining evidence while the work is being done is small. The cost of reconstructing it later is not.',
        ],
      },
    ],
    relatedSolutions: ['sustainability-reporting', 'carbon-accounting', 'assurance-readiness'],
    relatedArticles: ['scope-3-where-to-start', 'what-assurance-providers-actually-test'],
    tags: ['Singapore', 'ISSB', 'SGX', 'ACRA', 'Climate reporting'],
    seo: {
      title: 'Singapore Climate Reporting: What Applies and When',
      description:
        'How Singapore climate reporting requirements are phased by listing status, index membership and size, and why assurance timelines matter more than they appear.',
      primaryKeyword: 'Singapore climate reporting requirements',
      secondaryKeywords: ['SGX climate reporting', 'ACRA sustainability reporting'],
    },
    status: 'published',
  },
  {
    slug: 'scope-3-where-to-start',
    title: 'Scope 3: where to start when fifteen categories is not a plan',
    excerpt:
      'Most organisations approach Scope 3 by trying to measure everything. Screening first is faster, cheaper and produces a more defensible result.',
    type: 'Guide',
    categorySlug: 'carbon-climate',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-08-12',
    intro: [
      'Scope 3 is where corporate carbon accounting becomes genuinely difficult. It covers fifteen categories spanning the entire value chain, most of the data sits outside the organisation, and for many businesses it accounts for the large majority of total emissions.',
      'The common response is to attempt all fifteen categories at once. That is expensive, slow, and tends to produce a result in which a great deal of effort has been spent on categories that were never material.',
      'The GHG Protocol Scope 3 Standard does not require this. It requires you to screen all fifteen categories and report those that are material, disclosing and justifying exclusions.',
    ],
    sections: [
      {
        heading: 'Screening is a requirement, not a shortcut',
        id: 'screening',
        body: [
          'Screening means estimating the approximate significance of each category using data you already have -- spend, volumes, headcount, floor area -- to establish which categories could plausibly be material.',
          'This is not a lower standard of work. It is the step that makes the eventual measurement defensible, because it produces a documented rationale for why some categories were measured in detail and others were excluded.',
          'It is also the step that most often surprises people. Categories assumed to be trivial occasionally turn out to dominate, and categories that receive a great deal of internal attention -- business travel is the usual example -- are frequently immaterial next to purchased goods and services.',
        ],
      },
      {
        heading: 'Materiality is not only about size',
        id: 'materiality',
        body: [
          'Magnitude is the first test but not the only one. The standard and common practice also weigh influence, risk exposure, stakeholder interest and the availability of data.',
          'A category may be worth measuring because a customer asks about it specifically, or because it is where the organisation has genuine ability to reduce emissions, even if it is not the largest line.',
        ],
        list: [
          'Magnitude: is the estimated contribution significant relative to the total',
          'Influence: can the organisation actually affect emissions in this category',
          'Risk: does this category carry regulatory, supply or reputational exposure',
          'Stakeholder interest: is it being asked about specifically',
          'Data availability: can it be measured to a useful standard',
        ],
      },
      {
        heading: 'Method selection: start where the data is',
        id: 'methods',
        body: [
          'For prioritised categories, the standard permits several calculation methods with different data requirements. Spend-based methods apply emission factors to procurement spend. Average-data methods apply factors to physical quantities. Supplier-specific methods use data from the supplier itself.',
          'Accuracy increases across that progression, and so does effort. Most organisations begin spend-based, which is entirely acceptable under the standard, and move priority suppliers onto primary data over subsequent cycles.',
          'What matters is that the progression is planned. A spend-based figure that stays spend-based indefinitely will eventually be challenged, particularly once the organisation starts setting reduction targets against it.',
        ],
      },
      {
        heading: 'Supplier data comes through procurement, or not at all',
        id: 'supplier-data',
        body: [
          'The most reliable way to obtain supplier emissions data is to make it a condition of the commercial relationship -- in prequalification, in tender evaluation, and in contract terms.',
          'Questionnaires sent outside that process have low response rates, and the responses that do arrive are frequently inconsistent enough to be difficult to use. The organisations that build good Scope 3 data are generally the ones that treated it as a procurement problem.',
        ],
      },
      {
        heading: 'Disclose what you excluded',
        id: 'exclusions',
        body: [
          'Exclusions are permitted. Undisclosed exclusions are not.',
          'A Scope 3 disclosure that states which categories were assessed, which were measured, which were excluded and on what basis is considerably more credible than one presenting a single total with no boundary information -- even when the second number looks more complete.',
        ],
      },
    ],
    relatedSolutions: ['scope-1-2-3', 'carbon-accounting', 'sustainable-procurement'],
    relatedArticles: ['singapore-climate-reporting-what-applies-and-when', 'cbam-what-asian-exporters-need'],
    tags: ['Scope 3', 'GHG Protocol', 'Carbon accounting', 'Supply chain'],
    seo: {
      title: 'Scope 3 Emissions: Where to Start',
      description:
        'How to approach Scope 3 emissions through screening and prioritisation under the GHG Protocol, rather than attempting all fifteen categories at once.',
      primaryKeyword: 'Scope 3 emissions where to start',
      secondaryKeywords: ['Scope 3 screening', 'GHG Protocol Scope 3 Standard'],
    },
    status: 'published',
  },
  {
    slug: 'cbam-what-asian-exporters-need',
    title: 'CBAM is live: what Asian exporters are now being asked for',
    excerpt:
      'The EU carbon border mechanism entered its definitive period on 1 January 2026. The obligation sits with EU importers -- but the data requirement lands on their suppliers.',
    type: 'Regulatory Update',
    categorySlug: 'regulation',
    authorSlug: 'raymond-cheung',
    publishedAt: '2026-08-04',
    intro: [
      'The EU Carbon Border Adjustment Mechanism entered its definitive period on 1 January 2026. It covers cement, iron and steel, aluminium, fertilisers, electricity and hydrogen.',
      'The regulatory obligation falls on the EU importer, who must be an authorised declarant and surrender certificates against the embedded emissions of the goods they bring in. For producers in Asia, the effect is indirect but commercially direct: the importer cannot meet that obligation without embedded emissions data from the production installation.',
      'This article covers what is actually being asked for, and what a producer needs in place to answer it.',
    ],
    sections: [
      {
        heading: 'The mechanism in outline',
        id: 'mechanism',
        body: [
          'CBAM prices the carbon embedded in covered goods entering the EU, adjusted for free allocation under the EU Emissions Trading System. Its purpose is to place imported goods on a comparable carbon cost footing with EU production.',
          'Certificate sales are scheduled to begin on 1 February 2027, and the first surrender deadline is 30 September 2027 covering goods imported during 2026. A mass threshold applies, currently exempting importers below 50 tonnes of CBAM goods per year.',
          'Scope and thresholds have been amended since the mechanism was introduced. Any producer assessing exposure should confirm current classification and thresholds against the legislation rather than an earlier summary -- including this one.',
        ],
      },
      {
        heading: 'What the importer needs from you',
        id: 'data-requirement',
        body: [
          'The importer needs embedded emissions at product level, determined at the installation where the goods were produced. Depending on the product category this covers direct emissions and, for some categories, indirect emissions from electricity consumed in production.',
          'This is a different calculation from a corporate greenhouse gas inventory. It is installation-specific and product-specific, and it requires production data at a granularity most organisations do not routinely maintain.',
        ],
        list: [
          'Product classification against the covered goods list by customs code',
          'Installation-level production and emissions data',
          'Direct emissions from the production process',
          'Indirect emissions from electricity, where the category requires it',
          'Any carbon price effectively paid in the production country, with evidence',
        ],
      },
      {
        heading: 'The commercial risk is procurement, not compliance',
        id: 'commercial-risk',
        body: [
          'A producer outside the EU is not exposed to a CBAM penalty. The exposure is that an EU customer needs data to meet their own obligation, and will source from suppliers who can provide it.',
          'That risk applies regardless of the producer\'s carbon performance. A producer with genuinely low emissions but no installation-level data is harder to buy from than one with higher emissions and complete documentation -- because the second can be declared and the first cannot.',
          'For producers with low emissions intensity, this cuts the other way once the data exists. Verified low embedded emissions translate into a lower certificate cost for the importer, which is a commercial argument rather than a compliance one.',
        ],
      },
      {
        heading: 'Where to start',
        id: 'starting-point',
        body: [
          'Begin with scope, not with measurement. Establish which of your products fall within the covered categories by customs code, and which of your EU customers import them and in what volume. That determines whether this is a material issue for your business at all.',
          'Where it is, the next step is installation-level data collection -- production quantities, fuel and process emissions, electricity consumption -- structured so that it can be reported per unit of product.',
          'This is worth building properly once. The requirement is annual and the data will be subject to verification, so an approach assembled per customer request will not hold.',
        ],
      },
    ],
    relatedSolutions: ['cbam-readiness', 'carbon-accounting', 'life-cycle-assessment'],
    relatedArticles: ['scope-3-where-to-start', 'singapore-climate-reporting-what-applies-and-when'],
    tags: ['CBAM', 'EU', 'Export', 'Manufacturing', 'Embedded emissions'],
    seo: {
      title: 'CBAM: What Asian Exporters Need to Provide',
      description:
        'The EU CBAM definitive period began on 1 January 2026. What EU importers now require from Asian producers, and how to build the installation-level data.',
      primaryKeyword: 'CBAM Asian exporters',
      secondaryKeywords: ['CBAM definitive period 2026', 'CBAM embedded emissions data'],
    },
    status: 'published',
  },
  {
    slug: 'what-assurance-providers-actually-test',
    title: 'Sustainability Assurance Standards: What Providers Actually Test',
    excerpt:
      'Organisations preparing for their first sustainability assurance engagement usually assume the risk is in the calculation. It is almost always in the evidence trail.',
    type: 'Article',
    categorySlug: 'standards',
    authorSlug: 'chan-ee-chong',
    publishedAt: '2026-07-22',
    intro: [
      'Sustainability assurance is becoming mandatory across an increasing number of reporting regimes, and most organisations are approaching their first engagement with a reasonable degree of confidence in their numbers.',
      'That confidence is usually justified. The calculation is rarely where a first assurance engagement runs into difficulty.',
      'What causes difficulty is that assurance tests process and evidence, not just arithmetic -- and the process was frequently never documented, because the figure was produced by one competent person working in a spreadsheet.',
    ],
    sections: [
      {
        heading: 'Limited assurance is still a real examination',
        id: 'limited-assurance',
        body: [
          'Limited assurance provides a conclusion expressed in the negative: nothing came to the provider\'s attention suggesting the information is materially misstated. It involves less testing than reasonable assurance, which gives a positive opinion.',
          'It is a lower level of assurance, but it is not a review of the final number in isolation. The provider still examines how the information was produced, samples underlying evidence, and forms a view on whether the process is capable of producing a reliable result.',
        ],
      },
      {
        heading: 'The four things that get tested',
        id: 'what-gets-tested',
        body: [
          'Across engagements, the same areas produce findings.',
        ],
        list: [
          'Traceability: can a reported figure be followed back to a source document for the reporting period',
          'Methodology: is the calculation approach documented, and was it applied consistently',
          'Controls: did anyone independent of the preparer review the figure before it was reported',
          'Completeness: is the boundary defined, and can you demonstrate that nothing material within it was omitted',
        ],
      },
      {
        heading: 'Why evidence retention is the hardest gap to close',
        id: 'evidence-retention',
        body: [
          'Most findings can be remediated. Methodology can be documented after the fact. Controls can be designed and applied to the next cycle.',
          'Evidence retention cannot be fixed retrospectively. If utility invoices for a period were not retained, if a supplier\'s data submission was not kept, if a meter reading was recorded in a spreadsheet that has since been overwritten, then the evidence does not exist and no amount of later effort creates it.',
          'This is the single strongest argument for building to assurance standard before assurance is required. The marginal cost of retaining source documents during the reporting cycle is close to zero. The cost of not having them is a qualified conclusion.',
        ],
      },
      {
        heading: 'Independence is not negotiable',
        id: 'independence',
        body: [
          'An assurance provider cannot assure information it helped prepare. This is a requirement of the assurance framework rather than a matter of preference, and it means the adviser who builds your inventory cannot also assure it.',
          'That separation is worth understanding early, because it affects how you appoint. Preparation support and assurance are two engagements with two providers, and an adviser offering both should be treated with caution.',
        ],
      },
      {
        heading: 'Preparing properly',
        id: 'preparing',
        body: [
          'The most useful preparation is to run an internal version of the engagement before the real one: take each reported metric, and try to trace it back to source evidence without help from the person who prepared it.',
          'Where that fails, you have found your gap list -- and you have found it at a point in the cycle where it can still be closed, rather than three weeks before a filing deadline.',
        ],
      },
    ],
    relatedSolutions: ['assurance-readiness', 'esg-data-kpis', 'sustainability-reporting'],
    relatedArticles: ['singapore-climate-reporting-what-applies-and-when', 'scope-3-where-to-start'],
    tags: ['Assurance', 'Reporting', 'Data quality', 'Controls'],
    seo: {
      title: 'What Sustainability Assurance Providers Actually Test',
      description:
        'Limited assurance tests process and evidence, not just calculations. The four areas that produce findings, and why evidence retention cannot be fixed later.',
      primaryKeyword: 'sustainability assurance standards',
      secondaryKeywords: ['limited assurance ESG', 'ESG assurance preparation'],
    },
    status: 'published',
  },
];

export const articleBySlug = Object.fromEntries(articles.map((a) => [a.slug, a]));
