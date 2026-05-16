import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CourseService {


  // definir l'url du serveur BE 
  backCourseUrl: string ="http://localhost:8090/api/courses";

  constructor(private httpClient: HttpClient) {}

  //Response : Array of objects 
  getAllCourses(){
    return this.httpClient.get(this.backCourseUrl)};

  //Response : object Course with ID
  getCourseById( id : number){
    return this.httpClient.get(`${this.backCourseUrl}/${id}`);
  }

  //Response: course object with ID
  addCourse(course:any){
    return this.httpClient.post(this.backCourseUrl,course);
  }

  updateCourse(newCourse : any){
    return this.httpClient.post(`${this.backCourseUrl}/${newCourse.id}`, newCourse)
  }

  // Response : Boolean
  deleteCourse(id: any){
    return this.httpClient.delete(`${this.backCourseUrl}/${id}`);
  }

    // Search By ScoreOne and ScoreTwo
  // Response : Array of Objets
  searchCourse(course){
    return this.httpClient.post(this.backCourseUrl, course);
  }


}
