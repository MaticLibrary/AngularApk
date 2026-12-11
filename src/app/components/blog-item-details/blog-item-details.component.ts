import {Component, OnInit, signal} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {DataService} from "../../services/data.service";


@Component({
 selector: 'app-blog-item-details',
 standalone: true,
 imports: [],
 templateUrl: './blog-item-details.component.html',
 styleUrl: './blog-item-details.component.css'
})
export class BlogItemDetailsComponent implements OnInit {
  public image = signal('');
  public text = signal('');


 constructor(private service: DataService, private route: ActivatedRoute) {
 }


 ngOnInit() {
   this.route.paramMap.subscribe(params => {
     const id = params.get('id');
     if (!id) return;


     this.service.getById(id).subscribe((res: any) => {
        this.image.set(res.image);
        this.text.set(res.text);
     });
   });
 
}
}