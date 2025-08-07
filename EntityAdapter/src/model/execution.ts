import { createEntityAdapter } from "./EntityAdapter";

export interface IUser {
  id: string;
  name: string;
  email: string;
}

const userAdapter = createEntityAdapter<IUser>();
let userState = userAdapter.getInitialState();
console.log("Initial state: ", userState);

userState = userAdapter.addOne(userState, {
  id: "u1",
  name: "Alexei",
  email: "alexei@gmail.com"
});

console.log("State after addOne method: ", userState);

userState = userAdapter.addMany(userState, [
  {
    id: "u2",
    name: "Aliaksandr",
    email: "aliaksandr@gmail.com"
  },
  {
    id: "u3",
    name: "Dmitriy",
    email: "dmitriy@gmail.com"
  },
]);

console.log("State after addMany method: ", userState);

userState = userAdapter.addManyWithAddOne(userState, [
  {
    id: "u4",
    name: "Mikhail",
    email: "mikhail@gmail.com"
  },
  {
    id: "u5",
    name: "Ivan",
    email: "ivan@gmail.com"
  },
  {
    id: "u2",
    name: "Dmitriy",
    email: "dmitriy@gmail.com"
  },
  {
    id: "u6",
    name: "Vladislav",
    email: "vladislav@gmail.com"
  },
]);

console.log("State after addManyWithAddOne method: ", userState);

userState = userAdapter.updateOne(userState, {
  id: "u1",
  changes: {
    email: "testUpdate@gmail.com"
  }
});

console.log("State after updateOne method: ", userState);

userState = userAdapter.updateMany(userState, [
  {
    id: "u3",
    changes: {
      email: "testUpdate@gmail.com"
    }
  },
  {
    id: "u2",
    changes: {
      email: "testUpdate@gmail.com"
    }
  },
  {
    id: "u6",
    changes: {
      email: "testUpdate@gmail.com"
    }
  }
]);

console.log("State after updateMany method: ", userState);

userState = userAdapter.updateManyWithUpdateOne(userState, [
  {
    id: "u4",
    changes: {
      email: "__testUpdate@gmail.com"
    }
  },
  {
    id: "u5",
    changes: {
      email: "__testUpdate@gmail.com"
    }
  },
  {
    id: "u6",
    changes: {
      email: "__testUpdate@gmail.com"
    }
  }
]);

console.log("State after updateManyWithUpdateOne method: ", userState);

const userById = userAdapter.selectById(userState, "u2");
console.log("User with id u2: ", userById);

const allIds = userAdapter.selectIds(userState);
console.log("All ids: ", allIds);

const users = userAdapter.selectAll(userState);
console.log("All users: ", users);

const usersAmount = userAdapter.selectTotal(userState);
console.log("Amount of users: ", usersAmount);

userState = userAdapter.removeOne(userState, "u6");
console.log("UserState after remove u6: ", userState);
console.log("New amount of users: ", userAdapter.selectTotal(userState));

userState = userAdapter.removeMany(userState, ["u5", "u4", "u7"]);
console.log("UserState after remove u5, u4, u7: ", userState);
console.log("New amount of users: ", userAdapter.selectTotal(userState));

userState = userAdapter.removeManyWithRemoveOne(userState, ["u3", "u2"]);
console.log("UserState after remove u3, u2: ", userState);
console.log("New amount of users: ", userAdapter.selectTotal(userState));

export { userAdapter };