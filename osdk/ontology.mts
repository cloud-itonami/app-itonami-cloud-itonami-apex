import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-apex under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEdgeWorker = defineObject({
  apiName: "EdgeWorker",
  displayName: "Edge Worker",
  pluralDisplayName: "Edge Workers",
  description: "A Cloudflare Worker deployed on a real itonami.cloud hostname, owning its own wrangler config and dependencies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    hostDomain: str(),
    language: str(),
    appTreeReferences: int(),
    isPublicEdge: bool(),
    lastDeployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWranglerConfig = defineObject({
  apiName: "WranglerConfig",
  displayName: "Wrangler Configuration",
  pluralDisplayName: "Wrangler Configurations",
  description: "The wrangler configuration file (wrangler.toml or wrangler.jsonc) that governs a single edge worker's deployment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    configFileName: str(),
    configFormat: str(),
    accountHash: str(),
    isProduction: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceDependency = defineObject({
  apiName: "ServiceDependency",
  displayName: "Service Dependency",
  pluralDisplayName: "Service Dependencys",
  description: "An external dependency or import declared by an edge worker, tracked to enforce the zero-app-tree-reference invariant.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dependencyName: str(),
    dependencyType: str(),
    reachesAppTree: bool(),
    isInProductionCode: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHostDomain = defineObject({
  apiName: "HostDomain",
  displayName: "Host Domain",
  pluralDisplayName: "Host Domains",
  description: "A real itonami.cloud hostname owned by exactly one edge worker.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    domainName: str(),
    subdomainLabel: str(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBlueprintRegistry = defineObject({
  apiName: "BlueprintRegistry",
  displayName: "Blueprint Registry Entry",
  pluralDisplayName: "Blueprint Registry Entrys",
  description: "A registry catalog entry for the apex blueprint, classified under ISIC Rev.5.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    isicRev5Code: str(),
    domainCategory: str(),
    registryEntryDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRollbackBoundary = defineObject({
  apiName: "RollbackBoundary",
  displayName: "Rollback Boundary",
  pluralDisplayName: "Rollback Boundarys",
  description: "The isolation boundary ensuring each edge worker rolls back independently of the others.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boundaryScope: str(),
    sharedDependencies: int(),
    enforcedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHostDomainServedBy = defineLink({
  apiName: "hostDomainServedBy",
  one: {
    object: objHostDomain,
    metadata: {
      apiName: "servingWorkers",
      displayName: "servingWorkers",
      pluralDisplayName: "servingWorkers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeWorker,
    metadata: {
      apiName: "hostDomainRef1",
      displayName: "hostDomainRef1",
      pluralDisplayName: "hostDomainRef1",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWranglerConfigFor = defineLink({
  apiName: "wranglerConfigFor",
  one: {
    object: objWranglerConfig,
    metadata: {
      apiName: "configuringWorkers",
      displayName: "configuringWorkers",
      pluralDisplayName: "configuringWorkers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeWorker,
    metadata: {
      apiName: "wranglerConfig",
      displayName: "wranglerConfig",
      pluralDisplayName: "wranglerConfig",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeclaresDependency = defineLink({
  apiName: "declaresDependency",
  one: {
    object: objEdgeWorker,
    metadata: {
      apiName: "declaredDependencies",
      displayName: "declaredDependencies",
      pluralDisplayName: "declaredDependencies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objServiceDependency,
    metadata: {
      apiName: "declaringWorker",
      displayName: "declaringWorker",
      pluralDisplayName: "declaringWorker",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogedInRegistry = defineLink({
  apiName: "catalogedInRegistry",
  one: {
    object: objBlueprintRegistry,
    metadata: {
      apiName: "catalogedWorkers",
      displayName: "catalogedWorkers",
      pluralDisplayName: "catalogedWorkers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeWorker,
    metadata: {
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIsolatedByBoundary = defineLink({
  apiName: "isolatedByBoundary",
  one: {
    object: objRollbackBoundary,
    metadata: {
      apiName: "isolatedWorkers",
      displayName: "isolatedWorkers",
      pluralDisplayName: "isolatedWorkers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeWorker,
    metadata: {
      apiName: "rollbackBoundary",
      displayName: "rollbackBoundary",
      pluralDisplayName: "rollbackBoundary",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPromoteToPublicEdge = defineCreateObjectAction({
  objectType: objEdgeWorker,
  apiName: "promote-to-public-edge",
  displayName: "Promote to Public Edge",
  description: "Validate that a worker has zero app-tree references and mark it as public edge.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    hostDomain: reqStr(),
    language: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuditDependencyBoundary = defineCreateObjectAction({
  objectType: objServiceDependency,
  apiName: "audit-dependency-boundary",
  displayName: "Audit Dependency Boundary",
  description: "Check whether a dependency reaches into the app tree and flag violations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dependencyName: reqStr(),
    dependencyType: reqStr(),
    reachesAppTree: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterHostDomain = defineCreateObjectAction({
  objectType: objHostDomain,
  apiName: "register-host-domain",
  displayName: "Register Host Domain",
  description: "Register a new itonami.cloud hostname and bind it to an edge worker.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    domainName: reqStr(),
    subdomainLabel: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateRollbackIsolation = defineCreateObjectAction({
  objectType: objRollbackBoundary,
  apiName: "validate-rollback-isolation",
  displayName: "Validate Rollback Isolation",
  description: "Confirm that no shared dependencies exist across workers within the boundary.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boundaryScope: reqStr(),
    sharedDependencies: reqInt(),
    enforcedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionClassifyBlueprintEntry = defineCreateObjectAction({
  objectType: objBlueprintRegistry,
  apiName: "classify-blueprint-entry",
  displayName: "Classify Blueprint Entry",
  description: "Assign an ISIC Rev.5 classification code to a blueprint registry entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    isicRev5Code: reqStr(),
    domainCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
