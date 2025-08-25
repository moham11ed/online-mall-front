import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavBar } from "./Components/nav-bar/nav-bar";
import { Footer } from "./Components/footer/footer";
import { Chatbot } from "./AI/chat-bot/chat-bot";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavBar, Footer, Chatbot],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'Mall-Online';
}
