import { Component, computed, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { PostService } from '../../service';
import type { Post } from '../../types';

@Component({
  imports: [RouterLink],
  selector: 'app-archive-blog',
  templateUrl: './archive-blog.html',
})
export class ArchiveBlog implements OnInit {
  private readonly postService = inject(PostService);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  // STATE
  protected readonly posts = signal<Post[]>([]);
  protected readonly isLoading = signal(true);
  protected readonly error = signal<string | null>(null);

  // DERIVED STATE
  protected readonly hasPosts = computed(
    () => this.posts().length > 0
  );

  constructor() {
    this.updateSeo();
  }

  ngOnInit(): void {
    this.loadPosts();
  }

  // FETCH POSTS
  protected loadPosts(): void {
    this.isLoading.set(true);
    this.error.set(null);

    this.postService.getAll(12, 0).subscribe({
      next: (response) => {
        this.posts.set(response.posts);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set('Failed to load articles. Please try again.');
        this.isLoading.set(false);
      },
    });
  }

  // SEO
  private updateSeo(): void {
    const title = 'Blog - Latest Articles & Insights';
    const description =
      'Discover the latest articles, insights, and stories on our blog.';

    this.title.setTitle(title);

    this.meta.updateTag({
      name: 'description',
      content: description,
    });

    this.meta.updateTag({
      name: 'robots',
      content: 'index, follow',
    });

    this.meta.updateTag({
      property: 'og:type',
      content: 'website',
    });

    this.meta.updateTag({
      property: 'og:title',
      content: title,
    });

    this.meta.updateTag({
      property: 'og:description',
      content: description,
    });

    this.meta.updateTag({
      name: 'twitter:card',
      content: 'summary',
    });

    this.meta.updateTag({
      name: 'twitter:title',
      content: title,
    });

    this.meta.updateTag({
      name: 'twitter:description',
      content: description,
    });
  }
}
