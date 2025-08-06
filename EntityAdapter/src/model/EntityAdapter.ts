interface IUser {
  id: string;
  name: string;
  email: string;
}

type TEntityId = string;

interface IEntityState<T> {
  allIds: TEntityId[];
  byId: Record<TEntityId, T>;
}

interface IUpdate<T> {
  id: TEntityId;
  changes: Partial<T>
}


interface IEntityAdapter<T extends { id: TEntityId }> {
  getInitialState(): IEntityState<T>,
  addOne<S extends IEntityState<T>>(state: S, entity: T): S;
  addMany<S extends IEntityState<T>>(state: S, entities: T[]): S;
  addManyWithAddOne<S extends IEntityState<T>>(state: S, entities: T[]): S;
  updateOne<S extends IEntityState<T>>(state: S, update: IUpdate<T>): S;
  updateMany<S extends IEntityState<T>>(state: S, updates: IUpdate<T>[]): S;
  updateManyWithUpdateOne<S extends IEntityState<T>>(state: S, updates: IUpdate<T>[]): S;
  removeOne<S extends IEntityState<T>>(state: S, key: TEntityId): S;
  removeMany<S extends IEntityState<T>>(state: S, keys: TEntityId[]): S;
  removeManyWithRemoveOne<S extends IEntityState<T>>(state: S, keys: TEntityId[]): S;
  removeAll<S extends IEntityState<T>>(state: S): S;
  setAll<S extends IEntityState<T>>(state: S, entities: T[]): S;
  selectAll<S extends IEntityState<T>>(state: S): T[];
  selectIds<S extends IEntityState<T>>(state: S): TEntityId[];
  selectTotal<S extends IEntityState<T>>(state: S): number;
  selectById<S extends IEntityState<T>>(state: S, id: TEntityId): T | undefined;
}

export function createEntityAdapter<T extends { id: TEntityId }>(): IEntityAdapter<T> {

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
    Сhecks if there are already such entities and filters only new entities
    If there are no new, return old state
    Return new state:
    - add new ids to allIds
    - add all new entities to byId, old entites are also saved
  */

  function addMany<S extends IEntityState<T>>(state: S, entities: T[]): S {
    const newEntities = entities.filter(entity => !state.byId[entity.id]);

    if (!newEntities.length) {
      return state;
    }

    const newAllIds = newEntities.map(newEntity => newEntity.id);
    const newById = newEntities.reduce<Record<TEntityId, T>>((cur, entity) => {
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
    The same as addMany, but with addOne
  */

  function addManyWithAddOne<S extends IEntityState<T>>(state: S, entities: T[]): S {
    return entities.reduce((cur, entity) => addOne(cur, entity), state)
  }

  /*
    If there are no entities, return empty state
    If there are some entities, return new state with only new entities, all old entities
    are removed
  */

  function setAll<S extends IEntityState<T>>(state: S, entities: T[]): S {
    if (!entities.length) {
      return {
        ...state,
        ...getInitialState(),
      };
    }

    const newAllIds = entities.map(newEntity => newEntity.id);
    const newById = entities.reduce<Record<TEntityId, T>>((cur, entity) => {
      cur[entity.id] = entity;
      return cur;
    }, {});

    return {
      ...state,
      allIds: newAllIds,
      byId: newById
    };
  };

  /* 
    Remove entity by it's id
    - if there are no such id, resurn old state
    - remove id from allIds
    - remove entity from byId
  */

  function removeOne<S extends IEntityState<T>>(state: S, key: TEntityId): S {
    if (!state.byId[key]) {
      return state;
    }

    const { [key]: _, ...rest } = state.byId;

    return {
      ...state,
      allIds: state.allIds.filter(oldId => oldId !== key),
      byId: rest
    };
  };

  /*
    Remove entities by ids:  
    - if there are no such keys, return old state
    - remove ids from allIds
    - remove entities from byId
  */

  function removeMany<S extends IEntityState<T>>(state: S, keys: TEntityId[]): S {
    if (!keys.some(key => state.byId[key])) {
      return state;
    }

    return {
      ...state,
      allIds: state.allIds.filter(id => !keys.includes(id)),
      byId: Object.fromEntries(
        Object
          .entries(state.byId)
          .filter(([id]) => !keys.includes(id))
      )
    }
  };

  /*
    The same as removeMany, but inside uses removeOne
  */

  function removeManyWithRemoveOne<S extends IEntityState<T>>(state: S, keys: TEntityId[]): S {
    return keys.reduce((cur, key) => removeOne(cur, key), state)
  }

  /*
    Removes all entities from the entity state object
  */

  function removeAll<S extends IEntityState<T>>(state: S): S {
    return {
      ...state,
      ...getInitialState()
    };
  };

  /*
    Update one entity according to changes in IUpdate
    - if there is no such id, return old state
    - update state, and also in byIds update current entity with changes
  */

  function updateOne<S extends IEntityState<T>>(state: S, update: IUpdate<T>): S {
    if(!state.byId[update.id]){
      return state;
    }
    
    return {
      ...state,
      byId: {
        ...state.byId,
        [update.id]: {
          ...state.byId[update.id],
          ...update.changes
        }
      }
    };
  };

  /*
    Update more then one entity
    - check valid updates from state (filter by ids in state)
    - if there are no valid updates, return old state
    - update each id in byId, saving old ids
  */

  function updateMany<S extends IEntityState<T>>(state: S, updates: IUpdate<T>[]): S {
    const validUpdates = updates.filter(update => state.byId[update.id]);

    if(!validUpdates.length) {
      return state;
    }

    return {
      ...state,
      byId: {
        ...state.byId,
        ...validUpdates.reduce<Record<TEntityId, T>>((cur, update) => {
          cur[update.id] = {
            ...state.byId[update.id],
            ...update.changes,
          };

          return cur;
        }, {})
      },
    };
  };

  /*
    UpdateMany with using of updateOne method inside - simple realisation
  */
  function updateManyWithUpdateOne<S extends IEntityState<T>>(state: S, updates: IUpdate<T>[]): S {
    return updates.reduce((cur, update) => updateOne(cur, update), state);
  };

  /*
    Return array of entities in ids order
  */

  function selectAll<S extends IEntityState<T>>(state: S): T[] {
    return state.allIds.map(id => state.byId[id]);
  }

  /*
    Return array of ids
  */

  function selectIds<S extends IEntityState<T>>(state: S): TEntityId[] {
    return state.allIds;
  }

  /*
    Return number of entities in state
  */

  function selectTotal<S extends IEntityState<T>>(state: S): number {
    return state.allIds.length;
  };

  /*
    Return entity by it's id:
    - if there are no such id, return undefined
  */

  function selectById<S extends IEntityState<T>>(state: S, id: TEntityId): T | undefined  {
    return state.byId[id];
  };

  return {
    addOne,
    addMany,
    addManyWithAddOne,
    setAll,
    getInitialState,
    removeOne,
    removeMany,
    removeAll,
    removeManyWithRemoveOne,
    updateOne,
    updateMany,
    updateManyWithUpdateOne,
    selectAll,
    selectIds,
    selectTotal,
    selectById,
  };
};