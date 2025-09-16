
import {ActivatedRoute} from '@angular/router';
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
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Comment } from '../../service/comment';
import { ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-view-post',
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
    RouterLink,
    ReactiveFormsModule
  ],
  templateUrl: './view-post.html',
  styleUrl: './view-post.scss'
})
export class ViewPost {
  constructor(private postservice:Post,private snack:MatSnackBar,private activatedRoute:ActivatedRoute,private fb:FormBuilder,private commentService:Comment){}
  postId:any;
  postData:any;
  commentForm!:FormGroup;
  comments:any;
  ngOnInit() {

    this.postId = this.activatedRoute.snapshot.params['id'];
    console.log(this.postId);
    this.getPostById();
    this.commentForm=this.fb.group(
      {
        postedBy:[null,Validators.required],
        content:[null,Validators.required]
      }
    )
  }

  publishComment(){
    const postedBy=this.commentForm.get('postedBy')?.value;
    const content=this.commentForm.get('content')?.value;

    this.commentService.createComment(this.postId,postedBy,content).subscribe(res=>
    {
      this.snack.open("Comment Posted Successfully","Ok");
      this.getCommentsByPost();

    },error=>{
      this.snack.open("Something Went Wrong","Ok");
    }
    )

  }
  getCommentsByPost(){
    this.commentService.getAllCommentsByPost(this.postId).subscribe(res=>{
        this.comments=res;
    },error=>{
      this.snack.open("Something Went Wrong","Ok");
    })
  }

  getPostById(){
    this.postservice.getPostById(this.postId).subscribe(res=>{
      this.postData=res;
      console.log(this.postData);
      this.getCommentsByPost();
    },error=>{
      this.snack.open("Something Went Wrong","Ok")
    })
  }
  likePost(){
    this.postservice.likePost(this.postId).subscribe(res=>{
        this.snack.open("Post Liked Successfully","Ok");
        this.getPostById();
    },error=>{
      this.snack.open("Something went wrong","Ok")
    })
  }


}
