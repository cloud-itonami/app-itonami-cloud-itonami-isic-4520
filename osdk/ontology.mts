import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4520 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objServiceRecord = defineObject({
  apiName: "ServiceRecord",
  displayName: "Service Record",
  pluralDisplayName: "Service Records",
  description: "A logged record of maintenance or repair work performed on a vehicle, including diagnostics, parts used, and labor hours.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vehicleIdentifier: str(),
    serviceCategory: str(),
    laborHours: dbl(),
    partsCost: dbl(),
    completedAt: ts(),
    hasSafetyConcern: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairBay = defineObject({
  apiName: "RepairBay",
  displayName: "Repair Bay",
  pluralDisplayName: "Repair Bays",
  description: "A physical bay or lift station in the shop where a vehicle is serviced, tracked for availability and equipment assignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bayNumber: int(),
    isOccupied: bool(),
    equipmentList: str(),
    lastInspectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTechnician = defineObject({
  apiName: "Technician",
  displayName: "Technician",
  pluralDisplayName: "Technicians",
  description: "A licensed or certified automotive technician assigned to perform repairs and maintenance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fullName: str(),
    certificationLevel: str(),
    activeShiftStart: ts(),
    isAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern",
  pluralDisplayName: "Safety Concerns",
  description: "A flagged roadworthiness or safety issue that requires human review and cannot be auto-resolved by the LLM layer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severity: int(),
    reportedAt: ts(),
    isResolved: bool(),
    resolvedBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPartsOrder = defineObject({
  apiName: "PartsOrder",
  displayName: "Parts Order",
  pluralDisplayName: "Parts Orders",
  description: "A coordinated order for replacement or repair parts needed to complete a service, tracked through fulfillment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierName: str(),
    orderStatus: str(),
    estimatedArrival: ts(),
    totalCost: dbl(),
    isUrgent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objShopLicense = defineObject({
  apiName: "ShopLicense",
  displayName: "Shop License",
  pluralDisplayName: "Shop Licenses",
  description: "The regulatory license or registration record governing the repair shop's legal operation under ISIC 4520.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    licenseNumber: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkServiceRecordAssignedToTechnician = defineLink({
  apiName: "serviceRecordAssignedToTechnician",
  one: {
    object: objServiceRecord,
    metadata: {
      apiName: "technician",
      displayName: "technician",
      pluralDisplayName: "technician",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTechnician,
    metadata: {
      apiName: "serviceRecords",
      displayName: "serviceRecords",
      pluralDisplayName: "serviceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceRecordUsesBay = defineLink({
  apiName: "serviceRecordUsesBay",
  one: {
    object: objServiceRecord,
    metadata: {
      apiName: "bay",
      displayName: "bay",
      pluralDisplayName: "bay",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairBay,
    metadata: {
      apiName: "serviceRecords",
      displayName: "serviceRecords",
      pluralDisplayName: "serviceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceRecordSurfacesSafetyConcern = defineLink({
  apiName: "serviceRecordSurfacesSafetyConcern",
  one: {
    object: objServiceRecord,
    metadata: {
      apiName: "safetyConcern",
      displayName: "safetyConcern",
      pluralDisplayName: "safetyConcern",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcern,
    metadata: {
      apiName: "serviceRecords",
      displayName: "serviceRecords",
      pluralDisplayName: "serviceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServiceRecordRequiresPartsOrder = defineLink({
  apiName: "serviceRecordRequiresPartsOrder",
  one: {
    object: objServiceRecord,
    metadata: {
      apiName: "partsOrder",
      displayName: "partsOrder",
      pluralDisplayName: "partsOrder",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPartsOrder,
    metadata: {
      apiName: "serviceRecords",
      displayName: "serviceRecords",
      pluralDisplayName: "serviceRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShopLicenseGovernsRepairBay = defineLink({
  apiName: "shopLicenseGovernsRepairBay",
  one: {
    object: objShopLicense,
    metadata: {
      apiName: "repairBays",
      displayName: "repairBays",
      pluralDisplayName: "repairBays",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairBay,
    metadata: {
      apiName: "shopLicense",
      displayName: "shopLicense",
      pluralDisplayName: "shopLicense",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogServiceRecord = defineCreateObjectAction({
  objectType: objServiceRecord,
  apiName: "log-service-record",
  displayName: "Log Service Record",
  description: "Create or update a service record entry, normalizing diagnostics and labor/parts data from the AutoRepair-LLM pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vehicleIdentifier: reqStr(),
    serviceCategory: reqStr(),
    laborHours: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignTechnicianToBay = defineCreateObjectAction({
  objectType: objRepairBay,
  apiName: "assign-technician-to-bay",
  displayName: "Assign Technician to Bay",
  description: "Schedule a technician into a specific repair bay for an upcoming service, respecting availability and certification requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bayNumber: reqInt(),
    isOccupied: reqBool(),
    equipmentList: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "escalate-safety-concern",
  displayName: "Escalate Safety Concern",
  description: "Flag a safety concern for mandatory human review, preventing any automated resolution path.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severity: reqInt(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlacePartsOrder = defineCreateObjectAction({
  objectType: objPartsOrder,
  apiName: "place-parts-order",
  displayName: "Place Parts Order",
  description: "Initiate a parts order linked to a service record, with optional urgency flag for safety-critical repairs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierName: reqStr(),
    orderStatus: reqStr(),
    estimatedArrival: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateShopLicense = defineCreateObjectAction({
  objectType: objShopLicense,
  apiName: "validate-shop-license",
  displayName: "Validate Shop License",
  description: "Check the current validity of the shop's operating license and flag any expiration or compliance issues.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    licenseNumber: reqStr(),
    issuedAt: reqTs(),
    expiresAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
