import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MatchService } from 'src/app/services/match.service';

@Component({
  selector: 'app-edit-match',
  templateUrl: './edit-match.component.html',
  styleUrls: ['./edit-match.component.css']
})
export class EditMatchComponent implements OnInit {
id: any;
match:any={};
matchForm:FormGroup;
  constructor(
    private activatedRouter: ActivatedRoute,
    private machService:MatchService )
      
     { }

  ngOnInit() {
    this.id=this.activatedRouter.snapshot.paramMap.get("id")
    this.match=this.machService.getMatchById(this.id).subscribe();

  }
  editMatch(){
    alert("hello");
    this.machService.updateMatch(this.match).subscribe();
  }

}
