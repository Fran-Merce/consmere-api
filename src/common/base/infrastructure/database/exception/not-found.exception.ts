class EntityNotFoundException extends Error {
  constructor(id: string | number) {
    super(`Entity with id ${id} not found`);
  }
}

export default EntityNotFoundException;
