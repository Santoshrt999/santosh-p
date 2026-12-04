/**
 * Every word on the page lives here. scripts/render.mjs writes it into
 * index.html (so the page reads with JavaScript off). Nothing else states copy.
 *
 * Rules for editing
 *   - Facts come from the resume, from Santosh directly, or from the public
 *     GitHub repos. Each sheet lists its resume phrases in `facts`
 *     (tests/content.spec.js checks each against the resume text), and its
 *     GitHub-sourced claims in `fromGitHub` (checked by hand against the READMEs).
 *     A fact nobody has given yet is written 'TODO(santosh): …' and shows as a marked gap.
 *   - Pictures hold only synthetic samples. Never name the firm's internal systems:
 *     say "the firm's in-house rates trading platform".
 *
 * After editing: `npm run render` (start.sh does it for you).
 */

export const site = {
  name: 'Santosh Goteti',
  pageTitle: 'Santosh Goteti · Senior Java Engineer',
  description:
    'Santosh Goteti, Senior Java Engineer: ten years of Java in banking across trading, fraud and disputes. Concurrency specialist, now building with Claude Code.',
  themeLabel: { toLight: 'Switch to light theme', toDark: 'Switch to dark theme' },
  skip: 'Skip to the work',
  synthetic: 'Code, messages and identifiers in the pictures are illustrative samples, not production data.',
  url: 'https://santoshgoteti.pages.dev/',
  shareImage: 'assets/img/share.jpg',
  shareAlt: 'Santosh Goteti, Senior Java Engineer: I build Java systems that banks can’t afford to get wrong.',
  jobTitle: 'Senior Java Engineer',
  employer: 'Barclays',
};

export const links = [
  { id: 'email', label: 'Email', href: 'mailto:gsr.teja@gmail.com', text: 'gsr.teja@gmail.com' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/santoshgoteti/', text: 'linkedin.com/in/santoshgoteti' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/Santoshrt999', text: 'github.com/Santoshrt999' },
  { id: 'devto', label: 'dev.to', href: 'https://dev.to/santosh_ravitejagoteti_', text: 'dev.to/santosh_ravitejagoteti_' },
];

/**
 * The faint field behind the headline: synthetic raw FIX messages and Java,
 * interleaved. The lines listed in `fieldGlow` glow green; they sit in the
 * top rows so they never run behind the headline.
 */
export const field = [
  '8=FIX.4.4|9=178|35=AE|571=DEMO-TR-0412|11=DEMO-0412|54=2|58=SYNTHETIC',
  '8=FIX.4.4|35=AE|571=DEMO-TR-0001|11=DEMO-0001|55=DEMO-USD-IRS-10Y|54=1|38=10000000',
  'Map<String, Worker> lanes = new ConcurrentHashMap<>();  // one key, one thread, in order',
  '35=AK|664=DEMO-CF-0388|11=DEMO-0388|58=SYNTHETIC',
  'executor.submit(() -> book(event));',
  '0a 09 44 45 4d 4f 2d 30 34 31 32 12 07 43 4f 4e 46 49 52 4d',
  '@Transactional(readOnly = true)',
  '55=DEMO-EUR-IRS-5Y|38=25000000|54=1|58=SYNTHETIC',
  'synchronized (lock) { state = state.next(msg); }',
  'SELECT case_id, status FROM dispute_case WHERE status = \'OPEN\';',
  '35=AE|571=DEMO-TR-0207|11=DEMO-0207|54=1',
  'record Trade(String id, BigDecimal notional) {}',
  'CompletableFuture.supplyAsync(this::checkEligibility)',
  '8=FIX.4.4|35=AK|11=DEMO-0119|58=SYNTHETIC',
  'Thread.ofVirtual().start(task);',
  'IntegrationFlow.from("trades.in").handle(capture)',
  '55=DEMO-USD-ZCIS-7Y|38=15000000|54=2',
  'ThreadLocal<Headers> HEADERS = new ThreadLocal<>();',
  '35=AE|571=DEMO-TR-0733|11=DEMO-0733|58=SYNTHETIC',
  'jobLauncher.run(chargebackJob, params);',
  '@SpringBootApplication public class Disputes {}',
  '8=FIX.4.4|35=AE|11=DEMO-0560|54=1|38=5000000',
];
export const fieldGlow = [1, 2];

export const hero = {
  title: 'I build Java systems that banks can’t afford to get wrong.',
  sign: ['Santosh Goteti', 'Senior Java Engineer', 'AVP, Barclays'],
  summary:
    '10 years of Java in investment banking: trading, fraud and disputes. Concurrency is my specialty. Building with Claude Code is what I’m doing next.',
  scroll: 'Scroll through the work',
  /** Buttons under the summary: ids from `links`, the first is the main one. */
  cta: [
    { link: 'email', label: 'Email me' },
    { link: 'linkedin', label: 'LinkedIn' },
    { link: 'github', label: 'GitHub' },
  ],
  facts: ['10 years building and supporting mission-critical systems in investment banking', 'Assistant Vice President (AVP), Barclays Bank'],
};

export const who = {
  id: 'who',
  name: 'Who',
  title: 'Ten years of Java, most of it where mistakes cost money.',
  lines: [
    'At Barclays since 2018: fraud and identity verification, then digital disputes, then AVP on front-office rates trading technology since October 2021.',
    'Spring Boot microservices, event-driven messaging, batch, SQL, and legacy Java.',
    'Low-latency trade booking and reconciliation on Spring Integration, Drools and Solace MQ, where concurrency, Spring bean registration and thread affinity matter as much as the business logic.',
    'MS in Applied Computer Science, Northwest Missouri State University, GPA 3.8.',
  ],
  team: 'Line management of graduates and interns, mentoring, code reviews on complex Java changes, and on-call ownership.',
  photoAlt: 'Santosh Goteti',
  fromSantosh: ['legacy Java and Spring bean registration', 'concurrency correctness, bean registration and thread-affinity matter as much as business logic'],
  facts: [
    'trade capture and booking for fixed income and interest rate derivatives',
    'low-latency, event-driven platform built on Spring Integration, Drools and Solace MQ',
    'Designed and built the trade reconciliation solution',
    'strict thread-affinity guarantees',
    'Software Engineer, Barclays Bank',
    'April 2018',
    'Fraud Identification & Verification',
    'Digital Disputes',
    'October 2021',
    'front-office rates trading technology',
    'Master of Science in Applied Computer Science',
    'Northwest Missouri State University',
    'GPA 3.8',
    'line management responsibility for graduates and interns',
    'mentored junior engineers',
    'code reviews on complex Java changes',
    'on-call support',
  ],
};

/**
 * The work, one sheet each. `ground` picks the colour (tokens.css),
 * `picture.type` picks the drawing (render.mjs), `layout: 'flip'` puts the
 * picture on the left in a wide window.
 */
export const work = [
  {
    id: 'trading',
    numeral: '01',
    name: 'Trading',
    when: 'Barclays · AVP · 2021 – now',
    title: 'Booking bonds and swaps on a low-latency trading platform.',
    body: [
      'On front-office rates technology I plan, design and deliver bond and swap booking flows on the firm’s in-house rates trading platform: event-driven Java on Spring Integration, Drools and Solace MQ, processing FIX and protobuf trade events.',
      'Before that, on the trade capture workflow, I delivered the backend changes for the industry-wide LIBOR-to-RFR transition across the trade lifecycle.',
    ],
    stack: ['Java', 'Spring Integration', 'Drools', 'Solace MQ', 'FIX', 'Protobuf', 'Spring Boot'],
    caption: 'Fixed income across EUREX, CME, ICE and MTS; IRS, vanilla swaps and zero-coupon inflation swaps.',
    picture: {
      type: 'pipeline',
      venues: ['EUREX', 'CME', 'ICE', 'MTS'],
      topic: 'Solace topic',
      stages: ['Capture', 'Enrichment', 'Booking'],
      lifecycle: ['Submit', 'Approve', 'Amend', 'Load', 'Fallback'],
      badge: 'LIBOR → RFR',
    },
    facts: [
      'Planned, designed and delivered Bond and Swap trade booking flows',
      'latency-sensitive rates trading platform',
      'Spring Integration, Drools and Solace MQ',
      'FIX protocol and protobuf trade events',
      'LIBOR-to-RFR',
      'EUREX, CME, ICE, MTS',
      'IRS, vanilla swaps, and zero-coupon inflation swaps',
      'submit, approve, amend, load, and fallback',
    ],
  },
  {
    id: 'redesign',
    numeral: '02',
    name: 'Trade booking redesign',
    layout: 'flip',
    when: 'Barclays · in progress',
    title: 'Redesigning trade booking so the very first message books the trade to risk directly.',
    body: [
      'Today the two messages for a trade have to meet on the same worker thread before it can book. In the redesign, the very first message books the trade to risk directly and is saved to an in-memory cache backed by Redis; when the second arrives it finds the first there, knows it is the second, and is used to reconcile the trade and amend it with the additional details it carries.',
      'My part: architecting it and writing the hands-on, production-grade code, along with problem framing, UAT regression cycles and prioritization with business stakeholders.',
    ],
    stack: ['Java', 'Architecture', 'In-memory cache', 'Redis', 'UAT', 'Stakeholders'],
    caption: 'Risk sees the trade on the first message; the second only reconciles and enriches it.',
    picture: {
      type: 'single',
      before: 'Today',
      after: 'Redesign',
      message: 'Message',
      wait: 'Pair · wait',
      first: 'Message 1',
      second: 'Message 2',
      cache: 'Cache',
      cacheSub: 'in-memory · Redis',
      store: 'store',
      lookup: 'found 1st',
      book: 'Booked',
      risk: 'Booked to risk',
      paired: 'Reconcile · amend',
    },
    facts: [
      'In-house trade booking redesign',
      'problem framing, UAT regression cycles, and cross-functional prioritization with business stakeholders',
    ],
    fromSantosh: ['architecting and hands-on production code on the redesign', 'first message books to risk directly and is cached in-memory and in Redis; the second finds it, reconciles, and amends the trade with additional details'],
  },
  {
    id: 'threading',
    numeral: '03',
    name: 'Threading',
    when: 'My specialty',
    title: 'When two threads disagree, I find out why.',
    body: [
      'A production race condition sent the two halves of a trade to different worker threads: the routing key was read one way from byte arrays, another from Strings, another from raw FIX. I found the root cause, made the extraction consistent, and wrote a basis-path test suite plus concurrency tests across unit, integration and jcstress.',
      'The rule I design to: one key, one thread, so state changes happen in order. It’s been my thing since my first Java repos on concurrent collections and synchronization.',
    ],
    stack: ['Java concurrency', 'Thread affinity', 'jcstress', 'ThreadLocal', 'Basis-path testing'],
    caption: 'Same key, same thread, whichever way the message arrives.',
    picture: {
      type: 'threads',
      inputs: ['byte[]', 'String', 'raw FIX'],
      fn: 'extractKey()',
      key: 'DEMO-0001',
      halves: ['Message 1', 'Message 2'],
      lanes: ['worker-2', 'worker-3', 'worker-4'],
      tests: ['Unit', 'Integration', 'jcstress'],
    },
    facts: [
      'production race condition',
      'post/confirm messages routed to different worker threads',
      'inconsistent key extraction across input encodings (byte array, String, raw FIX)',
      'root cause analysis',
      'basis-path test suite',
      'concurrency tests across unit, integration & whale tests',
      'jcstress',
      'same-thread handling per correlation ID',
      'Thread Local',
    ],
    fromGitHub: ['Concurrent-Collections', 'Java-Synchronization-Testing'],
  },
  {
    id: 'recover',
    numeral: '04',
    name: 'Recovery',
    rise: true,
    when: 'Recovery & poison message handling',
    title: 'One bad message should never stop the line.',
    body: [
      'A malformed trade (an ID longer than its database column) failed on write, rolled back, and was redelivered forever: a poison message, with every trade behind it waiting.',
      'The root cause: messages were transformed before they went onto the internal multi-threaded queue, so each retry replayed the failure. I kept raw messages on the queue, moved the transform into the worker, and designed a reusable recovery framework that any endpoint adopts through configuration.',
    ],
    steps: [
      { name: 'Classify', text: 'Bad data or logic: unrecoverable. Timeouts, connectivity, persistence: recoverable, retried with a delay.' },
      { name: 'Escalate', text: 'Still failing past its retry limit? It becomes unrecoverable.' },
      { name: 'Quarantine', text: 'A dedicated error channel, a poison repository, an alert.' },
      { name: 'Recover', text: 'Inspect, fix, and replay through the normal entry point.' },
      { name: 'Isolate', text: 'Every other trade keeps flowing throughout.' },
    ],
    stack: ['Spring Integration', 'Error channels', 'Retry with delay', 'Concurrency'],
    caption: 'Illustrative: a synthetic trade, DEMO-0042.',
    picture: {
      type: 'conveyor',
      lane: 'worker lane',
      id: 'DEMO-0042',
      flow: ['DEMO-0043', 'DEMO-0044', 'DEMO-0045'],
      retry: 'retry',
      booked: 'Booked',
      channel: 'error channel',
      tray: 'Quarantine',
      repo: 'poison repository',
      alert: 'Alert raised',
      replay: 'replay',
      classes: ['RECOVERABLE · retry with delay', 'UNRECOVERABLE · error channel'],
    },
    facts: [],
    fromSantosh: ['poison message root cause, the fix, and the five-part recovery framework, as described by Santosh'],
  },
  {
    id: 'disputes',
    numeral: '05',
    name: 'Digital Disputes',
    layout: 'flip',
    when: 'Barclays · 2020 – 2021',
    title: 'Letting customers dispute a charge without calling the bank.',
    body: [
      'I designed and delivered core components of a distributed dispute-resolution platform that let customers dispute transactions online, cutting a high volume of dispute calls to agents.',
      'Eligibility APIs let only qualifying VISA and Mastercard transactions into the flow. Spring Batch jobs handled case submission, chargeback processing and merchant credit checks, with BPM orchestration in Appian and Pega.',
    ],
    stack: ['Spring Boot', 'Spring Batch', 'Spring Security', 'Oracle', 'Hibernate', 'OpenShift', 'AWS'],
    caption: 'Secured end to end with OpenShift TLS routes and CyberArk-managed credentials.',
    picture: {
      type: 'disputes',
      steps: ['Customer disputes online', 'Eligibility API', 'Case', 'Spring Batch'],
      gate: ['VISA', 'Mastercard'],
      outcomes: ['Chargeback', 'Merchant credit'],
    },
    facts: [
      'Designed and delivered core components of a large, distributed dispute-resolution platform',
      'cutting a high volume of dispute calls to agents',
      'qualifying VISA and MasterCard transactions',
      'case submission, chargeback processing, and merchant credit checks',
      'Appian, Pega',
      'Spring Security',
      'Oracle',
      'Hibernate',
      'OpenShift TLS routes',
      'CyberArk Vault',
    ],
  },
  {
    id: 'ethoca',
    numeral: '06',
    name: 'Fraud · Mastercard',
    when: 'Barclays · 2019 – 2020',
    title: 'Fighting fraud with Mastercard, end to end.',
    body: [
      'For the bank’s fraud collaboration with Mastercard (Ethoca), I owned the integration end to end: I designed the request and response contracts, and built the Spring Boot services and Spring Batch jobs that send each case to Ethoca to be created, with transaction recovery verified so there is no net loss to the bank.',
      'Hystrix kept the calls to Ethoca resilient when the other side misbehaved. MongoDB held the data for analysis, and Kibana dashboards showed the flow.',
    ],
    stack: ['Spring Boot', 'Spring Batch', 'MongoDB', 'Hystrix', 'Kibana', 'Jenkins', 'Karate'],
    caption: 'Built to reduce the time and money the bank spends on the chargeback process.',
    picture: { type: 'batch', job: 'caseCreationJob', steps: ['Read', 'Build request', 'Send case'], partner: 'Ethoca', breaker: 'Hystrix', dash: 'Kibana', store: 'MongoDB' },
    facts: [
      'MasterCard (Ethoca)',
      'Spring Batch Jobs which automate the process of case creation (dispute & Fraud) and delivery of the transactions to Ethoca',
      'transaction recovery is successful with no net loss to the bank',
      'Netflix/Hystrix',
      'MongoDB',
      'Dashboards in Kibana',
      'reduce the time and money for the bank in the chargeback process',
    ],
    fromSantosh: ['owned the Ethoca integration end to end: designed the request/response and sent requests to Ethoca to create cases'],
  },
  {
    id: 'identity',
    numeral: '07',
    name: 'Identity',
    layout: 'flip',
    when: 'Barclays · 2018 – 2019',
    title: 'Rebuilding identity verification from SOAP to REST.',
    body: [
      'I re-designed the bank’s identity-verification APIs from SOAP to its REST standards as Spring Boot microservices, secured with two-way TLS on OpenShift and traced with Spring Cloud Sleuth and Zipkin.',
      'Sub-projects verified devices and email addresses, to help stop fraud before it happens.',
    ],
    stack: ['Spring Boot', 'Microservices', 'MongoDB', 'Sleuth', 'Zipkin', 'Docker', 'Cucumber'],
    caption: 'Header data carried per request with ThreadLocal; Barclays engagement via Marlabs until 2019.',
    picture: { type: 'soap', from: 'SOAP', to: 'REST', lock: 'two-way TLS', trace: 'Sleuth · Zipkin trace', spans: ['gateway', 'verify-identity', 'device-check', 'email-check', 'mongodb'] },
    facts: [
      'Re-Design multiple API’s from SOAP architecture to comply with Barclays REST standards',
      'TLS 2-way mutual authentication',
      'Spring Cloud Sleuth and Zipkin',
      'device and email id verification',
      'Thread Local concepts of Java to store Header data',
      'Consultant, Marlabs Inc. till April 2019',
    ],
  },
  {
    id: 'toolkit',
    numeral: '08',
    name: 'Toolkit',
    when: 'Every day',
    title: 'Java first. Spring around it. SQL underneath.',
    body: [
      'Java 8, 11 and 17 across Spring Boot, Spring Integration, Spring Batch and Spring Security, with Hibernate/JPA on Oracle, MySQL and MongoDB. I write the SQL myself, including the targeted queries I use to triage production incidents.',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Integration', 'Spring Batch', 'Hibernate/JPA', 'Oracle', 'MySQL', 'MongoDB', 'Kafka', 'REST', 'JUnit', 'Mockito', 'Docker', 'Jenkins', 'AWS'],
    caption: 'Illustrative snippets, written for this page.',
    picture: {
      type: 'code',
      javaFile: 'DisputeService.java',
      sqlFile: 'open_cases.sql',
      java: [
        '@Transactional(readOnly = true)',
        'public List<DisputeCase> openCases(long cardId) {',
        '  return repository.findOpenByCard(cardId);',
        '}',
      ],
      sql: [
        'SELECT case_id, status, created_at',
        '  FROM dispute_case',
        ' WHERE status = \'OPEN\'',
        ' ORDER BY created_at DESC;',
      ],
    },
    facts: ['Java (8/11/17)', 'Spring Boot', 'Hibernate/JPA', 'Oracle, MySQL, MongoDB', 'targeted SQL analysis', 'Kafka'],
  },
  {
    id: 'ai',
    numeral: '09',
    name: 'Claude Code',
    layout: 'flip',
    when: 'Now',
    title: 'Building with Claude Code: loops, skills and MCP, with a human in the loop.',
    body: [
      'I run Claude Code like any production tool: with guardrails. Loops take the busywork out of shipping code, skills teach it how we work, and nothing reaches a branch until a person has approved it.',
      'Alongside it: the Machine Learning Specialization (DeepLearning.AI), AI with Python, and Agentic AI.',
    ],
    notesHeading: 'From the workbench',
    notes: [
      { tag: 'loop', name: 'Cherry-pick runner', text: 'Carries commits from develop and feature branches to release, and back again. Saves a lot of time.' },
      { tag: 'loop', name: 'Commit guard', text: 'Catches bad commits before they are ever pushed.' },
      { tag: 'human', name: 'Approval gate', text: 'I approve every code change and commit. Claude never pushes on its own.' },
      { tag: 'mcp', name: 'Jira + GitLab', text: 'Atlassian and GitLab MCP servers installed; skills create Jira issues straight from the session.' },
      { tag: 'skill', name: 'Bug-fix flow', text: 'Reads the bug from Jira, drafts the fix, hands it to me for review.' },
      { tag: 'skill', name: 'Critical-path tests', text: 'Touch critical code and the integration tests run. Every time.' },
      { tag: 'side project', name: 'fix-break-investigator', text: 'A Java engine reads FIX logs; Claude explains why the trade broke, with log-line evidence.' },
      { tag: 'skill', name: 'Java 8 → 21', text: 'Reviews legacy Java and modernizes it, scored and step by step.' },
    ],
    stack: ['Claude Code', 'Loops', 'Skills', 'Plugins', 'MCP', 'Atlassian', 'GitLab', 'Python'],
    caption: 'Every automation here ends at a human approval.',
    picture: {
      type: 'terminal',
      lines: [
        { k: 'prompt', t: '> Why was order ORD-000018 rejected? The log is samples/day1.log' },
        { k: 'dim', t: '  fixscan: correlating by order and session…' },
        { k: 'head', t: '## Root cause' },
        { k: 'text', t: 'ORD-000018 was rejected because its notional exceeded' },
        { k: 'text', t: 'the account maximum.' },
        { k: 'head', t: '## Confidence: high' },
        { k: 'dim', t: '  evidence: day1.log:81, day1.log:82' },
      ],
      label: 'fix-break-investigator',
    },
    facts: ['Machine Learning Specialization: Supervised Learning', 'AI with Python', 'Agentic AI', 'currently building depth in machine learning and agentic AI'],
    fromGitHub: ['Java-Claude-Skills', 'fix-proto-break-investigator'],
    fromSantosh: ['cherry-pick loops between develop/feature and release', 'commit-guard loops', 'Atlassian and GitLab MCP servers with Jira skills', 'Jira-driven bug-fix automation', 'integration-test skill for critical code', 'human approval of code and commits'],
  },
  {
    id: 'github',
    numeral: '10',
    name: 'GitHub',
    when: 'github.com/Santoshrt999',
    title: 'What I build when nobody assigns it.',
    body: ['Five repos worth opening first, then the Java I wrote while learning.'],
    repos: [
      { name: 'Java-Claude-Skills', lang: 'Claude Code skill', stars: 6, href: 'https://github.com/Santoshrt999/Java-Claude-Skills', blurb: 'Reviews legacy Java 8 and upgrades it to Java 21: a prioritized report, a score out of 100, then it applies the changes. Tuned for financial systems.' },
      { name: 'fix-proto-break-investigator', lang: 'Java 21 · Claude Code plugin', href: 'https://github.com/Santoshrt999/fix-proto-break-investigator', blurb: 'Ask Claude why a trade broke. A zero-dependency Java engine streams FIX logs and correlates every message; Claude writes the root cause with log-line evidence.' },
      { name: 'sysDesign-studio', lang: 'TypeScript · Next.js', href: 'https://github.com/Santoshrt999/sysDesign-studio', blurb: 'A learning app for system design: why each component exists, the trade-offs, what breaks under load, in a seven-stage interview flow.' },
      { name: 'Interactive-Story-Builder', lang: 'TypeScript · Python · Claude', href: 'https://github.com/Santoshrt999/Interactive-Story-Builder', blurb: 'StoryWeaver: an agentic storybook where the child is the co-author. A loop of story, image and vocabulary agents with memory.' },
      { name: 'gradient-forge', lang: 'TypeScript · Electron', href: 'https://github.com/Santoshrt999/gradient-forge', blurb: 'A desktop app for learning the core ML formulas: active-recall quizzes and a gradient descent playground.' },
    ],
    early: {
      heading: 'Earlier Java',
      items: [
        { name: 'Java-Abstract-Class-and-Interface', stars: 13, href: 'https://github.com/Santoshrt999/Java-Abstract-Class-and-Interface' },
        { name: 'Concurrent-Collections', href: 'https://github.com/Santoshrt999/Concurrent-Collections' },
        { name: 'Java-Synchronization-Testing', href: 'https://github.com/Santoshrt999/Java-Synchronization-Testing' },
        { name: 'Disjoint-Sets-using-Union-Find', href: 'https://github.com/Santoshrt999/Disjoint-Sets-using-Union-Find' },
        { name: 'Tarjan-Algorithm', href: 'https://github.com/Santoshrt999/Tarjan-Algorithm' },
        { name: 'Java-Hibernate-Concepts-Project', href: 'https://github.com/Santoshrt999/Java-Hibernate-Concepts-Project' },
      ],
    },
    facts: [],
    fromGitHub: ['repo names, languages, stars and README summaries as of November 2026'],
  },
  {
    id: 'academics',
    numeral: '11',
    name: 'Academics',
    layout: 'flip',
    when: '2016 – 2017',
    title: 'Where the Java started.',
    body: [
      'An MS in Applied Computer Science at Northwest Missouri State University (GPA 3.8), after a B.Tech in Computer Science at MGIT, Hyderabad (GPA 3.8).',
      'At Northwest I built Issue Tracker with a team of eight: Spring MVC with Hibernate on MySQL, secured with Spring Security. Online Product Sales was a retail cart with session tracking over JDBC and Hibernate. I was an active member of the ACM chapter and worked on the campus help desk.',
    ],
    stack: ['Spring MVC', 'Hibernate', 'MySQL', 'JDBC', 'Spring Security', 'Bootstrap'],
    caption: 'Issue Tracker and the shopping cart are both on GitHub.',
    projectLinks: [
      { name: 'IssueTracker', href: 'https://github.com/Santoshrt999/IssueTracker' },
      { name: 'shoppingcart', href: 'https://github.com/Santoshrt999/shoppingcart' },
    ],
    picture: {
      type: 'timeline',
      stops: [
        { year: '2016', label: 'B.Tech, MGIT' },
        { year: '2017', label: 'MS, Northwest' },
        { year: '2018', label: 'Barclays: Identity' },
        { year: '2019', label: 'Fraud · Mastercard' },
        { year: '2020', label: 'Digital Disputes' },
        { year: '2021', label: 'AVP · Trading' },
        { year: 'Now', label: 'Redesign · AI' },
      ],
    },
    facts: [
      'Master of Science in Applied Computer Science',
      'Northwest Missouri State University',
      'Bachelor of Technology in Computer Science',
      'Mahatma Gandhi Institute of Technology (MGIT), Hyderabad',
      'GPA 3.8',
      'team of eight',
      'Spring MVC with Hibernate',
      'MySQL',
      'Spring Security',
      'HTTP Session tracking',
      'Association of Computing Machinery',
      'Help-desk',
    ],
  },
];

export const contact = {
  id: 'contact',
  name: 'Contact',
  heading: 'I’d love to hear from you.',
  body: 'If you’re a hiring manager or recruiter looking for a senior Java engineer, especially for concurrency-heavy, event-driven systems or for Java alongside AI, I’d be glad to talk. Thank you for reading this far.',
};

export const notFound = {
  title: 'Page not found · Santosh Goteti',
  heading: 'This page isn’t here.',
  body: 'The link may be old or mistyped. Everything lives on one page.',
  back: 'Back to the portfolio',
};

export const footer = {
  rights: '© 2026 Santosh Goteti. All rights reserved.',
  license: 'License',
  built: 'Plain HTML, CSS and ES modules. Type: Instrument Serif, Archivo, JetBrains Mono.',
  notices: 'Third-party notices',
};

/** The rail, in order. `target` is a section id. */
export const rail = [
  { target: 'who', label: 'Who' },
  ...work.map((w) => ({ target: w.id, numeral: w.numeral, label: w.name })),
  { target: 'contact', label: 'Contact' },
];
