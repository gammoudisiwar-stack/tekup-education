import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PlayerService {
  playerUrl: string ="http://localhost:8082/api/players";
  constructor(private httpClient: HttpClient) { }

  // Response (player object with Id)
  addPlayer(player: any){
    return this.httpClient.post(this.playerUrl, player);
  }
  
  // Response (Array of object)
  getAllPlayers(){
    return this.httpClient.get(this.playerUrl);
  }

  // Response : player Object
  getPlayerById(id: number){
    // concatination
    // return this.httpClient.get(this.playerUrl + "/" + id);
    return this.httpClient.get(`${this.playerUrl}/${id}`);
  }

  // Response : player Object
  updatePlayer(newplayer: any){
    return this.httpClient.put(`${this.playerUrl}/${newplayer.id}`, newplayer);
  }
  
  deleteplayer(id: any){
    // Response : Boolean
    return this.httpClient.delete(`${this.playerUrl}/${id}`);
  }

  // Search By ScoreOne and ScoreTwo
  // Response : Array of Objets
  searchPlayer(player){
    return this.httpClient.post(this.playerUrl, player);
  }

}
