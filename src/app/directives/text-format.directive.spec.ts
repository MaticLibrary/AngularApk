import { ElementRef } from '@angular/core';
import { TextFormatDirective } from './text-format.directive';

describe('TextFormatDirective', () => {
  it('converts the input value to lowercase on blur', () => {
    const input = document.createElement('input');
    input.value = 'Angular';
    const directive = new TextFormatDirective(new ElementRef(input));

    directive.onBlur();

    expect(input.value).toBe('angular');
  });
});
