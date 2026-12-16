import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateRollbackIsolation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundaryScope: {
      displayName: 'BoundaryScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    isolationVerified: {
      displayName: 'IsolationVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastAuditAt: {
      displayName: 'LastAuditAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    rollbackLatencyMs: {
      displayName: 'RollbackLatencyMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Runs a dry-run rollback for the target worker and verifies that no sibling workers or app-tree modules are affected.
   */
  export interface Params {
    readonly boundaryScope: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isolationVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly lastAuditAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly rollbackLatencyMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs a dry-run rollback for the target worker and verifies that no sibling workers or app-tree modules are affected.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateRollbackIsolation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateRollbackIsolation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs a dry-run rollback for the target worker and verifies that no sibling workers or app-tree modules are affected.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} boundaryScope
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isolationVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} lastAuditAt
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [rollbackLatencyMs]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateRollbackIsolation extends ActionDefinition<validateRollbackIsolation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateRollbackIsolation';
    description: 'Runs a dry-run rollback for the target worker and verifies that no sibling workers or app-tree modules are affected.';
    displayName: 'Validate Rollback Isolation';
    modifiedEntities: {
      RollbackBoundary: {
        created: true;
        modified: false;
      };
    };
    parameters: validateRollbackIsolation.ParamsDefinition;
    rid: 'ri.action.validate-rollback-isolation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-rollback-isolation';

    signatures: validateRollbackIsolation.Signatures;
  };
  apiName: 'validateRollbackIsolation';
  type: 'action';
  unsanitizedApiName: 'validate-rollback-isolation';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateRollbackIsolation: validateRollbackIsolation = {
  apiName: 'validateRollbackIsolation',
  type: 'action',
  unsanitizedApiName: 'validate-rollback-isolation',
  osdkMetadata: $osdkMetadata,
};
