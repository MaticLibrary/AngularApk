import {Pipe, PipeTransform} from '@angular/core';
import {BlogPost} from '../services/data.service';

@Pipe({
 name: 'filter',
 standalone: true
})
export class FilterTextPipe implements PipeTransform {

 transform(value: BlogPost[] | null | undefined, filterText: string | null | undefined): BlogPost[] {
   if (!value) {
     return [];
   }
   if (!filterText) {
     return value;
   }

   const normalizedFilter = filterText.toLowerCase();

   return value.filter(post => {
     if (!post.text){
      return false;
     }

     return post.text.toLowerCase().includes(normalizedFilter);
   });
 }
}
