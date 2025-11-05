import {ChangeDetectionStrategy, Component, computed, DestroyRef, effect, inject, OnInit, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

import { MoviesService } from '@services/movies.service';
import type { Movie } from '@models/movie.model';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { MovieCardComponent } from './components/movie-card/movie-card.component';
import { MovieDetailsComponent } from './components/movie-details/movie-details.component';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-movies-page',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatGridListModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    SearchBarComponent,
    MovieCardComponent,
  ],
  templateUrl: './movies-page.component.html',
  styleUrl: './movies-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [
    trigger('listStagger', [
      transition(':enter', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(8px)' }),
          stagger(50, animate('200ms ease-out', style({ opacity: 1, transform: 'none' }))),
        ], { optional: true })
      ]),
    ]),
  ],
})
export class MoviesPageComponent implements OnInit {
  private readonly moviesService = inject(MoviesService);
  private readonly dialog = inject(MatDialog);
  private readonly destroyRef = inject(DestroyRef);

  readonly query = signal<string>('');
  readonly movies = signal<Movie[]>([]);

  readonly filtered = computed(() => {
    const q = this.query().toLowerCase();
    const list = this.movies();
    if (!q) return list;
    return list.filter((m) => m.title.toLowerCase().includes(q));
  });

  readonly isLoading = this.moviesService.isLoading;
  readonly error = this.moviesService.lastError;


  ngOnInit(): void {
    this.moviesService.getMovies().pipe(takeUntilDestroyed(this.destroyRef)).subscribe((m) => this.movies.set(m));
  }

  onSearch(value: string) {
    this.query.set(value);
  }

  openDetails(movie: Movie) {
    this.dialog.open(MovieDetailsComponent, {
      data: movie,
      width: '800px',
      maxWidth: '90vw',
      autoFocus: true,
      restoreFocus: true,
    });
  }
}


