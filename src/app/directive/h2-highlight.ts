import { Directive, ElementRef, OnInit } from '@angular/core';

@Directive({
  selector: '[bookH2Highlight], h2',
})
export class H2Highlight implements OnInit {
  constructor(private elementRef: ElementRef<HTMLHeadingElement>) {}

  ngOnInit(): void {
    this.elementRef.nativeElement.style.backgroundColor = 'blue'
  }
}
