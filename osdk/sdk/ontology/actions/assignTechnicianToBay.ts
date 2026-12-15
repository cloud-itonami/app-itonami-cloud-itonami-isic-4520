import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignTechnicianToBay {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bayNumber: {
      displayName: 'BayNumber';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    equipmentList: {
      displayName: 'EquipmentList';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isOccupied: {
      displayName: 'IsOccupied';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastInspectedAt: {
      displayName: 'LastInspectedAt';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Schedule a technician into a specific repair bay for an upcoming service, respecting availability and certification requirements.
   */
  export interface Params {
    readonly bayNumber: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly equipmentList: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOccupied: ActionParam.PrimitiveType<'boolean'>;

    readonly lastInspectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Schedule a technician into a specific repair bay for an upcoming service, respecting availability and certification requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignTechnicianToBay.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignTechnicianToBay.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Schedule a technician into a specific repair bay for an upcoming service, respecting availability and certification requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} bayNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} equipmentList
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isOccupied
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspectedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignTechnicianToBay extends ActionDefinition<assignTechnicianToBay.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignTechnicianToBay';
    description: 'Schedule a technician into a specific repair bay for an upcoming service, respecting availability and certification requirements.';
    displayName: 'Assign Technician to Bay';
    modifiedEntities: {
      RepairBay: {
        created: true;
        modified: false;
      };
    };
    parameters: assignTechnicianToBay.ParamsDefinition;
    rid: 'ri.action.assign-technician-to-bay';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-technician-to-bay';

    signatures: assignTechnicianToBay.Signatures;
  };
  apiName: 'assignTechnicianToBay';
  type: 'action';
  unsanitizedApiName: 'assign-technician-to-bay';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignTechnicianToBay: assignTechnicianToBay = {
  apiName: 'assignTechnicianToBay',
  type: 'action',
  unsanitizedApiName: 'assign-technician-to-bay',
  osdkMetadata: $osdkMetadata,
};
