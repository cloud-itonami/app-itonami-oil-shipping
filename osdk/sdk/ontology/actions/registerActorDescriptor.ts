import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerActorDescriptor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    declaredAt: {
      displayName: 'DeclaredAt';
      multiplicity: false;
      nullable: true;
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
    hasSuccessor: {
      displayName: 'HasSuccessor';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    manifestSizeBytes: {
      displayName: 'ManifestSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Register or update the actor-manifest.jsonld descriptor, including successor and supersedes declarations.
   */
  export interface Params {
    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly declaredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasSuccessor: ActionParam.PrimitiveType<'boolean'>;

    readonly manifestSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register or update the actor-manifest.jsonld descriptor, including successor and supersedes declarations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerActorDescriptor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerActorDescriptor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register or update the actor-manifest.jsonld descriptor, including successor and supersedes declarations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [declaredAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} hasSuccessor
 * @param {ActionParam.PrimitiveType<"integer">} manifestSizeBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerActorDescriptor extends ActionDefinition<registerActorDescriptor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerActorDescriptor';
    description: 'Register or update the actor-manifest.jsonld descriptor, including successor and supersedes declarations.';
    displayName: 'Register Actor Descriptor';
    modifiedEntities: {
      ActorDescriptor: {
        created: true;
        modified: false;
      };
    };
    parameters: registerActorDescriptor.ParamsDefinition;
    rid: 'ri.action.register-actor-descriptor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-actor-descriptor';

    signatures: registerActorDescriptor.Signatures;
  };
  apiName: 'registerActorDescriptor';
  type: 'action';
  unsanitizedApiName: 'register-actor-descriptor';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerActorDescriptor: registerActorDescriptor = {
  apiName: 'registerActorDescriptor',
  type: 'action',
  unsanitizedApiName: 'register-actor-descriptor',
  osdkMetadata: $osdkMetadata,
};
