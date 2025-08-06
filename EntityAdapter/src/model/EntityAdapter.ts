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
  removeMany<S extends IEntityState<T>>(state: S, keys: string[]): S;
  removeAll<S extends IEntityState<T>>(state: S): S;
  setAll<S extends IEntityState<T>>(state: S, entities: T[]): S;
}

export function createEntityAdapter<T extends { id: string }>(): IEntityAdapter<T> {
  
  /*
    Return standart structure with allIds and byId empty fields
  */

  function getInitialState(): IEntityState<T> {
    return {
      allIds: [],
      byId: {}
    };
  };

  /*
    If id exist, return old state, if id new, return new state:
    - add new id to allIds
    - add new entity to byId with it's id as key
  */

  function addOne<S extends IEntityState<T>>(state: S, entity: T): S {
    if (state.byId[entity.id]) {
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
  };

  /*
    Сhecks if there are already such entities and filtered only new entities
    If there are no new, return old state
    Return new state:
    - add new ids to allIds
    - add all new entities to byId, old entites are also saved
  */

  function addMany<S extends IEntityState<T>>(state: S, entities: T[]): S {
    const newEntities = entities.filter(entity => !state.allIds.includes(entity.id));

    if (!newEntities.length) {
      return state;
    }

    const newAllIds = newEntities.map(newEntity => newEntity.id);
    const newById = newEntities.reduce<Record<string, T>>((cur, entity) => {
      cur[entity.id] = entity;
      return cur;
    }, {});

    return {
      ...state,
      allIds: [...state.allIds, ...newAllIds],
      byId: { ...state.byId, ...newById }
    };
  };

  /*
    If there are no entities, return empty state
    If there are some entities, return new state with only new entities, all old entities
    are removed
  */

  function setAll<S extends IEntityState<T>>(state: S, entities: T[]): S {
    if (!entities.length) {
      return {
        ...state,
        allIds: [],
        byId: {}
      };
    }

    const newAllIds = entities.map(newEntity => newEntity.id);
    const newById = entities.reduce<Record<string, T>>((cur, entity) => {
      cur[entity.id] = entity;
      return cur;
    }, {});

    return {
      ...state,
      allIds: newAllIds,
      byId:newById
    };
  };

  /* 
    Remove entity by it's id
    - if there are no such id, resurn old state
    - remove id from allIds
    - remove entity from byId
  */

  function removeOne<S extends IEntityState<T>>(state: S, key: string): S {
    if(!state.byId[key]) {
      return state;
    }

    const {[key]: _, ...rest} = state.byId

    return {
      ...state, 
      allIds: state.allIds.filter(oldId => oldId !== key),
      byId: rest
    };
  };

  return {
    addOne,
    addMany,
    setAll,
    getInitialState, 
    removeOne,
  };
};