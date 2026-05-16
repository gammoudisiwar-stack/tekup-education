import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { MatchService } from 'src/app/services/match.service';

@Component({
  selector: 'app-matches-table',
  templateUrl: './matches-table.component.html',
  styleUrls: ['./matches-table.component.css']
})
export class MatchesTableComponent implements OnInit {

  matchesTab = []
  id:any;
  matchForm:FormGroup;


  constructor(
    private matchService:MatchService,
     private router:Router
    ) { }

  ngOnInit() {
    this.getAllMatches()
    //this.matchService.getAllMatches().subscribe();
  }

  getAllMatches(){
   this.matchesTab = JSON.parse(localStorage.getItem("matches") || '[]')
    //this.matchService.getAllMatches().subscribe;
  }

  deleteMatch(id){
    this.matchService.deleteMatch(id).subscribe;
  }
  goToDisplay(id){
    this.router.navigate([`matchInfo/${id}`]);
  }
  goToEdit(id){
    this.router.navigate([`matchEdit/${id}`]);
  }
}
