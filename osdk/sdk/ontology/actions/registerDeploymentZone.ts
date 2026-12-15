import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDeploymentZone {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInspection: {
      displayName: 'LastInspection';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pedestrianDensity: {
      displayName: 'PedestrianDensity';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    permitStatus: {
      displayName: 'PermitStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surfaceAreaSquareMeters: {
      displayName: 'SurfaceAreaSquareMeters';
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
    zoneId: {
      displayName: 'ZoneId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    zoneName: {
      displayName: 'ZoneName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new public-right-of-way zone into the deployment registry with initial permit linkage.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspection?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pedestrianDensity?: ActionParam.PrimitiveType<'double'> | null;

    readonly permitStatus: ActionParam.PrimitiveType<'string'>;

    readonly surfaceAreaSquareMeters: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly zoneId: ActionParam.PrimitiveType<'string'>;

    readonly zoneName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new public-right-of-way zone into the deployment registry with initial permit linkage.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDeploymentZone.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDeploymentZone.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new public-right-of-way zone into the deployment registry with initial permit linkage.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspection]
 * @param {ActionParam.PrimitiveType<"double">} [pedestrianDensity]
 * @param {ActionParam.PrimitiveType<"string">} permitStatus
 * @param {ActionParam.PrimitiveType<"double">} surfaceAreaSquareMeters
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} zoneId
 * @param {ActionParam.PrimitiveType<"string">} zoneName
 */
export interface registerDeploymentZone extends ActionDefinition<registerDeploymentZone.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDeploymentZone';
    description: 'Registers a new public-right-of-way zone into the deployment registry with initial permit linkage.';
    displayName: 'Register Deployment Zone';
    modifiedEntities: {
      DeploymentZone: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDeploymentZone.ParamsDefinition;
    rid: 'ri.action.register-deployment-zone';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-deployment-zone';

    signatures: registerDeploymentZone.Signatures;
  };
  apiName: 'registerDeploymentZone';
  type: 'action';
  unsanitizedApiName: 'register-deployment-zone';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDeploymentZone: registerDeploymentZone = {
  apiName: 'registerDeploymentZone',
  type: 'action',
  unsanitizedApiName: 'register-deployment-zone',
  osdkMetadata: $osdkMetadata,
};
