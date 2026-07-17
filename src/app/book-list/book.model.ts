export interface Book {
  id: number;
  name: string;
  author: string;
  publishedYear: Date | null;
  rating: number | null;
  publisher: Partial<Publisher>;
  category: string;
  description: string;
}

export interface Review{

  reviewer: {
     rname: string; 
     rmail: string; 
  }
 
  rrating: number; 
  rtitle: string; 
  rbody: string; 
  rrecommend: boolean; 
}



export interface Publisher {
  publisherName: string;
  publisherType: string;
}

export interface BookCategory{
    title: string; 
    value: string; 

}

export const bookCategories: BookCategory[] = [
  
  {
    title: 'Programming' ,
    value: 'Programming'
  },
  
  {
    title: 'Algorithm' ,
    value: 'Algorithm'
  },
  
  {
    title: 'system Design' ,
    value: 'system Design'
  }
  ,
  
  {
    title: 'Software Engineering' ,
    value: 'Software Engineering'
  }

]

export interface BookPublisherType{
    title: string; 
    value: string; 

}

export const PublisherTypes: BookPublisherType[] = [
  
  {
    title: 'Traditional' ,
    value: 'Traditional'
  },
  
  {
    title: 'SelfPublished' ,
    value: 'SelfPublsihed'
  },
  
  {
    title: 'Academic' ,
    value: 'Academic'
  }
 

]