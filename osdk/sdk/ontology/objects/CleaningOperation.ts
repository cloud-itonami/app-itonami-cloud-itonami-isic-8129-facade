import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RobotUnit } from './RobotUnit.js';
import type { PhysicalTelemetryRecord } from './PhysicalTelemetryRecord.js';
import type { GovernanceDecision } from './GovernanceDecision.js';
import type { DeploymentZone } from './DeploymentZone.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CleaningOperation {
  export type PropertyKeys =
    | 'actualDurationMinutes'
    | 'createdAt'
    | 'egressPermitted'
    | 'estimatedCostYen'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorApproval'
    | 'operationId'
    | 'operationPhase'
    | 'scheduledStartTime'
    | 'updatedAt'
    | 'validationDigest'
    | 'zoneId';

  export interface Links {
    readonly assignedRobots: RobotUnit.ObjectSet;
    readonly governanceDecisions: GovernanceDecision.ObjectSet;
    readonly telemetryRecords: PhysicalTelemetryRecord.ObjectSet;
    readonly zone: $SingleLinkAccessor<DeploymentZone>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActualDurationMinutes'
     */
    readonly actualDurationMinutes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedCostYen'
     */
    readonly estimatedCostYen: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorApproval'
     */
    readonly governorApproval: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OperationPhase'
     */
    readonly operationPhase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledStartTime'
     */
    readonly scheduledStartTime: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ZoneId'
     */
    readonly zoneId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CleaningOperation, CleaningOperation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CleaningOperation.Props = keyof CleaningOperation.Props,
  > = $Osdk.Instance<CleaningOperation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CleaningOperation.Props = keyof CleaningOperation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CleaningOperation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CleaningOperation';
  primaryKeyApiName: 'operationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CleaningOperation.ObjectSet;
    props: CleaningOperation.Props;
    linksType: CleaningOperation.Links;
    strictProps: CleaningOperation.StrictProps;
    requiredProps: 'operationId';
    apiName: 'CleaningOperation';
    description: 'A governed physical dispatch operation to clean a specific deployment zone using assigned robot units.';
    displayName: 'Cleaning Operation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      assignedRobots: $ObjectMetadata.Link<RobotUnit, true>;
      governanceDecisions: $ObjectMetadata.Link<GovernanceDecision, true>;
      telemetryRecords: $ObjectMetadata.Link<PhysicalTelemetryRecord, true>;
      zone: $ObjectMetadata.Link<DeploymentZone, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'operationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActualDurationMinutes'
       */
      actualDurationMinutes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedCostYen'
       */
      estimatedCostYen: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorApproval'
       */
      governorApproval: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationPhase'
       */
      operationPhase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledStartTime'
       */
      scheduledStartTime: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ZoneId'
       */
      zoneId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CleaningOperation';
    status: 'ACTIVE';
    titleProperty: 'operationId';
    type: 'object';
    visibility: undefined;
  };
}

export const CleaningOperation = {
  type: 'object',
  apiName: 'CleaningOperation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'operationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CleaningOperation',
  },
} satisfies CleaningOperation & { internalDoNotUseMetadata: { rid: string } } as CleaningOperation;
