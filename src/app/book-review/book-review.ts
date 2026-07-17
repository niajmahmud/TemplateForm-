import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Review } from '../book-list/book.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'book-book-review',
  imports: [FormsModule, CommonModule],
  templateUrl: './book-review.html',
  styleUrl: './book-review.scss',
})
export class BookReview {
  submitted = false; 

  review: Review = {

    reviewer:{
          rname: '', 
          rmail: '',
    }, 
 
    rrating: 0, 
    rtitle: '', 
    rbody: '', 
    rrecommend: false 
  }

  save(){
    console.log(this.review); 
  }

  submitReview(form: NgForm){
  
    console.log(form.value); 
    this.submitted = true; 
    
  }
}
