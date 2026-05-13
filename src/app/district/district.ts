import { Component } from '@angular/core';
import { Carousel } from "../carousel/carousel";
import { Accordian } from "../accordian/accordian";

@Component({
  selector: 'app-district',
  imports: [Carousel, Accordian],
  templateUrl: './district.html',
  styleUrl: './district.css',
})
export class District {}
