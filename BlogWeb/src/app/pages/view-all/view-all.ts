import { Component ,ChangeDetectionStrategy,ChangeDetectorRef} from '@angular/core';
import { Post } from '../../service/post';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule, MatChipInputEvent } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatGridList,MatGridTile } from '@angular/material/grid-list';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-view-all',
  imports: [    
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatSnackBarModule,
    CommonModule,
    MatGridList,
    MatGridTile,
    RouterLink
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './view-all.html',
  styleUrl: './view-all.scss'
})
export class ViewAll {

  allPosts:any[]=[];

  constructor(private postService:Post,private snackbar:MatSnackBar,private cdr:ChangeDetectorRef){}

  ngOnInit(){
    this.getAllPosts();
    
  }
  getAllPosts(){
    this.postService.getAllPosts().subscribe(res=>{
        console.log(res);
        this.allPosts=res;
        this.cdr.markForCheck();
    },error=>{
      this.snackbar.open("Something went Wrong!!!","Ok");
    })
  }

}
