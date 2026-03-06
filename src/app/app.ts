import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DataService } from './services/data-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  // created objects to be displayed in the html
  students:any[] = [];
  weather:any[] = [];
  temperature:string = "";
  constructor(private dataService:DataService){ }

  // called the ngOnInit method after inputs have been initialized
  ngOnInit(): void {
    this.dataService.GetStudentData().subscribe(
      (data)=>{
        this.students = data.students;
        console.log(this.students);
      }
    );
    this.dataService.GetWeatherData().subscribe(
      (data)=>{
        this.weather = data.weather;
        this.temperature = (data.main.temp-270).toFixed(2).toString();
        console.log(this.weather);
        console.log(this.temperature)
      }
    );
  }
}
