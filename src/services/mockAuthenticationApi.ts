import type { User } from "../types/user";

const testUser1 : User = {
    id : 1,
    email : "user1@testUser.com",
    password : "user1",
    name : "Robert",
    role : "User"
};

const testUser2 : User = {
    id : 2,
    email : "user2@testUser.com",
    password : "user2",
    name : "Fritzwilliam",
    role : "User"
};
const testUser3 : User = {
    id : 3,
    email : "admin@testUser.com",
    password : "admin",
    name : "Admin",
    role : "Admin"
};
const testUsers = [testUser1, testUser2, testUser3];

export function getUser (email : string) {
    const user = testUsers.filter((user)=>(user.email === email));
    const authToken = generateAuthToken();
    if (user.length === 0){
        throw Error;
    }
    else {
        return {authToken, user: user[0]};
    }
}
type LoginResponse =
     [false]  | [true, { authToken: string; user: User }];
     
export function login (email : string, password : string) : LoginResponse {
    const user = testUsers.filter((user)=>((user.email === email) && (user.password === password)));
    const authToken = generateAuthToken();
    if (user.length === 0){
        return [false];
    }
    else {
        return [true, {authToken, user: user[0]}] as const;
    }
}

function generateAuthToken () {
    return Math.random().toString(36).substring(2);
}
