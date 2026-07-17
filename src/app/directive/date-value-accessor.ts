import { Directive, ElementRef } from '@angular/core';
import { ControlValueAccessor, NG_VALIDATORS, NG_VALUE_ACCESSOR } from '@angular/forms';

@Directive({
  selector: 'input[type=date][ngModel]',
  standalone: true,

  providers: [
    {
      provide: NG_VALUE_ACCESSOR, 
      useExisting: DateValueAccessor,
      multi: true

    }, 
   
  ], 
   host: {
      '(input)': 'handleOnInput($event)'
    }
})
export class DateValueAccessor implements ControlValueAccessor {
   private onChange!: Function;
   private onTouche!: Function; 
   
   constructor(private elementRef: ElementRef<HTMLInputElement>) {

   

    }
     handleOnInput(event: Event){

      const element = event?.target as HTMLInputElement
     this.onChange(element.value); 
     this.onTouche(); 

  }  writeValue(obj: any): void {
   // throw new Error('Method not implemented.');
   this.elementRef.nativeElement.value = obj; 
  }
  registerOnChange(fn: any): void {
    //throw new Error('Method not implemented.');
    console.log("registeronchange called"); 
    this.onChange = fn; 
  }
  registerOnTouched(fn: any): void {

    this.onTouche = fn; 
    //throw new Error('Method not implemented.');
  }
  setDisabledState?(isDisabled: boolean): void {
   // throw new Error('Method not implemented.');
   this.elementRef.nativeElement.disabled
  }
}
