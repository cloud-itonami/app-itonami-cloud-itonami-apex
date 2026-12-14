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
    enforcedAt: {
      displayName: 'EnforcedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    sharedDependencies: {
      displayName: 'SharedDependencies';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Confirm that no shared dependencies exist across workers within the boundary.
   */
  export interface Params {
    readonly boundaryScope: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sharedDependencies: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Confirm that no shared dependencies exist across workers within the boundary.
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
 * Confirm that no shared dependencies exist across workers within the boundary.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} boundaryScope
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enforcedAt
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} sharedDependencies
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateRollbackIsolation extends ActionDefinition<validateRollbackIsolation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateRollbackIsolation';
    description: 'Confirm that no shared dependencies exist across workers within the boundary.';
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
