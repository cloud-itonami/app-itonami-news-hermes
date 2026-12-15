import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enforceYakuwariRule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isEnforced: {
      displayName: 'IsEnforced';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ruleName: {
      displayName: 'RuleName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    threshold: {
      displayName: 'Threshold';
      multiplicity: false;
      nullable: false;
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
   * Toggle enforcement of a scoring or filtering rule against incoming articles.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforced: ActionParam.PrimitiveType<'boolean'>;

    readonly ruleName: ActionParam.PrimitiveType<'string'>;

    readonly threshold: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Toggle enforcement of a scoring or filtering rule against incoming articles.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enforceYakuwariRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enforceYakuwariRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Toggle enforcement of a scoring or filtering rule against incoming articles.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isEnforced
 * @param {ActionParam.PrimitiveType<"string">} ruleName
 * @param {ActionParam.PrimitiveType<"double">} threshold
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enforceYakuwariRule extends ActionDefinition<enforceYakuwariRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enforceYakuwariRule';
    description: 'Toggle enforcement of a scoring or filtering rule against incoming articles.';
    displayName: 'Enforce Yakuwari Rule';
    modifiedEntities: {
      YakuwariRule: {
        created: true;
        modified: false;
      };
    };
    parameters: enforceYakuwariRule.ParamsDefinition;
    rid: 'ri.action.enforce-yakuwari-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enforce-yakuwari-rule';

    signatures: enforceYakuwariRule.Signatures;
  };
  apiName: 'enforceYakuwariRule';
  type: 'action';
  unsanitizedApiName: 'enforce-yakuwari-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const enforceYakuwariRule: enforceYakuwariRule = {
  apiName: 'enforceYakuwariRule',
  type: 'action',
  unsanitizedApiName: 'enforce-yakuwari-rule',
  osdkMetadata: $osdkMetadata,
};
