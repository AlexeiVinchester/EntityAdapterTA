interface IUser {
  id: string;
  name: string;
  email: string;
}

interface IEntityState<T> {
  allIds: string[];
  byId: Record<string, T>;
}

interface IUpdate<T> {
  id: string;
  changes: Partial<T>
}

interface IEntityAdapter<T extends { id: string }> {
  getInitialState(): IEntityState<T>,
  addOne<S extends IEntityState<T>>(state: S, entity: T): S;
  addMany<S extends IEntityState<T>>(state: S, entities: T[]): S;
  updateOne<S extends IEntityState<T>>(state: S, update: IUpdate<T>): S;
  updateMany<S extends IEntityState<T>>(state: S, updates: IUpdate<T>[]): S;
  removeOne<S extends IEntityState<T>>(state: S, key: string): S;
  removeOne<S extends IEntityState<T>>(state: S, keys: string[]): S;
  removeAll<S extends IEntityState<T>>(state: S): S;
  setAll<S extends IEntityState<T>>(state: S, entities: T[]): S;
}

export function createEntityAdapter<T extends { id: string }>(): IEntityAdapter<T> {
  function getInitialState(): IEntityState<T> {
    return {
      allIds: [],
      byId: {}
    }
  };

  function addOne<S extends IEntityState<T>>(state: S, entity: T): S {
    if (state.allIds.includes(entity.id)) {
      return state;
    }

    return {
      ...state,
      allIds: [...state.allIds, entity.id],
      byId: {
        ...state.byId,
        [entity.id]: entity,
      }
    };
  }

  function addMany<S extends IEntityState<T>>(state: S, entities: T[]): S {
    const newEntities = entities.filter(entity => !state.allIds.includes(entity.id));

    if (!newEntities.length) {
      return state;
    }

    const newAllIds = newEntities.map(newEntity => newEntity.id);
    const newById = Object.entries(
      entities.map(
        entity => [entity.id, entity]
      )
    );

    return {
      ...state,
      allIds: [...state.allIds, ...newAllIds],
      byId: { ...state.byId, ...newById }
    };
  }

  function setAll<S extends IEntityState<T>>(state: S, entities: T[]): S {
    if (!entities.length) {
      return {
        ...state,
        allIds: [],
        byId: {}
      };
    }

    const newAllIds = entities.map(newEntity => newEntity.id);
    const newById = Object.entries(
      entities.map(
        entity => [entity.id, entity]
      )
    );

    return {
      ...state,
      allIds: newAllIds,
      byId:newById
    }
  }

  return {
    addOne,
    addMany,
    setAll,
    getInitialState
  };
};