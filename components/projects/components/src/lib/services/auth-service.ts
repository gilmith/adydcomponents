import {InjectionToken} from "@angular/core";

export interface AuthService {

    hasPermission(permission: string[]): boolean;
    logout(): void;
    getUser(): string;
    getRole(): string;
}

export const AUTH_SERVICE: InjectionToken<AuthService> = new InjectionToken('AUTH_SERVICE');
