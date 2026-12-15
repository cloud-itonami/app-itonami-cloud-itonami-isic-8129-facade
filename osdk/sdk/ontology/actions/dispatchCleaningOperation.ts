import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchCleaningOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualDurationMinutes: {
      displayName: 'ActualDurationMinutes';
      multiplicity: false;
      nullable: false;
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
    estimatedCostYen: {
      displayName: 'EstimatedCostYen';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    governorApproval: {
      displayName: 'GovernorApproval';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationPhase: {
      displayName: 'OperationPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    scheduledStartTime: {
      displayName: 'ScheduledStartTime';
      multiplicity: false;
      nullable: false;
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
    zoneId: {
      displayName: 'ZoneId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Creates and dispatches a new cleaning operation for a deployment zone, assigning available robot units and requiring governor approval.
   */
  export interface Params {
    readonly actualDurationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedCostYen?: ActionParam.PrimitiveType<'double'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproval?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationId: ActionParam.PrimitiveType<'string'>;

    readonly operationPhase: ActionParam.PrimitiveType<'string'>;

    readonly scheduledStartTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly zoneId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates and dispatches a new cleaning operation for a deployment zone, assigning available robot units and requiring governor approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchCleaningOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchCleaningOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates and dispatches a new cleaning operation for a deployment zone, assigning available robot units and requiring governor approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} actualDurationMinutes
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} [estimatedCostYen]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproval]
 * @param {ActionParam.PrimitiveType<"string">} operationId
 * @param {ActionParam.PrimitiveType<"string">} operationPhase
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduledStartTime
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [zoneId]
 */
export interface dispatchCleaningOperation extends ActionDefinition<dispatchCleaningOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchCleaningOperation';
    description: 'Creates and dispatches a new cleaning operation for a deployment zone, assigning available robot units and requiring governor approval.';
    displayName: 'Dispatch Cleaning Operation';
    modifiedEntities: {
      CleaningOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchCleaningOperation.ParamsDefinition;
    rid: 'ri.action.dispatch-cleaning-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-cleaning-operation';

    signatures: dispatchCleaningOperation.Signatures;
  };
  apiName: 'dispatchCleaningOperation';
  type: 'action';
  unsanitizedApiName: 'dispatch-cleaning-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchCleaningOperation: dispatchCleaningOperation = {
  apiName: 'dispatchCleaningOperation',
  type: 'action',
  unsanitizedApiName: 'dispatch-cleaning-operation',
  osdkMetadata: $osdkMetadata,
};
