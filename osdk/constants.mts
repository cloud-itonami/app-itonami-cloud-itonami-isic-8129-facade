export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8129-facade" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-812-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.facadestreetcleaningrobotics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8129Facade" as const;
export const ONTOLOGY_DISPLAY_NAME = "Autonomous Facade & Street-Cleaning Robot Operations" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.5 8129 facade and street-cleaning robot dispatch, covering deployment zones, robot units, cleaning operations, permits, and physical telemetry." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/facade-street-cleaning-robotics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DeploymentZone": "zoneId",
  "RobotUnit": "robotId",
  "CleaningOperation": "operationId",
  "PublicRightOfWayPermit": "permitId",
  "PhysicalTelemetryRecord": "telemetryId",
  "GovernanceDecision": "decisionId"
} as const;
export const ACTION_BINDINGS = {
  "dispatch-cleaning-operation": {
    "objectType": "CleaningOperation",
    "primaryKey": "operationId"
  },
  "approve-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "register-deployment-zone": {
    "objectType": "DeploymentZone",
    "primaryKey": "zoneId"
  },
  "flag-telemetry-anomaly": {
    "objectType": "PhysicalTelemetryRecord",
    "primaryKey": "telemetryId"
  },
  "deactivate-robot-unit": {
    "objectType": "RobotUnit",
    "primaryKey": "robotId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
