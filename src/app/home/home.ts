import { Component, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'book-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit{

  constructor(){
    console.log('constructor called')
  }
  ngOnInit(): void {
    console.log("ngOnInit life called")
  }
}
