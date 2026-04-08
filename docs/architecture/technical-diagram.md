flowchart LR
  User["Legal user / admin"] --> WebShell["Web shell (React)"]

  subgraph Frontend["apps/web"]
    WebShell --> Router["Registry-driven router"]
    WebShell --> PackageViews["Future package-aware shell surfaces"]
    Router --> Dashboard["Dashboard + tracker"]
    Router --> AdminPage["Admin + package summary"]
  end

  subgraph Shared["packages/* + config"]
    Registry["config/module-registry.json"]
    PackageCatalog["config/package-catalog.json"]
    ConfigLib["packages/config"]
    Contracts["packages/contracts"]
    DatabasePkg["packages/database"]
    EnvLib["packages/env"]
    SecurityLib["packages/middleware"]
  end

  subgraph Gateway["services/api-gateway"]
    GatewayHTTP["HTTP handler / request router"]
    Health["/api/health"]
    Rbac["Auth + RBAC checks"]
    RateLimit["In-memory rate limiting"]
    RouteCatalog["Registry-driven route stubs"]
    GatewayHTTP --> Health
    GatewayHTTP --> Rbac
    GatewayHTTP --> RateLimit
    GatewayHTTP --> RouteCatalog
  end

  subgraph Services["backend scaffolds"]
    MatterSvc["matter-service"]
    DocumentSvc["document-service"]
    ComplianceSvc["compliance-service"]
    AuditSvc["audit-service"]
    OrchestrationSvc["orchestration-service"]
  end

  WebShell --> ConfigLib
  WebShell --> PackageCatalog
  Router --> ConfigLib
  ConfigLib --> Registry
  ConfigLib --> PackageCatalog
  Contracts --> ConfigLib
  DatabasePkg --> Contracts
  GatewayHTTP --> ConfigLib
  GatewayHTTP --> Contracts
  MatterSvc --> DatabasePkg
  GatewayHTTP --> EnvLib
  GatewayHTTP --> SecurityLib
  GatewayHTTP --> OrchestrationSvc
  EnvLib --> MatterSvc
  EnvLib --> DocumentSvc
  EnvLib --> ComplianceSvc
  EnvLib --> AuditSvc
  EnvLib --> OrchestrationSvc
  RouteCatalog --> MatterSvc
  RouteCatalog --> DocumentSvc
  RouteCatalog --> ComplianceSvc
  RouteCatalog --> AuditSvc

  subgraph WAT["WAT control layer"]
    Agents["Agents"]
    Workflows["Workflows"]
    Tools["Deterministic tools"]
    Agents --> Workflows
    Workflows --> Tools
  end

  Tools --> Registry
  Tools --> PackageCatalog
  Tools --> GatewayHTTP