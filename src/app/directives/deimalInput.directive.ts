import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appDecimalInput]',
})
export class DecimalInputDirective {
  constructor(private el: ElementRef) {}

  @HostListener('input', ['$event']) onInputChange(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    let inputValue = inputElement.value;

    // Remove non-numeric characters except decimal point
    inputValue = inputValue.replace(/[^0-9.]/g, '');

    // Limit digits before the decimal point to 10
    const indexOfDecimal = inputValue.indexOf('.');
    let integerPart = inputValue.slice(0, indexOfDecimal > -1 ? indexOfDecimal : undefined);
    if (integerPart.length > 10) {
      integerPart = integerPart.slice(0, 10);
    }

    // Limit digits after the decimal point to 2
    let decimalPart = '';
    if (indexOfDecimal > -1) {
      decimalPart = inputValue.slice(indexOfDecimal + 1);
      if (decimalPart.length > 2) {
        decimalPart = decimalPart.slice(0, 2);
      }
    }

    // Join the parts back together with a decimal point
    inputValue = decimalPart.length > 0 ? `${integerPart}.${decimalPart}` : integerPart;

    // Update the input value
    inputElement.value = inputValue;
  }
}
