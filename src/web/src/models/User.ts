import { api } from "@hboictcloud/api";
import * as bcrypt from "bcryptjs";

export class User {
    private _user_id: number;
    private _email: string;
    private _password: string;
    private _firstName: string;
    private _lastName: string;

    public constructor(user_id: number, email: string, password: string, firstName: string, lastName: string) {
        this._user_id = user_id;
        this._email = email;
        this._password = password;
        this._firstName = firstName;
        this._lastName = lastName;
    };
    
    public get id(): number {
        return this._user_id;
    }

    public set id(id: number) {
        this._user_id = id;
    }

    public get email(): string {
        return this._email;
    };

    public set email(email: string) {
        this._email = email;
    };

    public get password(): string {
        return this._password;
    };

    public set password(password: string) {
        this._password = password;
    };

    public get first_name(): string {
        return this._firstName;
    };

    public set first_name(first_name: string) {
        this._firstName = first_name;
    };

    public get last_name(): string {
        return this._lastName;
    };

    public set last_name(last_name: string) {
        this._lastName = last_name;
    };
}
