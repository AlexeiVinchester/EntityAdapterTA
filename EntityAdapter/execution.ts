import { defaultUsers, usersChanges, type IUser } from "./data";
import { createEntityAdapter } from "./EntityAdapter";

const userAdapter = createEntityAdapter<IUser>();
let userState = userAdapter.getInitialState();
console.log("Initial state: ", userState);

userState = userAdapter.addOne(userState, defaultUsers[0]);
console.log("State after addOne method: ", userState);

userState = userAdapter.addMany(userState, defaultUsers.slice(1, 3));
console.log("State after addMany method: ", userState);

userState = userAdapter.addManyWithAddOne(userState, defaultUsers.slice(3, 6));
console.log("State after addManyWithAddOne method: ", userState);

userState = userAdapter.updateOne(userState, usersChanges[0]);

console.log("State after updateOne method: ", userState);

userState = userAdapter.updateMany(userState, usersChanges.slice(1, 3));

console.log("State after updateMany method: ", userState);

userState = userAdapter.updateManyWithUpdateOne(userState, usersChanges.slice(4, 6));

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

userState = userAdapter.removeAll(userState);
console.log("UserState after remove all: ", userState);

userState = userAdapter.setAll(userState, defaultUsers);
console.log("New user state with all users: ", userState);