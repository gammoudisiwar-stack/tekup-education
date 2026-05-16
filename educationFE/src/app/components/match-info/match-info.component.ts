import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatchService } from 'src/app/services/match.service';

@Component({
  selector: 'app-match-info',
  templateUrl: './match-info.component.html',
  styleUrls: ['./match-info.component.css']
})
export class MatchInfoComponent implements OnInit {
  id:any;
  constructor(
    private matchService :MatchService,
    private activateRoute: ActivatedRoute) { }

  ngOnInit() {
    this.activateRoute.snapshot.paramMap.get("id");
    console.log("Here id ", this.id);
    this.matchService.getMatchById(this.id).subscribe();

  }

}
