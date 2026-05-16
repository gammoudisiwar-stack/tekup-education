import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.css']
})
export class BlogComponent implements OnInit {

  articleTab = [
    { id: 1, title: "titre 1", description: "description 1", date: "05/02/2023"},
    { id: 2, title: "titre 2", description: "description 2", date: "04/02/2023"},
  ];  


  constructor() { }

  ngOnInit() {
  }

}
