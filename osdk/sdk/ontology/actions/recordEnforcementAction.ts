import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordEnforcementAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appealStatus: {
      displayName: 'AppealStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    caseNumber: {
      displayName: 'CaseNumber';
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
    decisionDate: {
      displayName: 'DecisionDate';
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
    isAppealable: {
      displayName: 'IsAppealable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sanctionType: {
      displayName: 'SanctionType';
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
    violationType: {
      displayName: 'ViolationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Log a disciplinary or enforcement action taken by JICPA against a member entity, including violation type and sanction details.
   */
  export interface Params {
    readonly appealStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly caseNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAppealable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sanctionType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly violationType: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a disciplinary or enforcement action taken by JICPA against a member entity, including violation type and sanction details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordEnforcementAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordEnforcementAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a disciplinary or enforcement action taken by JICPA against a member entity, including violation type and sanction details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [appealStatus]
 * @param {ActionParam.PrimitiveType<"string">} caseNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [decisionDate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAppealable]
 * @param {ActionParam.PrimitiveType<"string">} sanctionType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} violationType
 */
export interface recordEnforcementAction extends ActionDefinition<recordEnforcementAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordEnforcementAction';
    description: 'Log a disciplinary or enforcement action taken by JICPA against a member entity, including violation type and sanction details.';
    displayName: 'Record Enforcement Action';
    modifiedEntities: {
      EnforcementRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordEnforcementAction.ParamsDefinition;
    rid: 'ri.action.record-enforcement-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-enforcement-action';

    signatures: recordEnforcementAction.Signatures;
  };
  apiName: 'recordEnforcementAction';
  type: 'action';
  unsanitizedApiName: 'record-enforcement-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordEnforcementAction: recordEnforcementAction = {
  apiName: 'recordEnforcementAction',
  type: 'action',
  unsanitizedApiName: 'record-enforcement-action',
  osdkMetadata: $osdkMetadata,
};
