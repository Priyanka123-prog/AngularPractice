import { Service } from '@angular/core';

@Service()
export class User {
    private userName:string="priyanka";
    constructor(){}
    getUserName(){
        return this.userName;
    }
    setUserName(name:string){
        this.userName=name;
    }
}
