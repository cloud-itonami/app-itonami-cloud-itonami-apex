import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteToPublicEdge {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appTreeReferences: {
      displayName: 'AppTreeReferences';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    hostDomain: {
      displayName: 'HostDomain';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPublicEdge: {
      displayName: 'IsPublicEdge';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    language: {
      displayName: 'Language';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastDeployedAt: {
      displayName: 'LastDeployedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    workerName: {
      displayName: 'WorkerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Validate that a worker has zero app-tree references and mark it as public edge.
   */
  export interface Params {
    readonly appTreeReferences?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hostDomain: ActionParam.PrimitiveType<'string'>;

    readonly isPublicEdge?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly language: ActionParam.PrimitiveType<'string'>;

    readonly lastDeployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workerName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validate that a worker has zero app-tree references and mark it as public edge.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteToPublicEdge.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteToPublicEdge.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validate that a worker has zero app-tree references and mark it as public edge.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [appTreeReferences]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hostDomain
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublicEdge]
 * @param {ActionParam.PrimitiveType<"string">} language
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastDeployedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workerName
 */
export interface promoteToPublicEdge extends ActionDefinition<promoteToPublicEdge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteToPublicEdge';
    description: 'Validate that a worker has zero app-tree references and mark it as public edge.';
    displayName: 'Promote to Public Edge';
    modifiedEntities: {
      EdgeWorker: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteToPublicEdge.ParamsDefinition;
    rid: 'ri.action.promote-to-public-edge';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-to-public-edge';

    signatures: promoteToPublicEdge.Signatures;
  };
  apiName: 'promoteToPublicEdge';
  type: 'action';
  unsanitizedApiName: 'promote-to-public-edge';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteToPublicEdge: promoteToPublicEdge = {
  apiName: 'promoteToPublicEdge',
  type: 'action',
  unsanitizedApiName: 'promote-to-public-edge',
  osdkMetadata: $osdkMetadata,
};
