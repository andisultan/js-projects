import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import type { Observable } from 'rxjs';
import type { Post, PostsResponse } from './types';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'https://dummyjson.com/posts';

  getAll(limit = 12, skip = 0): Observable<PostsResponse> {
    return this.http.get<PostsResponse>(this.apiUrl, {
      params: {
        limit,
        skip,
      },
    });
  }

  getById(id: number): Observable<Post> {
    return this.http.get<Post>(`${this.apiUrl}/${id}`);
  }
}
