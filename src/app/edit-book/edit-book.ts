import { publishFacade } from '@angular/compiler';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule, NgModel, NgModelGroup } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { Book, bookCategories, BookCategory, BookPublisherType, PublisherTypes } from '../book-list/book.model';
import { BooksService } from '../services/books.service';
import { H2Highlight } from '../directive/h2-highlight';
import { RestrictedWord } from '../directive/restricted-word';
import { DateValueAccessor } from '../directive/date-value-accessor';
import { RatingInput } from '../shared/rating-input/rating-input';

@Component({
  selector: 'app-edit-book',
  imports: [RouterLink, FormsModule, H2Highlight, RestrictedWord, DateValueAccessor, RatingInput],
  templateUrl: './edit-book.html',
  styleUrl: './edit-book.scss',
})
export class EditBook implements OnInit {

  PublisherType: BookPublisherType[] = PublisherTypes


  bookCategories: BookCategory[] = bookCategories

  book: Book = {
      id: 0,
      name: '',
      author: '',
      publishedYear: null,
      rating: null,
      publisher: {
        publisherName: '', 
        publisherType: ''
      },
      category: '',
      description: ''
  }

  constructor(private route: ActivatedRoute, private bookService: BooksService, 
    private cdr: ChangeDetectorRef, 
    private router: Router
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe(paramMap => {
      const bookId = Number(paramMap.get('id'));
      if (!bookId) return;
      this.getBook(bookId); 
      
    });
  }

  getBook(id: number){
    this.bookService.getBook(id).subscribe( res => {
      this.book = res; 
      this.cdr.detectChanges(); 
    })
  }

  saveBook() {
    this.bookService.save(this.book).subscribe(res =>{
      console.log(res)
      this.router.navigate(['/books'])
    })

    
  }
  checkH1(h1: HTMLHeadElement){
      console.log(h1)
    }
    checkNameNgMOdel(ngM: NgModel){
      console.log(ngM)
    }
     checkNgMOdelGroup(ngMGroup: NgModelGroup){
      console.log(ngMGroup)
    }
}