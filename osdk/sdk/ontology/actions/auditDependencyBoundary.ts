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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dependencyName: {
      displayName: 'DependencyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dependencyType: {
      displayName: 'DependencyType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isInProductionCode: {
      displayName: 'IsInProductionCode';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    reachesAppTree: {
      displayName: 'ReachesAppTree';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Check whether a dependency reaches into the app tree and flag violations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dependencyName: ActionParam.PrimitiveType<'string'>;

    readonly dependencyType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isInProductionCode?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly reachesAppTree: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Check whether a dependency reaches into the app tree and flag violations.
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
 * Check whether a dependency reaches into the app tree and flag violations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dependencyName
 * @param {ActionParam.PrimitiveType<"string">} dependencyType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isInProductionCode]
 * @param {ActionParam.PrimitiveType<"boolean">} reachesAppTree
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface auditDependencyBoundary extends ActionDefinition<auditDependencyBoundary.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'auditDependencyBoundary';
    description: 'Check whether a dependency reaches into the app tree and flag violations.';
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
