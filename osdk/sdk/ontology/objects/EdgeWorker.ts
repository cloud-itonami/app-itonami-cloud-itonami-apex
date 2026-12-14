import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { HostDomain } from './HostDomain.js';
import type { WranglerConfig } from './WranglerConfig.js';
import type { ServiceDependency } from './ServiceDependency.js';
import type { BlueprintRegistry } from './BlueprintRegistry.js';
import type { RollbackBoundary } from './RollbackBoundary.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace EdgeWorker {
  export type PropertyKeys =
    | 'appTreeReferences'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hostDomain'
    | 'isPublicEdge'
    | 'language'
    | 'lastDeployedAt'
    | 'updatedAt'
    | 'validationDigest'
    | 'workerName';

  export interface Links {
    readonly declaredDependencies: ServiceDependency.ObjectSet;
    readonly hostDomainRef1: $SingleLinkAccessor<HostDomain>;
    readonly registryEntry: $SingleLinkAccessor<BlueprintRegistry>;
    readonly rollbackBoundary: $SingleLinkAccessor<RollbackBoundary>;
    readonly wranglerConfig: $SingleLinkAccessor<WranglerConfig>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppTreeReferences'
     */
    readonly appTreeReferences: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'HostDomain'
     */
    readonly hostDomain: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPublicEdge'
     */
    readonly isPublicEdge: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Language'
     */
    readonly language: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastDeployedAt'
     */
    readonly lastDeployedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WorkerName'
     */
    readonly workerName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EdgeWorker, EdgeWorker.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EdgeWorker.Props = keyof EdgeWorker.Props,
  > = $Osdk.Instance<EdgeWorker, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EdgeWorker.Props = keyof EdgeWorker.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EdgeWorker extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EdgeWorker';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EdgeWorker.ObjectSet;
    props: EdgeWorker.Props;
    linksType: EdgeWorker.Links;
    strictProps: EdgeWorker.StrictProps;
    requiredProps: 'entityId';
    apiName: 'EdgeWorker';
    description: 'A Cloudflare Worker deployed on a real itonami.cloud hostname, owning its own wrangler config and dependencies.';
    displayName: 'Edge Worker';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      declaredDependencies: $ObjectMetadata.Link<ServiceDependency, true>;
      hostDomainRef1: $ObjectMetadata.Link<HostDomain, false>;
      registryEntry: $ObjectMetadata.Link<BlueprintRegistry, false>;
      rollbackBoundary: $ObjectMetadata.Link<RollbackBoundary, false>;
      wranglerConfig: $ObjectMetadata.Link<WranglerConfig, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppTreeReferences'
       */
      appTreeReferences: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HostDomain'
       */
      hostDomain: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPublicEdge'
       */
      isPublicEdge: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Language'
       */
      language: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastDeployedAt'
       */
      lastDeployedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkerName'
       */
      workerName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.EdgeWorker';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const EdgeWorker = {
  type: 'object',
  apiName: 'EdgeWorker',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EdgeWorker',
  },
} satisfies EdgeWorker & { internalDoNotUseMetadata: { rid: string } } as EdgeWorker;
