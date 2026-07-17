import { Component } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'book-rating-input',
  imports: [],
  templateUrl: './rating-input.html',
  styleUrl: './rating-input.scss',

  providers: [
    {
      provide: NG_VALUE_ACCESSOR, 
      useExisting: RatingInput, 
      multi: true 
    }
  ]
})
export class RatingInput implements ControlValueAccessor{
  
  stars = [1,2,3,4,5];
  currentRating = 5;
  isDisabled = false;

  onChange!: Function;
  onTouch!: Function; 
  setRating(rating: number){
    if(this.isDisabled){
      return; 
    }

    this.currentRating = rating; 
    this.onChange(rating); 
    this.onTouch(); 
  }


  writeValue(obj: any): void {
    this.currentRating = obj; 
  

  }
  registerOnChange(fn: any): void {
    this.onChange = fn; 

  }
  registerOnTouched(fn: any): void {
    this.onTouch = fn; 

  }
  setDisabledState?(isDisabled: boolean): void {
    this.isDisabled = isDisabled; 
    
  }
  
}