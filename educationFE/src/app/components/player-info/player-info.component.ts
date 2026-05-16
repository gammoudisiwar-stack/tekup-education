import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PlayerService } from 'src/app/services/player.service';

@Component({
  selector: 'app-player-info',
  templateUrl: './player-info.component.html',
  styleUrls: ['./player-info.component.css']
})
export class PlayerInfoComponent implements OnInit {

id:any;
  constructor(
    private playerService :PlayerService,
    private activateRoute: ActivatedRoute) { }

  ngOnInit() {
    this.activateRoute.snapshot.paramMap.get("id");
    console.log("Here id ", this.id);
    this.playerService.getPlayerById(this.id).subscribe();

  }
}