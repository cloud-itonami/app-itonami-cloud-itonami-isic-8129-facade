import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagTelemetryAnomaly {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isAnomaly: {
      displayName: 'IsAnomaly';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measurementUnit: {
      displayName: 'MeasurementUnit';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    measurementValue: {
      displayName: 'MeasurementValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sensorType: {
      displayName: 'SensorType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    telemetryId: {
      displayName: 'TelemetryId';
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
   * Marks a telemetry record as anomalous based on physics-based threshold detection from the physics.edn solver.
   */
  export interface Params {
    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAnomaly?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measurementUnit: ActionParam.PrimitiveType<'string'>;

    readonly measurementValue: ActionParam.PrimitiveType<'double'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sensorType: ActionParam.PrimitiveType<'string'>;

    readonly telemetryId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a telemetry record as anomalous based on physics-based threshold detection from the physics.edn solver.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagTelemetryAnomaly.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagTelemetryAnomaly.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a telemetry record as anomalous based on physics-based threshold detection from the physics.edn solver.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAnomaly]
 * @param {ActionParam.PrimitiveType<"string">} measurementUnit
 * @param {ActionParam.PrimitiveType<"double">} measurementValue
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"string">} sensorType
 * @param {ActionParam.PrimitiveType<"string">} telemetryId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagTelemetryAnomaly extends ActionDefinition<flagTelemetryAnomaly.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagTelemetryAnomaly';
    description: 'Marks a telemetry record as anomalous based on physics-based threshold detection from the physics.edn solver.';
    displayName: 'Flag Telemetry Anomaly';
    modifiedEntities: {
      PhysicalTelemetryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: flagTelemetryAnomaly.ParamsDefinition;
    rid: 'ri.action.flag-telemetry-anomaly';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-telemetry-anomaly';

    signatures: flagTelemetryAnomaly.Signatures;
  };
  apiName: 'flagTelemetryAnomaly';
  type: 'action';
  unsanitizedApiName: 'flag-telemetry-anomaly';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagTelemetryAnomaly: flagTelemetryAnomaly = {
  apiName: 'flagTelemetryAnomaly',
  type: 'action',
  unsanitizedApiName: 'flag-telemetry-anomaly',
  osdkMetadata: $osdkMetadata,
};
