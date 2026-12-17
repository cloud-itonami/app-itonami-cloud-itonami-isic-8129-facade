import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objDeploymentZone = defineObject({
  apiName: "DeploymentZone",
  displayName: "Deployment Zone",
  pluralDisplayName: "Deployment Zones",
  description: "A registered public-right-of-way zone where autonomous cleaning robots are permitted to operate.",
  primaryKeyPropertyApiName: "zoneId",
  titlePropertyApiName: "zoneId",
  implementsInterfaces: interfaceMapping,
  properties: {
    zoneId: str(),
    zoneName: str(),
    permitStatus: str(),
    surfaceAreaSquareMeters: dbl(),
    pedestrianDensity: dbl(),
    lastInspection: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotUnit = defineObject({
  apiName: "RobotUnit",
  displayName: "Robot Unit",
  pluralDisplayName: "Robot Units",
  description: "An autonomous facade or street-cleaning robot registered in the fleet.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    robotModel: str(),
    batteryLevelPercent: int(),
    maintenanceDueDate: ts(),
    isOperational: bool(),
    telemetryUptimeSeconds: int(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCleaningOperation = defineObject({
  apiName: "CleaningOperation",
  displayName: "Cleaning Operation",
  pluralDisplayName: "Cleaning Operations",
  description: "A governed physical dispatch operation to clean a specific deployment zone using assigned robot units.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    operationPhase: str(),
    scheduledStartTime: ts(),
    actualDurationMinutes: int(),
    governorApproval: bool(),
    estimatedCostYen: dbl(),
    zoneId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicRightOfWayPermit = defineObject({
  apiName: "PublicRightOfWayPermit",
  displayName: "Public Right-of-Way Permit",
  pluralDisplayName: "Public Right-of-Way Permits",
  description: "A regulatory permit authorizing robot operations within a specific deployment zone.",
  primaryKeyPropertyApiName: "permitId",
  titlePropertyApiName: "permitId",
  implementsInterfaces: interfaceMapping,
  properties: {
    permitId: str(),
    issuingAuthority: str(),
    validFrom: ts(),
    validUntil: ts(),
    insurancePolicyRef: str(),
    isCompliant: bool(),
    zoneId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicalTelemetryRecord = defineObject({
  apiName: "PhysicalTelemetryRecord",
  displayName: "Physical Telemetry Record",
  pluralDisplayName: "Physical Telemetry Records",
  description: "A telemetry data point captured during a cleaning operation, including physics-based measurements.",
  primaryKeyPropertyApiName: "telemetryId",
  titlePropertyApiName: "telemetryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    telemetryId: str(),
    sensorType: str(),
    measurementValue: dbl(),
    measurementUnit: str(),
    capturedAt: ts(),
    isAnomaly: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "An audit-ledger entry recording a governor decision on dispatch approval, abort, or policy override.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionType: str(),
    rationale: str(),
    decidedAt: ts(),
    isFinal: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkZonePermits = defineLink({
  apiName: "zonePermits",
  one: {
    object: objDeploymentZone,
    metadata: {
      apiName: "permits",
      displayName: "permits",
      pluralDisplayName: "permits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicRightOfWayPermit,
    metadata: {
      apiName: "zone",
      displayName: "zone",
      pluralDisplayName: "zone",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "zoneId",
});

export const linkOperationAssignedRobots = defineLink({
  apiName: "operationAssignedRobots",
  one: {
    object: objCleaningOperation,
    metadata: {
      apiName: "assignedRobots",
      displayName: "assignedRobots",
      pluralDisplayName: "assignedRobots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotUnit,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkOperationTelemetry = defineLink({
  apiName: "operationTelemetry",
  one: {
    object: objCleaningOperation,
    metadata: {
      apiName: "telemetryRecords",
      displayName: "telemetryRecords",
      pluralDisplayName: "telemetryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicalTelemetryRecord,
    metadata: {
      apiName: "operation",
      displayName: "operation",
      pluralDisplayName: "operation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkOperationGovernance = defineLink({
  apiName: "operationGovernance",
  one: {
    object: objCleaningOperation,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "operation",
      displayName: "operation",
      pluralDisplayName: "operation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkZoneOperations = defineLink({
  apiName: "zoneOperations",
  one: {
    object: objDeploymentZone,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCleaningOperation,
    metadata: {
      apiName: "zone",
      displayName: "zone",
      pluralDisplayName: "zone",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "zoneId",
});

export const actionDispatchCleaningOperation = defineCreateObjectAction({
  objectType: objCleaningOperation,
  apiName: "dispatch-cleaning-operation",
  displayName: "Dispatch Cleaning Operation",
  description: "Creates and dispatches a new cleaning operation for a deployment zone, assigning available robot units and requiring governor approval.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationPhase: reqStr(),
    scheduledStartTime: reqTs(),
    actualDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernanceDecision = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "approve-governance-decision",
  displayName: "Approve Governance Decision",
  description: "Records a governor approval decision on a pending cleaning operation dispatch request.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionType: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDeploymentZone = defineCreateObjectAction({
  objectType: objDeploymentZone,
  apiName: "register-deployment-zone",
  displayName: "Register Deployment Zone",
  description: "Registers a new public-right-of-way zone into the deployment registry with initial permit linkage.",
  status: "active",
  parameterConfiguration: {
    zoneId: reqStr(),
    zoneName: reqStr(),
    permitStatus: reqStr(),
    surfaceAreaSquareMeters: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagTelemetryAnomaly = defineCreateObjectAction({
  objectType: objPhysicalTelemetryRecord,
  apiName: "flag-telemetry-anomaly",
  displayName: "Flag Telemetry Anomaly",
  description: "Marks a telemetry record as anomalous based on physics-based threshold detection from the physics.edn solver.",
  status: "active",
  parameterConfiguration: {
    telemetryId: reqStr(),
    sensorType: reqStr(),
    measurementValue: reqDbl(),
    measurementUnit: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateRobotUnit = defineCreateObjectAction({
  objectType: objRobotUnit,
  apiName: "deactivate-robot-unit",
  displayName: "Deactivate Robot Unit",
  description: "Sets a robot unit to non-operational status, removing it from the active dispatch pool.",
  status: "active",
  parameterConfiguration: {
    robotId: reqStr(),
    robotModel: reqStr(),
    batteryLevelPercent: reqInt(),
    maintenanceDueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
