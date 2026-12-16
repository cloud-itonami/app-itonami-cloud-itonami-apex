<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-cloud-itonami-apex — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-apex-v1`
- **Display Name**: Apex Edge Hosting Ontology
- **Verification State**: `confirmed`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `apexEdgeHostingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `apexEdgeHostingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BlueprintRegistry` (PK: `entityId`) — A registered blueprint entry in the itonami-lib blueprint.edn catalog, classified by ISIC Rev.5 code and domain.
- `HostDomain` (PK: `entityId`) — A real hostname owned by the apex edge workers, such as agent.itonami.cloud or hooks.itonami.cloud.
- `EdgeWorker` (PK: `entityId`) — A Cloudflare Worker deployed at the public edge of the itonami surface, with zero references into the app tree.
- `ServiceDependency` (PK: `entityId`) — A declared dependency edge between workers or external modules, measured for app-tree isolation.
- `RollbackBoundary` (PK: `entityId`) — An isolation boundary ensuring a worker can roll back without affecting sibling workers or the app tree.
- `WranglerConfig` (PK: `entityId`) — A Cloudflare Wrangler configuration file governing deployment targets, routes, and bindings for an edge worker.
