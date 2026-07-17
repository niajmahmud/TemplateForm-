import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[bookHighlight]',
})
export class Highlight implements OnInit{


  @Input() rating = 0; 

  constructor(private element: ElementRef) {
    
    console.log("bookHighligh derective created", this.element)
  }

  ngOnInit(): void {
    this.applyStyle(); 
    
  }

  applyStyle(){
    if(this.rating >= 4){
      this.element.nativeElement.style.backgroundColor = 'green'

    }else if(this.rating >= 3){
      this.element.nativeElement.style.backgroundColor = 'gray'
    }

  }
}
