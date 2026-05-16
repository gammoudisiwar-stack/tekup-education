import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MatchService {
  // definir api/matches 
  matchUrl: string ="http://localhost:8082/api/matches";
  constructor(private httpClient: HttpClient) { }

  // Response (match object with Id)
  addMatch(match: any){
    return this.httpClient.post(this.matchUrl, match);
  }
  
  // Response (Array of object)
  getAllMatches(){
    return this.httpClient.get(this.matchUrl);
  }

  // Response : Match Object
  getMatchById(id: number){
    // concatination
    // return this.httpClient.get(this.matchUrl + "/" + id);
    return this.httpClient.get(`${this.matchUrl}/${id}`);
  }

  // Response : Match Object
  updateMatch(newMatch: any){
    return this.httpClient.put(`${this.matchUrl}/${newMatch.id}`, newMatch);
  }
  
  deleteMatch(id: any){
    // Response : Boolean
    return this.httpClient.delete(`${this.matchUrl}/${id}`);
  }

  // Search By ScoreOne and ScoreTwo
  // Response : Array of Objets
  searchMatch(match){
    return this.httpClient.post(this.matchUrl, match);
  }

}
