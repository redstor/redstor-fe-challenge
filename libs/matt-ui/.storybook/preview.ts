import 'zone.js';

import { moduleMetadata } from '@storybook/angular';
import { RouterTestingModule } from '@angular/router/testing';

export const decorators = [
  moduleMetadata({
    imports: [RouterTestingModule]
  })
];
