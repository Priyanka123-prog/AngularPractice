import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Gallery } from './gallery/gallery';
import { About } from './about/about';
import { Services } from './services/services';
import { Contact } from './contact/contact';
import { Addition } from './addition/addition';
import { Student } from './student/student';
import { Register } from './register/register';
import { ReactiveForm } from './reactive-form/reactive-form';
import { ReactiveFormDemo } from './reactive-form-demo/reactive-form-demo';
import { Product } from './product/product';
import { Cart } from './cart/cart';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { Apipractice } from './apipractice/apipractice';

export const routes: Routes = [
    {path:"",component:Home},
    {path:"gallery",component:Gallery},
    {path:"about",component:About},
    {path:"services",component:Services},
    {path:"contact",component:Contact},
    {path:"addition",component:Addition},
    {path:"student",component:Student},
    {path:"register",component:Register},
    {path:"reactiveForm",component:ReactiveFormDemo},
    {path:"product",component:Product},
    {path:"cart",component:Cart},
    {path:"login",component:Login},
    {path:"dashboard",component:Dashboard},
    {path:"apipractice",component:Apipractice},
];
