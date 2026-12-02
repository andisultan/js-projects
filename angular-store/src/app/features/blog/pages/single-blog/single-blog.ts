import { Component, computed, effect, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { PostService } from '../../service';
import type { Post } from '../../types';

@Component({
  imports: [RouterLink],
  selector: 'app-single-blog',
  templateUrl: './single-blog.html',
})
export class SingleBlog implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly postService = inject(PostService);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  // STATE
  protected readonly post = signal<Post | null>(null);
  protected readonly isLoading = signal(true);
  protected readonly error = signal<string | null>(null);

  // DERIVED STATE
  protected readonly hasPost = computed(
    () => this.post() !== null
  );

  constructor() {
    effect(() => {
      const article = this.post();

      if (!article) return;

      this.updateSeo(article);
    });
  }

  ngOnInit(): void {
    this.loadPost();
  }

  // FETCH POST
  protected loadPost(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
      this.error.set('Invalid article ID.');
      this.isLoading.set(false);
      return;
    }

    this.isLoading.set(true);
    this.error.set(null);

    this.postService.getById(id).subscribe({
      next: (response) => {
        this.post.set(response);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Failed to fetch post:', err);

        this.error.set('Failed to load article. Please try again.');
        this.isLoading.set(false);
      },
    });
  }

  // SEO
  private updateSeo(article: Post): void {
    const pageTitle = `${article.title} | My Blog`;
    const description = article.body.slice(0, 160);

    this.title.setTitle(pageTitle);

    this.meta.updateTag({
      name: 'description',
      content: description,
    });

    this.meta.updateTag({
      name: 'keywords',
      content: article.tags.join(', '),
    });

    this.meta.updateTag({
      name: 'robots',
      content: 'index, follow',
    });

    this.meta.updateTag({
      property: 'og:type',
      content: 'article',
    });

    this.meta.updateTag({
      property: 'og:title',
      content: article.title,
    });

    this.meta.updateTag({
      property: 'og:description',
      content: description,
    });

    this.meta.updateTag({
      property: 'og:url',
      content: `https://yourdomain.com/blog/${article.id}`,
    });

    this.meta.updateTag({
      name: 'twitter:card',
      content: 'summary',
    });

    this.meta.updateTag({
      name: 'twitter:title',
      content: article.title,
    });

    this.meta.updateTag({
      name: 'twitter:description',
      content: description,
    });
  }
}
