
import { Component ,ChangeDetectionStrategy,ChangeDetectorRef, NgModule} from '@angular/core';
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
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-search-by-name',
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
    FormsModule
  ],
  templateUrl: './search-by-name.html',
  styleUrl: './search-by-name.scss'
})

export class SearchByName {
  name: string = '';
  result: any[] = [];

  constructor(private postService: Post, private snackbar: MatSnackBar) {}

  searchByName() {
    if (!this.name.trim()) {
      this.snackbar.open("Please enter a name", "OK");
      return;
    }

    this.postService.searchByName(this.name).subscribe({
      next: (res) => this.result = res,
      error: () => this.snackbar.open("Search failed", "OK")
    });
  }
}
