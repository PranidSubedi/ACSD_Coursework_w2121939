import type { User } from "../types/user";

const testUser1 : User = {
    id : 1,
    email : "admin@testUser.com",
    role : "admin"
};

const testUser2 : User = {
    id : 2,
    email : "user@testUser.com",
    role : "user"
};

export function getUsers () {
    return [testUser1,testUser2];
}

