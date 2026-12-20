/**
 * Valtrix (VERIQON ONE) product content.
 * Source of truth for studio and platform copy, shared by the product page,
 * the studios overview and navigation. Text is carried over from the
 * original site pages.
 */

export interface Studio {
  id: string;
  title: string;
  tagline: string;
  desc: string;
  capabilities: string[];
  value: string;
  href: string;
  badge: string;
}

export const studios: Studio[] = [
  {
    id: "ai-studio",
    title: "AI Studio",
    tagline: "Autonomous Discovery to Test Synthesis",
    desc: "Transforms complex enterprise requirement specifications, user stories, and OpenAPI schemas into full-stack executable test suites with deep edge-case reasoning.",
    capabilities: [
      "Natural language requirements ingestion & gap analysis",
      "Dynamic test topology generation",
      "Synthetic test fixture synthesis",
      "Traceability matrix calculation"
    ],
    value: "Shortens test design cycles while capturing boundary defects before code deployment.",
    href: "/studios/ai-studio",
    badge: "REASONING ENGINE"
  },
  {
    id: "automation",
    title: "Automation Studio",
    tagline: "Self-Healing Test Execution Engine",
    desc: "Eliminates test suite flakiness through autonomous DOM-change compensation, dynamic selector recovery, and parallel distributed browser orchestration.",
    capabilities: [
      "Dynamic visual locator graph matching",
      "Zero-maintenance selector self-healing",
      "Cross-browser headless virtual grid",
      "Step-level visual diff regression"
    ],
    value: "Reduces routine test maintenance caused by rapid frontend UI updates.",
    href: "/studios/automation",
    badge: "EXECUTION ENGINE"
  },
  {
    id: "api-testing",
    title: "API Testing Studio",
    tagline: "Contract Verification & Payload Fuzzing",
    desc: "Comprehensive REST, GraphQL, and gRPC contract verification, automated schema drift detection, and stateful multi-step microservice scenario execution.",
    capabilities: [
      "Automated OpenAPI & AsyncAPI contract auditing",
      "Stateful chained request validation",
      "Intelligent payload boundary fuzzing",
      "Microservice dependency simulation"
    ],
    value: "Prevents breaking API schema changes and silent downstream regression in distributed microservice topologies.",
    href: "/studios/api-testing",
    badge: "INTEGRATION ENGINE"
  },
  {
    id: "etl-testing",
    title: "ETL / Data Testing Studio",
    tagline: "Data Warehouse & Pipeline Integrity",
    desc: "Continuous schema reconciliation, row-level vector hashing, and high-throughput data warehouse verification across source-to-target runs.",
    capabilities: [
      "Multi-million row parallel vector hashing",
      "Source-to-target transform validation",
      "Nullness, range, and duplicate integrity audits",
      "Snowflake, BigQuery, Databricks, & SQL connectors"
    ],
    value: "Ensures reporting, compliance, and machine learning models run on certified, mathematically validated data.",
    href: "/studios/etl-testing",
    badge: "DATA INTEGRITY"
  },
  {
    id: "performance-testing",
    title: "Performance Studio",
    tagline: "Predictive Bottleneck & Load Analysis",
    desc: "Synthetic user generation, bottleneck forecasting, and latency breakdown across multi-tenant services and high-concurrency microservices.",
    capabilities: [
      "Distributed traffic generation at scale",
      "Latency percentiles breakdown (p50, p95, p99)",
      "Database connection pool exhaustion detection",
      "Degradation curve regression analysis"
    ],
    value: "Validates system resilience under peak real-world traffic spikes before production incidents occur.",
    href: "/studios/performance-testing",
    badge: "RESILIENCE ENGINE"
  },
  {
    id: "security-testing",
    title: "Security Studio",
    tagline: "Continuous DAST & Multi-Tenant Audit",
    desc: "Automated Dynamic Application Security Testing (DAST), tenant isolation verification, and Row-Level Security (RLS) policy compliance.",
    capabilities: [
      "Continuous OWASP Top 10 penetration probing",
      "Multi-tenant isolation & RLS boundary auditing",
      "Authentication token leak & replay detection",
      "Cryptographic configuration checks"
    ],
    value: "Detects authorization flaws and tenant leakage early in CI/CD without expensive external audit delays.",
    href: "/studios/security-testing",
    badge: "ZERO-TRUST AUDIT"
  },
  {
    id: "manual-testing",
    title: "Manual Testing Studio",
    tagline: "AI-Assisted Exploratory QA",
    desc: "Intelligent test session recording, automated defect draft synthesis, and step-by-step reproduction capture for QA engineers.",
    capabilities: [
      "Browser & mobile session step recording",
      "One-click reproduction step generation",
      "Network payload and console snapshot capture",
      "Direct bi-directional sync with Jira defect tracking"
    ],
    value: "Transforms manual exploratory testing into auditable, reproducible defect assets in seconds.",
    href: "/studios/manual-testing",
    badge: "EXPLORATORY QA"
  }
];

/** Four-tier platform architecture (from /platform). */
export const architectureTiers = [
  {
    step: '01',
    title: 'Requirements Ingestion & Discovery',
    desc: 'Ingests business requirements from Jira, Confluence, OpenAPI specifications, and event schemas with zero-trust perimeter isolation.',
    capabilities: ['Jira & Confluence Sync', 'OpenAPI & AsyncAPI Parsing', 'Architecture Graph Mapping'],
  },
  {
    step: '02',
    title: 'AI Synthesis & Reasoning Topology',
    desc: 'Applies specialized multi-modal models to infer user journeys, calculate risk boundaries, synthesize edge cases, and create immutable configuration plans.',
    capabilities: ['Autonomous Test Suite Generation', 'Dynamic Fixture Synthesis', 'Boundary & Edge Prediction'],
  },
  {
    step: '03',
    title: 'Self-Healing Execution Fabric',
    desc: 'Executes distributed test graphs across local, containerized, or private VPC target endpoints, repairing selector drifts and DOM fluctuations dynamically.',
    capabilities: ['Dynamic DOM Self-Healing', 'Cross-Browser Virtual Grid', 'Parallel Sharded Runners'],
  },
  {
    step: '04',
    title: 'Continuous Governance & Traceability',
    desc: 'Provides human-in-the-loop review gates, approval checkpoints, RBAC enforcement, and audit trail persistence before any test script or execution occurs.',
    capabilities: ['Zero-Trust RBAC', 'Cryptographic Audit Ledger', 'Bi-directional Defect Traceability'],
  },
];

/** Core platform capabilities (from /platform). */
export const coreCapabilities = [
  { title: 'Requirements Management', badge: 'Core engine', desc: 'Treat requirements as living verification models. Auto-generate test conditions whenever acceptance criteria drift.' },
  { title: 'Unified Test Management', badge: 'Management', desc: 'Single pane of glass across manual exploratory scripts, automated runs, load simulations, and security scans.' },
  { title: 'Intelligent Execution Engine', badge: 'Execution', desc: 'High-throughput parallel test execution engine with smart test selection to run only impacted tests on PR builds.' },
  { title: 'Continuous Defect Triaging', badge: 'Analytics', desc: 'Automatic stack trace decoding, DOM state snapshotting, and regression classification mapped directly to source commits.' },
  { title: 'Ecosystem Connectors', badge: 'Integration', desc: 'Connectors for CI/CD pipelines, issue trackers, observability and enterprise SSO providers.' },
  { title: 'Governance & Access Control', badge: 'Governance', desc: 'Fine-grained access policies, review gates and audit trails across every studio.' },
];

/** Enterprise problem → approach mappings (from /solutions, outcome statistics omitted). */
export const solutions = [
  { title: 'Software Quality Engineering', problem: 'Fragmented QA tools create blind spots between requirements, automated tests, manual testing, and production defects.', solution: 'Unifies the complete software quality lifecycle into a single governed platform with bidirectional traceability.' },
  { title: 'Enterprise Test Management', problem: 'QA managers struggle with disconnected spreadsheets, unverified test coverage metrics, and slow reporting cycles.', solution: 'Centralized execution dashboards, requirements-to-test mapping, and automated audit reporting.' },
  { title: 'Intelligent Test Automation', problem: 'Automated test suites suffer from chronic flakiness and high maintenance overhead whenever UI selectors shift.', solution: 'Self-healing execution dynamically resolves altered DOM hierarchies and locator drift.' },
  { title: 'API Testing & Contract Verification', problem: 'Breaking changes between interdependent microservices slip past staging.', solution: 'Continuous OpenAPI and AsyncAPI contract audits, payload boundary fuzzing, and multi-step scenario simulation.' },
  { title: 'ETL and Data Quality', problem: 'Silent data corruption, missing rows, and column type mismatches poison analytics, dashboards, and ML models.', solution: 'Hash-based reconciliation to verify data parity between source stores and data warehouses.' },
  { title: 'Security Testing & Continuous DAST', problem: 'Infrequent manual penetration tests leave newly deployed services exposed between audits.', solution: 'Automated DAST probing, OWASP Top 10 checks, and multi-tenant Row-Level Security isolation checks in CI/CD.' },
];

/** Security & trust architecture (from /security, certification claims omitted). */
export const securityPillars = [
  { title: 'Zero-Trust Isolation', badge: 'Architecture', desc: 'Every testing studio, execution container, and database inspection node runs with granular RBAC, strictly scoped credentials, and multi-tenant isolation.' },
  { title: 'Private Cloud & On-Premise Deployment', badge: 'Infrastructure', desc: 'Deployment options for private cloud environments and on-premises Kubernetes clusters.' },
  { title: 'Private AI Reasoning', badge: 'Data protection', desc: 'Test generation and synthesis can run on dedicated enterprise AI endpoints or self-hosted local models, so proprietary code stays under your control.' },
  { title: 'Audit Trails', badge: 'Governance', desc: 'Requirement changes, synthesized test scripts, run results, and approvals are logged for review and traceability.' },
  { title: 'Continuous Vulnerability Auditing', badge: 'Verification', desc: 'The built-in Security Studio evaluates OWASP Top 10 risks, API authorization boundaries, and cross-tenant leakage.' },
  { title: 'Enterprise SSO', badge: 'Identity', desc: 'Integration with enterprise identity providers through SAML 2.0 and OpenID Connect.' },
];
