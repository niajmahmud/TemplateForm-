import { Directive, Input, input,  } from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[bookRestrictedWord]',
  providers: [{
     provide: NG_VALIDATORS, 
    useExisting: RestrictedWord, 
    multi: true 
  }
   

  ]
})
export class RestrictedWord implements Validator{
  @Input() bookRestrictedWord: string[] = []; 
  constructor() {
    console.log("Restricted validator Created"); 
  }

  validate(control: AbstractControl): ValidationErrors | null {
    if(!control.value){
      return null
    }
   
    let restrictedWord = this.bookRestrictedWord.map( item => control.value.includes(item)? item: null)
    restrictedWord= restrictedWord.filter(restrictedWordItem => restrictedWordItem !== null); 
   
    if(restrictedWord.length > 0){
      return{
        bookRestrictedWord: restrictedWord.join(',')
      }
    }
    return null 
  }
}
