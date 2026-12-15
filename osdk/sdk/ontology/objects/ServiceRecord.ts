import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Technician } from './Technician.js';
import type { RepairBay } from './RepairBay.js';
import type { SafetyConcern } from './SafetyConcern.js';
import type { PartsOrder } from './PartsOrder.js';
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

export namespace ServiceRecord {
  export type PropertyKeys =
    | 'completedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'hasSafetyConcern'
    | 'laborHours'
    | 'partsCost'
    | 'serviceCategory'
    | 'updatedAt'
    | 'validationDigest'
    | 'vehicleIdentifier';

  export interface Links {
    readonly bay: RepairBay.ObjectSet;
    readonly partsOrder: PartsOrder.ObjectSet;
    readonly safetyConcern: SafetyConcern.ObjectSet;
    readonly technician: Technician.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'HasSafetyConcern'
     */
    readonly hasSafetyConcern: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LaborHours'
     */
    readonly laborHours: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PartsCost'
     */
    readonly partsCost: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceCategory'
     */
    readonly serviceCategory: $PropType['string'] | undefined;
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
     *   display name: 'VehicleIdentifier'
     */
    readonly vehicleIdentifier: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ServiceRecord, ServiceRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ServiceRecord.Props = keyof ServiceRecord.Props,
  > = $Osdk.Instance<ServiceRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ServiceRecord.Props = keyof ServiceRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ServiceRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ServiceRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ServiceRecord.ObjectSet;
    props: ServiceRecord.Props;
    linksType: ServiceRecord.Links;
    strictProps: ServiceRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ServiceRecord';
    description: 'A logged record of maintenance or repair work performed on a vehicle, including diagnostics, parts used, and labor hours.';
    displayName: 'Service Record';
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
      bay: $ObjectMetadata.Link<RepairBay, true>;
      partsOrder: $ObjectMetadata.Link<PartsOrder, true>;
      safetyConcern: $ObjectMetadata.Link<SafetyConcern, true>;
      technician: $ObjectMetadata.Link<Technician, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'HasSafetyConcern'
       */
      hasSafetyConcern: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LaborHours'
       */
      laborHours: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PartsCost'
       */
      partsCost: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceCategory'
       */
      serviceCategory: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'VehicleIdentifier'
       */
      vehicleIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ServiceRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ServiceRecord = {
  type: 'object',
  apiName: 'ServiceRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ServiceRecord',
  },
} satisfies ServiceRecord & { internalDoNotUseMetadata: { rid: string } } as ServiceRecord;
