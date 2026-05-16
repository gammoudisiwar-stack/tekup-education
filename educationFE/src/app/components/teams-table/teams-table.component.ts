import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { TeamService } from 'src/app/services/team.service';

@Component({
  selector: 'app-teams-table',
  templateUrl: './teams-table.component.html',
  styleUrls: ['./teams-table.component.css']
})
export class TeamsTableComponent implements OnInit {

  teamsTab = []
  id:any;
  teamForm:FormGroup;
  constructor(
    private teamService:TeamService,
     private router:Router
  ) { }


  SaveData(){

    let data={}
  }
  
  ngOnInit() {
    this.getAllTeams()
    //this.playerService.getAllplayers().subscribe();
  }

  getAllTeams(){
   this.teamsTab = JSON.parse(localStorage.getItem("teams") || '[]')
    //this.playerService.getAllplayers().subscribe;
  }

  deletePlayer(id){
    this.teamService.deleteTeam(id).subscribe;
  }
  goToDisplay(id){
    this.router.navigate([`teamInfo/${id}`]);
  }
  goToEdit(id){
    this.router.navigate([`teamEdit/${id}`]);
  }

}
