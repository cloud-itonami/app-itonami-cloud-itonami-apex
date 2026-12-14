import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace classifyBlueprintEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blueprintId: {
      displayName: 'BlueprintId';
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
    domainCategory: {
      displayName: 'DomainCategory';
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
    isicRev5Code: {
      displayName: 'IsicRev5Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registryEntryDate: {
      displayName: 'RegistryEntryDate';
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
  };

  /**
   * Assign an ISIC Rev.5 classification code to a blueprint registry entry.
   */
  export interface Params {
    readonly blueprintId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly domainCategory: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isicRev5Code: ActionParam.PrimitiveType<'string'>;

    readonly registryEntryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assign an ISIC Rev.5 classification code to a blueprint registry entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: classifyBlueprintEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<classifyBlueprintEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assign an ISIC Rev.5 classification code to a blueprint registry entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} blueprintId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} domainCategory
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} isicRev5Code
 * @param {ActionParam.PrimitiveType<"timestamp">} [registryEntryDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface classifyBlueprintEntry extends ActionDefinition<classifyBlueprintEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'classifyBlueprintEntry';
    description: 'Assign an ISIC Rev.5 classification code to a blueprint registry entry.';
    displayName: 'Classify Blueprint Entry';
    modifiedEntities: {
      BlueprintRegistry: {
        created: true;
        modified: false;
      };
    };
    parameters: classifyBlueprintEntry.ParamsDefinition;
    rid: 'ri.action.classify-blueprint-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'classify-blueprint-entry';

    signatures: classifyBlueprintEntry.Signatures;
  };
  apiName: 'classifyBlueprintEntry';
  type: 'action';
  unsanitizedApiName: 'classify-blueprint-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const classifyBlueprintEntry: classifyBlueprintEntry = {
  apiName: 'classifyBlueprintEntry',
  type: 'action',
  unsanitizedApiName: 'classify-blueprint-entry',
  osdkMetadata: $osdkMetadata,
};
