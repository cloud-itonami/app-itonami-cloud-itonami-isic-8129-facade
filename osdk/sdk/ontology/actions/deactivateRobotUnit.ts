import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateRobotUnit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batteryLevelPercent: {
      displayName: 'BatteryLevelPercent';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maintenanceDueDate: {
      displayName: 'MaintenanceDueDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotModel: {
      displayName: 'RobotModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    telemetryUptimeSeconds: {
      displayName: 'TelemetryUptimeSeconds';
      multiplicity: false;
      nullable: true;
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
   * Sets a robot unit to non-operational status, removing it from the active dispatch pool.
   */
  export interface Params {
    readonly batteryLevelPercent: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maintenanceDueDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly robotModel: ActionParam.PrimitiveType<'string'>;

    readonly telemetryUptimeSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets a robot unit to non-operational status, removing it from the active dispatch pool.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateRobotUnit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateRobotUnit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets a robot unit to non-operational status, removing it from the active dispatch pool.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} batteryLevelPercent
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} maintenanceDueDate
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"string">} robotModel
 * @param {ActionParam.PrimitiveType<"integer">} [telemetryUptimeSeconds]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateRobotUnit extends ActionDefinition<deactivateRobotUnit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateRobotUnit';
    description: 'Sets a robot unit to non-operational status, removing it from the active dispatch pool.';
    displayName: 'Deactivate Robot Unit';
    modifiedEntities: {
      RobotUnit: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateRobotUnit.ParamsDefinition;
    rid: 'ri.action.deactivate-robot-unit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-robot-unit';

    signatures: deactivateRobotUnit.Signatures;
  };
  apiName: 'deactivateRobotUnit';
  type: 'action';
  unsanitizedApiName: 'deactivate-robot-unit';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateRobotUnit: deactivateRobotUnit = {
  apiName: 'deactivateRobotUnit',
  type: 'action',
  unsanitizedApiName: 'deactivate-robot-unit',
  osdkMetadata: $osdkMetadata,
};
