import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reverse',
})
export class ReversePipe implements PipeTransform {
  transform(value: number,rate:number = 92.98): number {
     if(!value) return 0.0;
     return value/rate;
  }
}
