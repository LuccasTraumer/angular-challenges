import { Component } from '@angular/core';
import { TransformPipe } from './transform.pipe';

@Component({
  selector: 'app-root',
  template: `
    @for (person of persons; track person) {
      {{ { name: person, index: $index } | transform }}
    }
  `,
  imports: [TransformPipe],
})
export class AppComponent {
  persons = ['toto', 'jack'];
}
