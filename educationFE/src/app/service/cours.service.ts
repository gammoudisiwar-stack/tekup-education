import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CoursService {

    // definir api/courses 
    // BE_URL
    coursUrl: string ="http://localhost:8082/api/cours";
    constructor(private httpClient: HttpClient) { }
  
    // Response (cours object with Id)
    addcours(cours: any){
      return this.httpClient.post(this.coursUrl, cours);
    }
    
    // Response (Array of object)
    getAllcourses(){
      return this.httpClient.get(this.coursUrl);
    }
  
    // Response : cours Object
    getcoursById(id: number){
      // concatination
      // return this.httpClient.get(this.coursUrl + "/" + id);
      return this.httpClient.get(`${this.coursUrl}/${id}`);
    }
  
    // Response : cours Object
    updatecours(newcours: any){
      return this.httpClient.put(`${this.coursUrl}`, newcours);
    }
    
    deletecours(id: any){
      // Response : Boolean
      return this.httpClient.delete(`${this.coursUrl}/${id}`);
    }
  
    // Search By ScoreOne and ScoreTwo
    // Response : Array of Objets
    searchcours(cours){
      return this.httpClient.post(this.coursUrl, cours);
    }
  
  }
