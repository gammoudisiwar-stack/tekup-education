import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TeamService } from 'src/app/services/team.service';

@Component({
  selector: 'app-team-info',
  templateUrl: './team-info.component.html',
  styleUrls: ['./team-info.component.css']
})
export class TeamInfoComponent implements OnInit {

  id:any;
  constructor(
    private teamService :TeamService,
    private activateRoute: ActivatedRoute) { }

  ngOnInit() {
    this.activateRoute.snapshot.paramMap.get("id");
    console.log("Here id ", this.id);
    this.teamService.getTeamById(this.id).subscribe();

  }

}
