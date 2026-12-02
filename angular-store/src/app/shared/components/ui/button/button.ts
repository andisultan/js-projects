import { Component, computed, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'button[appButton], a[appButton]',
  standalone: true,
  template: `
    @if (loading()) {
      <span class="spinner" aria-hidden="true"></span>
    }
    <ng-content />
  `,
  styleUrl: './button.css',
  host: {
    '[class]': 'classes()',
    '[attr.disabled]': 'isDisabled() ? true : null',
    '[attr.aria-busy]': 'loading()',
  },
})
export class UIButton {
  variant = input<ButtonVariant>('primary');
  size = input<ButtonSize>('md');
  loading = input<boolean>(false);
  disabled = input<boolean>(false);

  protected isDisabled = computed(() => this.disabled() || this.loading());

  protected classes = computed(() => {
    return `btn btn-${this.variant()} btn-${this.size()}`;
  });
}
