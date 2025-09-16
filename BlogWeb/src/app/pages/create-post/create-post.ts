import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule, MatChipInputEvent } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { Post } from '../../service/post';
import { MatGridListModule } from '@angular/material/grid-list';
@Component({
  selector: 'app-create-post',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatSnackBarModule,
    CommonModule,
    MatGridListModule
  ],
  templateUrl: './create-post.html',
  styleUrls: ['./create-post.scss']
})
export class CreatePost {
  postForm!: FormGroup;
  tags: string[] = [];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private snackBar: MatSnackBar,
    private postService:Post
  ) {}

  ngOnInit() {
    this.postForm = this.fb.group({
      name: [null, Validators.required],
      content: [null, [Validators.required, Validators.maxLength(5000)]],
      img: [null, Validators.required],
      postedBy: [null, Validators.required]
    });
  }

add(event: MatChipInputEvent) {
  const input = event.chipInput?.inputElement;
  const value = (event.value || '').trim();

  // Add tag
  if (value) {
    this.tags.push(value);
  }

  // Reset the input field
  if (input) {
    input.value = '';
  }
  console.log(this.tags);
}

  remove(tag: string): void {
    const index = this.tags.indexOf(tag);
    if (index >= 0) {
      this.tags.splice(index, 1);
    }
  }

  createPost(){
    const data=this.postForm.value;
    data.tags=this.tags;
    this.postService.createNewPost(data).subscribe(res=>{
      this.snackBar.open("Post Created Succesfully!!!","Ok");
      this.router.navigateByUrl("/");

    },error=>{
      this.snackBar.open("Something Went Wrong!!!","Ok");
    })
  }
}
