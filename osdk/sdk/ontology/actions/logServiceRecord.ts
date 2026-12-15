import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logServiceRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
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
    entityId: {
      displayName: 'EntityId';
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
    hasSafetyConcern: {
      displayName: 'HasSafetyConcern';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    laborHours: {
      displayName: 'LaborHours';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    partsCost: {
      displayName: 'PartsCost';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    serviceCategory: {
      displayName: 'ServiceCategory';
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
    vehicleIdentifier: {
      displayName: 'VehicleIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create or update a service record entry, normalizing diagnostics and labor/parts data from the AutoRepair-LLM pipeline.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasSafetyConcern?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly laborHours: ActionParam.PrimitiveType<'double'>;

    readonly partsCost?: ActionParam.PrimitiveType<'double'> | null;

    readonly serviceCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vehicleIdentifier: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a service record entry, normalizing diagnostics and labor/parts data from the AutoRepair-LLM pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logServiceRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logServiceRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a service record entry, normalizing diagnostics and labor/parts data from the AutoRepair-LLM pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasSafetyConcern]
 * @param {ActionParam.PrimitiveType<"double">} laborHours
 * @param {ActionParam.PrimitiveType<"double">} [partsCost]
 * @param {ActionParam.PrimitiveType<"string">} serviceCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} vehicleIdentifier
 */
export interface logServiceRecord extends ActionDefinition<logServiceRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logServiceRecord';
    description: 'Create or update a service record entry, normalizing diagnostics and labor/parts data from the AutoRepair-LLM pipeline.';
    displayName: 'Log Service Record';
    modifiedEntities: {
      ServiceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logServiceRecord.ParamsDefinition;
    rid: 'ri.action.log-service-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-service-record';

    signatures: logServiceRecord.Signatures;
  };
  apiName: 'logServiceRecord';
  type: 'action';
  unsanitizedApiName: 'log-service-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const logServiceRecord: logServiceRecord = {
  apiName: 'logServiceRecord',
  type: 'action',
  unsanitizedApiName: 'log-service-record',
  osdkMetadata: $osdkMetadata,
};
