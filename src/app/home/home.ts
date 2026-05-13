import { Component } from '@angular/core';
import { Carousel } from "../carousel/carousel";
import { Accordian } from "../accordian/accordian";
import { District } from "../district/district";

@Component({
  selector: 'app-home',
  imports: [Carousel, Accordian, District],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
