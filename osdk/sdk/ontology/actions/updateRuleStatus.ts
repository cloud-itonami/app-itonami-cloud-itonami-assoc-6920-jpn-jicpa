import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateRuleStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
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
    isCurrentlyEffective: {
      displayName: 'IsCurrentlyEffective';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    revisionCount: {
      displayName: 'RevisionCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    ruleCode: {
      displayName: 'RuleCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleTitle: {
      displayName: 'RuleTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleTitleRomaji: {
      displayName: 'RuleTitleRomaji';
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
   * Update the effective status of a regulatory rule to reflect whether it is currently in force or has been superseded.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCurrentlyEffective?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly revisionCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ruleCode: ActionParam.PrimitiveType<'string'>;

    readonly ruleTitle: ActionParam.PrimitiveType<'string'>;

    readonly ruleTitleRomaji: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Update the effective status of a regulatory rule to reflect whether it is currently in force or has been superseded.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateRuleStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateRuleStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Update the effective status of a regulatory rule to reflect whether it is currently in force or has been superseded.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [effectiveDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCurrentlyEffective]
 * @param {ActionParam.PrimitiveType<"integer">} [revisionCount]
 * @param {ActionParam.PrimitiveType<"string">} ruleCode
 * @param {ActionParam.PrimitiveType<"string">} ruleTitle
 * @param {ActionParam.PrimitiveType<"string">} ruleTitleRomaji
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateRuleStatus extends ActionDefinition<updateRuleStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateRuleStatus';
    description: 'Update the effective status of a regulatory rule to reflect whether it is currently in force or has been superseded.';
    displayName: 'Update Rule Status';
    modifiedEntities: {
      RegulatoryRule: {
        created: true;
        modified: false;
      };
    };
    parameters: updateRuleStatus.ParamsDefinition;
    rid: 'ri.action.update-rule-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-rule-status';

    signatures: updateRuleStatus.Signatures;
  };
  apiName: 'updateRuleStatus';
  type: 'action';
  unsanitizedApiName: 'update-rule-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateRuleStatus: updateRuleStatus = {
  apiName: 'updateRuleStatus',
  type: 'action',
  unsanitizedApiName: 'update-rule-status',
  osdkMetadata: $osdkMetadata,
};
