import { ChangeDetectionStrategy, Component, output, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, MatFormFieldModule, MatInputModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchBarComponent {
  readonly search = output<string>();

  readonly value = signal<string>('');

  private debounceHandle: any;

  constructor() {
    effect(() => {
      const v = this.value();
      clearTimeout(this.debounceHandle);
      this.debounceHandle = setTimeout(() => this.search.emit(v.trim()), 300);
    });
  }

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement | null;
    this.value.set(target?.value ?? '');
  }
}


