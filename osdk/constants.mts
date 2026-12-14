export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-apex" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-apex-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiapexedge" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiApex" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Apex Edge Workers" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Cloudflare Workers that own real itonami.cloud hostnames — the public edge of the itonami surface, each independently deployable and isolated from the app tree." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-apex-edge-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EdgeWorker": "entityId",
  "WranglerConfig": "entityId",
  "ServiceDependency": "entityId",
  "HostDomain": "entityId",
  "BlueprintRegistry": "entityId",
  "RollbackBoundary": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "promote-to-public-edge": {
    "objectType": "EdgeWorker",
    "primaryKey": "entityId"
  },
  "audit-dependency-boundary": {
    "objectType": "ServiceDependency",
    "primaryKey": "entityId"
  },
  "register-host-domain": {
    "objectType": "HostDomain",
    "primaryKey": "entityId"
  },
  "validate-rollback-isolation": {
    "objectType": "RollbackBoundary",
    "primaryKey": "entityId"
  },
  "classify-blueprint-entry": {
    "objectType": "BlueprintRegistry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
