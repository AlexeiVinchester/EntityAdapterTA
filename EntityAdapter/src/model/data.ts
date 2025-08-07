import type { IUpdate } from "./EntityAdapter";

export type TEntityId = string;

export interface IUser {
  id: TEntityId;
  name: string;
  email: string;
}

const defaultUsers: IUser[] = [
  {
    id: "u1",
    name: "Alexei",
    email: "alexei@gmail.com"
  },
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
    id: "u6",
    name: "Vladislav",
    email: "vladislav@gmail.com"
  },
];

const usersChanges: IUpdate<IUser>[] = [
  {
    id: "u1",
    changes: {
      email: "testUpdate@gmail.com"
    },
  },
  {
    id: "u2",
    changes: {
      email: "testUpdate@gmail.com"
    }
  },
  {
    id: "u3",
    changes: {
      email: "testUpdate@gmail.com"
    }
  },
  {
    id: "u8",
    changes: {
      email: "testUpdate@gmail.com"
    }
  },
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
];

export { defaultUsers, usersChanges };