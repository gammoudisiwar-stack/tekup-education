import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { PlayerService } from 'src/app/services/player.service';

@Component({
  selector: 'app-players',
  templateUrl: './players.component.html',
  styleUrls: ['./players.component.css']
})
export class PlayersComponent implements OnInit {

  playerForm!: FormGroup;
  playersTab: any=[];

  constructor(private playerService: PlayerService) { }

  ngOnInit() {
    //this.getAllPlayer();
     // this.matchesTab=JSON.parse(localStorage.getItem("matches")|| "");
        this.playerService.getAllPlayers().subscribe();
  }

  getAllPlayers(){
    this.playersTab = JSON.parse(localStorage.getItem("players") || '[]')
  }
}
