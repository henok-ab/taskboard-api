import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {

    //fake user array
    private  users = [
        { id: 1, email: 'test@test.com', Name : 'Test User' },
        { id: 2, email: 'admin@test.com', Name: 'Admin User' },
    ]; 

    validateUser(email: string): any {
        return this.users.find(user => user.email === email);
       }
}