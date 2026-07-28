import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { Header } from "../../components/header/header";
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main',
  imports: [RouterOutlet, Header, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './main.html',
  styleUrls: ['./main.css'],
})
export class Main {
  public authService = inject(AuthService);
  currentUser = this.authService.currentUser;
}
