import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TeamService {
  teamUrl: string ="http://localhost:8082/api/teams";
  constructor(private httpClient: HttpClient) { }

  // Response (team object with Id)
  addTeam(team: any){
    return this.httpClient.post(this.teamUrl, team);
  }
  
  // Response (Array of object)
  getAllTeames(){
    return this.httpClient.get(this.teamUrl);
  }

  // Response : team Object
  getTeamById(id: number){
    // concatination
    // return this.httpClient.get(this.teamUrl + "/" + id);
    return this.httpClient.get(`${this.teamUrl}/${id}`);
  }

  // Response : team Object
  updaTeteam(newteam: any){
    return this.httpClient.put(`${this.teamUrl}/${newteam.id}`, newteam);
  }
  
  deleteTeam(id: any){
    // Response : Boolean
    return this.httpClient.delete(`${this.teamUrl}/${id}`);
  }

  // Search By ScoreOne and ScoreTwo
  // Response : Array of Objets
  searchTeam(team){
    return this.httpClient.post(this.teamUrl, team);
  }

}
