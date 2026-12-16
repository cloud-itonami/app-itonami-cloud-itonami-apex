import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBlueprintRegistry = defineObject({
  apiName: "BlueprintRegistry",
  displayName: "Blueprint Registry",
  pluralDisplayName: "Blueprint Registrys",
  description: "A registered blueprint entry in the itonami-lib blueprint.edn catalog, classified by ISIC Rev.5 code and domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    blueprintId: str(),
    blueprintName: str(),
    isicRev5Code: str(),
    domainCategory: str(),
    registeredAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHostDomain = defineObject({
  apiName: "HostDomain",
  displayName: "Host Domain",
  pluralDisplayName: "Host Domains",
  description: "A real hostname owned by the apex edge workers, such as agent.itonami.cloud or hooks.itonami.cloud.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hostname: str(),
    workerName: str(),
    language: str(),
    provisionedAt: ts(),
    isPublic: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEdgeWorker = defineObject({
  apiName: "EdgeWorker",
  displayName: "Edge Worker",
  pluralDisplayName: "Edge Workers",
  description: "A Cloudflare Worker deployed at the public edge of the itonami surface, with zero references into the app tree.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workerName: str(),
    appReferences: int(),
    rollbackIndependent: bool(),
    lastDeployedAt: ts(),
    sourcePath: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceDependency = defineObject({
  apiName: "ServiceDependency",
  displayName: "Service Dependency",
  pluralDisplayName: "Service Dependencys",
  description: "A declared dependency edge between workers or external modules, measured for app-tree isolation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceWorker: str(),
    targetModule: str(),
    crossesAppBoundary: bool(),
    dependencyDepth: int(),
    detectedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRollbackBoundary = defineObject({
  apiName: "RollbackBoundary",
  displayName: "Rollback Boundary",
  pluralDisplayName: "Rollback Boundarys",
  description: "An isolation boundary ensuring a worker can roll back without affecting sibling workers or the app tree.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    boundaryScope: str(),
    isolationVerified: bool(),
    lastAuditAt: ts(),
    rollbackLatencyMs: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWranglerConfig = defineObject({
  apiName: "WranglerConfig",
  displayName: "Wrangler Config",
  pluralDisplayName: "Wrangler Configs",
  description: "A Cloudflare Wrangler configuration file governing deployment targets, routes, and bindings for an edge worker.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    configPath: str(),
    workerName: str(),
    routeCount: int(),
    hasSecretBindings: bool(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHostDomainServesWorker = defineLink({
  apiName: "hostDomainServesWorker",
  one: {
    object: objHostDomain,
    metadata: {
      apiName: "servedWorkers",
      displayName: "servedWorkers",
      pluralDisplayName: "servedWorkers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEdgeWorker,
    metadata: {
      apiName: "servingHostDomain",
      displayName: "servingHostDomain",
      pluralDisplayName: "servingHostDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEdgeWorkerDeclaresDependency = defineLink({
  apiName: "edgeWorkerDeclaresDependency",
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

export const linkEdgeWorkerHasRollbackBoundary = defineLink({
  apiName: "edgeWorkerHasRollbackBoundary",
  one: {
    object: objEdgeWorker,
    metadata: {
      apiName: "rollbackBoundaries",
      displayName: "rollbackBoundaries",
      pluralDisplayName: "rollbackBoundaries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRollbackBoundary,
    metadata: {
      apiName: "guardedWorker",
      displayName: "guardedWorker",
      pluralDisplayName: "guardedWorker",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEdgeWorkerUsesWranglerConfig = defineLink({
  apiName: "edgeWorkerUsesWranglerConfig",
  one: {
    object: objEdgeWorker,
    metadata: {
      apiName: "wranglerConfigs",
      displayName: "wranglerConfigs",
      pluralDisplayName: "wranglerConfigs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWranglerConfig,
    metadata: {
      apiName: "targetWorker",
      displayName: "targetWorker",
      pluralDisplayName: "targetWorker",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBlueprintRegistryCoversHostDomain = defineLink({
  apiName: "blueprintRegistryCoversHostDomain",
  one: {
    object: objBlueprintRegistry,
    metadata: {
      apiName: "coveredHostDomains",
      displayName: "coveredHostDomains",
      pluralDisplayName: "coveredHostDomains",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHostDomain,
    metadata: {
      apiName: "coveringBlueprint",
      displayName: "coveringBlueprint",
      pluralDisplayName: "coveringBlueprint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "apexEdgeHostingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "apexEdgeHostingGovernedRecords",
      displayName: "apexEdgeHostingGovernedRecords",
      pluralDisplayName: "apexEdgeHostingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintRegistry,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "apexEdgeHostingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "apexEdgeHostingDomainItems",
      displayName: "apexEdgeHostingDomainItems",
      pluralDisplayName: "apexEdgeHostingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBlueprintRegistry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterHostDomain = defineCreateObjectAction({
  objectType: objHostDomain,
  apiName: "register-host-domain",
  displayName: "Register Host Domain",
  description: "Registers a new hostname under the apex edge, binding it to a specific Cloudflare Worker and verifying zero app-tree references.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hostname: reqStr(),
    workerName: reqStr(),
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
  description: "Scans a worker's import graph and records whether any dependency crosses the app boundary, flagging violations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceWorker: reqStr(),
    targetModule: reqStr(),
    crossesAppBoundary: reqBool(),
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
  description: "Runs a dry-run rollback for the target worker and verifies that no sibling workers or app-tree modules are affected.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    boundaryScope: reqStr(),
    isolationVerified: reqBool(),
    lastAuditAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteToPublicEdge = defineCreateObjectAction({
  objectType: objEdgeWorker,
  apiName: "promote-to-public-edge",
  displayName: "Promote to Public Edge",
  description: "Promotes a validated edge worker to the public itonami.cloud surface, assigning a hostname and enabling traffic routing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workerName: reqStr(),
    appReferences: reqInt(),
    rollbackIndependent: reqBool(),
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
  description: "Assigns or updates the ISIC Rev.5 classification and domain category for a blueprint registry entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    blueprintId: reqStr(),
    blueprintName: reqStr(),
    isicRev5Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
