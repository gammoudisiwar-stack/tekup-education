import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-result',
  templateUrl: './result.component.html',
  styleUrls: ['./result.component.css']
})
export class ResultComponent implements OnInit {

  @Input() matchInput: any;

  constructor() { }

  ngOnInit() {
  }

  compare(a,b){
    if (a>b) {
      return ["Win", "Green"]
    }
    else if (a<b) {
      return ["Loss", "Yellow"]
    }
    else {
      return ["Draw", "Blue"]
    }
  }

}
