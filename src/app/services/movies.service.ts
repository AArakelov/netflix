import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, of, tap } from 'rxjs';
import type { Movie } from '@models/movie.model';

@Injectable({ providedIn: 'root' })
export class MoviesService {
  private readonly http = inject(HttpClient);

  // Simple cache using signals
  private readonly moviesCache = signal<Movie[] | null>(null);
  readonly isLoading = signal<boolean>(false);
  readonly lastError = signal<string | null>(null);

  private readonly apiUrl = 'http://localhost:3000/movies';

  getMovies() {
    const cached = this.moviesCache();
    if (cached) {
      return of(cached);
    }

    this.isLoading.set(true);
    this.lastError.set(null);

    return this.http.get<Movie[]>(this.apiUrl).pipe(
      map((movies) => movies ?? []),
      tap((movies) => {
        this.moviesCache.set(movies);
        this.isLoading.set(false);
      }),
      catchError((err) => {
        const message = err?.message ?? 'Failed to load movies';
        this.lastError.set(message);
        this.isLoading.set(false);
        return of<Movie[]>([]);
      })
    );
  }
}


