import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { PlayerService } from 'src/app/services/player.service';

@Component({
  selector: 'app-edit-player',
  templateUrl: './edit-player.component.html',
  styleUrls: ['./edit-player.component.css']
})
export class EditPlayerComponent implements OnInit {

    id: any;
    player:any={};
    playerForm:FormGroup;
      constructor(
        private activatedRouter: ActivatedRoute,
        private playerService: PlayerService )
          
         { }
    
      ngOnInit() {
        this.id=this.activatedRouter.snapshot.paramMap.get("id")
        this.player=this.playerService.getPlayerById(this.id).subscribe();
    
      }
      editPlayer(){
        alert("hello");
        this.playerService.updatePlayer(this.player).subscribe();
      }

}
