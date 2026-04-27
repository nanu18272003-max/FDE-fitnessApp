import { UserToken } from "./interface";

export function getToken() {
  return "mock-token";
}

export function getUser(token: string): UserToken {
    return {
        sub: "1",
        name: "Anurag",
        avatarUrl: "",
    };
}
