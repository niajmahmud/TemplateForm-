import { Directive, Input, OnInit, TemplateRef, ViewContainerRef } from '@angular/core';

interface BookContext{
  $implicit: string
}

@Directive({
  selector: '[bookShow]',
})
export class Show implements OnInit{

  @Input() bookShow!: boolean;  
  constructor(private viewContainer: ViewContainerRef, private templateRef: TemplateRef<BookContext>) {
    console.log("bookshow directive created")
  }

  ngOnInit(): void {
    this.render()
  }


  render(){
    if(this.bookShow){
      this.viewContainer.createEmbeddedView(this.templateRef)
    }
    else{
      this.viewContainer.clear()
    }
  }
}
