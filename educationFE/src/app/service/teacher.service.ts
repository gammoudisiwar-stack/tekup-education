import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class teacherService {

    // definir api/teacheres 
    // BE_URL
    teacherUrl: string ="http://localhost:8082/api/teacher";
    constructor(private httpClient: HttpClient) { }
  
    // Response (teacher object with Id)
    addteacher(teacher: any){
      return this.httpClient.post(this.teacherUrl, teacher);
    }
    
    // Response (Array of object)
    getAllteacheres(){
      return this.httpClient.get(this.teacherUrl);
    }
  
    // Response : teacher Object
    getteacherById(id: number){
      // concatination
      // return this.httpClient.get(this.teacherUrl + "/" + id);
      return this.httpClient.get(`${this.teacherUrl}/${id}`);
    }
  
    // Response : teacher Object
    updateteacher(newteacher: any){
      return this.httpClient.put(`${this.teacherUrl}`, newteacher);
    }
    
    deleteteacher(id: any){
      // Response : Boolean
      return this.httpClient.delete(`${this.teacherUrl}/${id}`);
    }
  
    // Search By ScoreOne and ScoreTwo
    // Response : Array of Objets
    searchteacher(teacher){
      return this.httpClient.post(this.teacherUrl, teacher);
    }
  
  }
