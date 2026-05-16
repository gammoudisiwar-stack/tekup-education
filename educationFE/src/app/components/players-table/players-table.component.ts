import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { PlayerService } from 'src/app/services/player.service';

@Component({
  selector: 'app-players-table',
  templateUrl: './players-table.component.html',
  styleUrls: ['./players-table.component.css']
})
export class PlayersTableComponent implements OnInit {

  playersTab = []
  id:any;
  playerForm:FormGroup;
  constructor(
    private playerService:PlayerService,
     private router:Router
  ) { }


  SaveData(){

    let data={}
  }
  
  ngOnInit() {
    this.getAllplayers()
    //this.playerService.getAllplayers().subscribe();
  }

  getAllplayers(){
   this.playersTab = JSON.parse(localStorage.getItem("players") || '[]')
    //this.playerService.getAllplayers().subscribe;
  }

  deletePlayer(id){
    this.playerService.deleteplayer(id).subscribe;
  }
  goToDisplay(id){
    this.router.navigate([`playerInfo/${id}`]);
  }
  goToEdit(id){
    this.router.navigate([`playerEdit/${id}`]);
  }

}
