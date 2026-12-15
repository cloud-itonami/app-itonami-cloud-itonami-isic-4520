export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4520" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-452-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.autorepairshopoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4520" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 4520 Auto-Repair Shop Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for coordinating day-to-day operations of a motor-vehicle maintenance and repair shop, covering service records, bay scheduling, safety concerns, and parts-order management." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/auto-repair-shop-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ServiceRecord": "entityId",
  "RepairBay": "entityId",
  "Technician": "entityId",
  "SafetyConcern": "entityId",
  "PartsOrder": "entityId",
  "ShopLicense": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-service-record": {
    "objectType": "ServiceRecord",
    "primaryKey": "entityId"
  },
  "assign-technician-to-bay": {
    "objectType": "RepairBay",
    "primaryKey": "entityId"
  },
  "escalate-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "entityId"
  },
  "place-parts-order": {
    "objectType": "PartsOrder",
    "primaryKey": "entityId"
  },
  "validate-shop-license": {
    "objectType": "ShopLicense",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
