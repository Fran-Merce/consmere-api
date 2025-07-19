import { ICollection } from '@common/base/application/dto/collection.interface';
import IEntity from '@common/base/domain/entity.interface';
import { IGetAllOptions } from '@common/base/get-all-options.interface';

interface IRepository<T extends IEntity> {
  /**
   * Retrieves all entities based on the provided options.
   *
   * @param {IGetAllOptions<T>} options - The options to apply to the retrieval.
   * @return {Promise<ICollection<T>>} A promise that resolves to a collection of entities.
   */
  getAll(options: IGetAllOptions<T>): Promise<ICollection<T>>;

  /**
   * Retrieves a single entity by ID and ensures its presence.
   *
   * @param {number} id - The ID of the entity to retrieve.
   * @return {Promise<T>} The retrieved entity.
   */
  getOneByIdOrFail(id: number): Promise<T>;

  /**
   * Retrieves a single entity by ID.
   *
   * @param {number} id - The ID of the entity to retrieve.
   * @return {Promise<T>} The retrieved entity.
   */
  getOneById(id: number): Promise<T>;

  /**
   * Save a single entity.
   *
   * @param {T} entity - The entity to save.
   * @return {Promise<T>} A promise that resolves to the saved entity.
   */
  saveOne(entity: T): Promise<T>;

  /**
   * Update one entity by ID with the given updates, ensuring the operation's success.
   *
   * @param {number} id - The ID of the entity to update.
   * @param {Partial<Omit<T, "id">>} updates - The partial updates to apply to the entity.
   * @return {Promise<T>} The updated entity after the operation.
   */
  updateOneOrFail(id: number, updates: Partial<Omit<T, 'id'>>): Promise<T>;

  /**
   * Deletes one entity by ID and ensures the success of the operation.
   *
   * @param {number} id - The ID of the entity to delete.
   * @return {Promise<void>} A promise that resolves once the entity is deleted.
   */
  deleteOneOrFail(id: number): Promise<void>;
}

export default IRepository;
