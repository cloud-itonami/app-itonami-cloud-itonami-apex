export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-apex" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-apex-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.apexedgehosting" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiApex" as const;
export const ONTOLOGY_DISPLAY_NAME = "Apex Edge Hosting Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Cloudflare Workers that own real itonami.cloud hostnames, governing blueprint registration, dependency isolation, rollback boundaries, and edge-worker lifecycle." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "confirmed" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "apexEdgeHostingToRepositoryAnchor",
    "fromObject": "BlueprintRegistry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "apexEdgeHostingToCanonicalParent",
    "fromObject": "BlueprintRegistry",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/apex-edge-hosting-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BlueprintRegistry": "entityId",
  "HostDomain": "entityId",
  "EdgeWorker": "entityId",
  "ServiceDependency": "entityId",
  "RollbackBoundary": "entityId",
  "WranglerConfig": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-host-domain": {
    "objectType": "HostDomain",
    "primaryKey": "entityId"
  },
  "audit-dependency-boundary": {
    "objectType": "ServiceDependency",
    "primaryKey": "entityId"
  },
  "validate-rollback-isolation": {
    "objectType": "RollbackBoundary",
    "primaryKey": "entityId"
  },
  "promote-to-public-edge": {
    "objectType": "EdgeWorker",
    "primaryKey": "entityId"
  },
  "classify-blueprint-entry": {
    "objectType": "BlueprintRegistry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
