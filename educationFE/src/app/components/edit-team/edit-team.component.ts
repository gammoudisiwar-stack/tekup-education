import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MatchService } from 'src/app/services/match.service';
import { TeamService } from 'src/app/services/team.service';

@Component({
  selector: 'app-edit-team',
  templateUrl: './edit-team.component.html',
  styleUrls: ['./edit-team.component.css']
})
export class EditTeamComponent implements OnInit {
  id: any;
  team:any={};
  teamForm:FormGroup;
    constructor(
      private activatedRouter: ActivatedRoute,
      private teamService:TeamService )
        
       { }
  
    ngOnInit() {
      this.id=this.activatedRouter.snapshot.paramMap.get("id")
      this.team=this.teamService.getTeamById(this.id).subscribe();
  
    }
    editMatch(){
      alert("hello");
      this.teamService.updaTeteam(this.team).subscribe();
    }
  

}
