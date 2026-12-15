import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PublicRightOfWayPermit } from './PublicRightOfWayPermit.js';
import type { CleaningOperation } from './CleaningOperation.js';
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

export namespace DeploymentZone {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastInspection'
    | 'pedestrianDensity'
    | 'permitStatus'
    | 'surfaceAreaSquareMeters'
    | 'updatedAt'
    | 'validationDigest'
    | 'zoneId'
    | 'zoneName';

  export interface Links {
    readonly operations: CleaningOperation.ObjectSet;
    readonly permits: PublicRightOfWayPermit.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspection'
     */
    readonly lastInspection: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PedestrianDensity'
     */
    readonly pedestrianDensity: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PermitStatus'
     */
    readonly permitStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SurfaceAreaSquareMeters'
     */
    readonly surfaceAreaSquareMeters: $PropType['double'] | undefined;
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
    readonly zoneId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ZoneName'
     */
    readonly zoneName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DeploymentZone, DeploymentZone.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeploymentZone.Props = keyof DeploymentZone.Props,
  > = $Osdk.Instance<DeploymentZone, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeploymentZone.Props = keyof DeploymentZone.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DeploymentZone extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DeploymentZone';
  primaryKeyApiName: 'zoneId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DeploymentZone.ObjectSet;
    props: DeploymentZone.Props;
    linksType: DeploymentZone.Links;
    strictProps: DeploymentZone.StrictProps;
    requiredProps: 'zoneId';
    apiName: 'DeploymentZone';
    description: 'A registered public-right-of-way zone where autonomous cleaning robots are permitted to operate.';
    displayName: 'Deployment Zone';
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
      operations: $ObjectMetadata.Link<CleaningOperation, true>;
      permits: $ObjectMetadata.Link<PublicRightOfWayPermit, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'zoneId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspection'
       */
      lastInspection: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PedestrianDensity'
       */
      pedestrianDensity: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PermitStatus'
       */
      permitStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SurfaceAreaSquareMeters'
       */
      surfaceAreaSquareMeters: $PropertyDef<'double', 'nullable', 'single'>;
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
      zoneId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ZoneName'
       */
      zoneName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DeploymentZone';
    status: 'ACTIVE';
    titleProperty: 'zoneId';
    type: 'object';
    visibility: undefined;
  };
}

export const DeploymentZone = {
  type: 'object',
  apiName: 'DeploymentZone',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'zoneId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DeploymentZone',
  },
} satisfies DeploymentZone & { internalDoNotUseMetadata: { rid: string } } as DeploymentZone;
