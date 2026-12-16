import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace auditDependencyBoundary {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    crossesAppBoundary: {
      displayName: 'CrossesAppBoundary';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    dependencyDepth: {
      displayName: 'DependencyDepth';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceWorker: {
      displayName: 'SourceWorker';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetModule: {
      displayName: 'TargetModule';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Scans a worker's import graph and records whether any dependency crosses the app boundary, flagging violations.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly crossesAppBoundary: ActionParam.PrimitiveType<'boolean'>;

    readonly dependencyDepth?: ActionParam.PrimitiveType<'integer'> | null;

    readonly detectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceWorker: ActionParam.PrimitiveType<'string'>;

    readonly targetModule: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Scans a worker's import graph and records whether any dependency crosses the app boundary, flagging violations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: auditDependencyBoundary.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<auditDependencyBoundary.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Scans a worker's import graph and records whether any dependency crosses the app boundary, flagging violations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} crossesAppBoundary
 * @param {ActionParam.PrimitiveType<"integer">} [dependencyDepth]
 * @param {ActionParam.PrimitiveType<"timestamp">} [detectedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sourceWorker
 * @param {ActionParam.PrimitiveType<"string">} targetModule
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface auditDependencyBoundary extends ActionDefinition<auditDependencyBoundary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'auditDependencyBoundary';
    description: "Scans a worker's import graph and records whether any dependency crosses the app boundary, flagging violations.";
    displayName: 'Audit Dependency Boundary';
    modifiedEntities: {
      ServiceDependency: {
        created: true;
        modified: false;
      };
    };
    parameters: auditDependencyBoundary.ParamsDefinition;
    rid: 'ri.action.audit-dependency-boundary';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'audit-dependency-boundary';

    signatures: auditDependencyBoundary.Signatures;
  };
  apiName: 'auditDependencyBoundary';
  type: 'action';
  unsanitizedApiName: 'audit-dependency-boundary';
  osdkMetadata: typeof $osdkMetadata;
}

export const auditDependencyBoundary: auditDependencyBoundary = {
  apiName: 'auditDependencyBoundary',
  type: 'action',
  unsanitizedApiName: 'audit-dependency-boundary',
  osdkMetadata: $osdkMetadata,
};
