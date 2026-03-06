import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
// imported observable to the data service file
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class DataService {
  constructor(private httpClient:HttpClient){}

  //created methods and added the student and weather links.
  GetStudentData():Observable<any>{
   return this.httpClient.get('https://api.jsonblob.com/019cc315-2aa3-7762-b03f-7ccabf48824e')
  }
  GetWeatherData():Observable<any>{
    return this.httpClient.get('https://api.openweathermap.org/data/2.5/weather?q=Galway&appid=6a66416403ed8e5e6e762cb8c261f303')
  }
}
