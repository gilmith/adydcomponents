import {Component, inject, Inject, input, signal} from '@angular/core';
import {AdydMenu} from "../adyd-menu/adyd-menu";
import {MenuItem} from "../model/menu-item";
import {AUTH_SERVICE, AuthService} from "../services/auth-service";
import {AdydSidePanel} from "../adyd-side-panel/adyd-side-panel";
import {AdydLi} from "../model/adyd-li";

@Component({
    imports: [
        AdydMenu,
        AdydSidePanel
    ],
  selector: 'adyd-navbar',
  styleUrl: './adyd-navbar.css',
  templateUrl: './adyd-navbar.html',
})
export class AdydNavbar {
    public  menuElements = input<MenuItem[]>([]);
    public  menuName = signal<string>("User");
    public  logout = input<boolean>(false);
    public listItems = input<AdydLi[]>([]);
    private readonly authService = inject(AUTH_SERVICE);
    private role = signal<string>("User");
    constructor(
    ) {
       this.menuName.set(this.authService.getUser());
       this.role.set(this.authService.getRole());
    }


}
