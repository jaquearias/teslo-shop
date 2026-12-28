import { Pipe, PipeTransform } from '@angular/core';
import { environment } from 'src/environments/environment.development';

@Pipe({
  name: 'productImage'
})

export class ProductImagePipe implements PipeTransform {

  imagesUrl = environment.baseURL + '/files/product/'

  transform(value: string | string[]): string {

    if ( typeof value === 'string' ) {
      return `${this.imagesUrl}${value}`
    }

    const image = value.at(0)

    if ( !image ) {
      return './assets/images/no-image.jpg'
    }

    return `${this.imagesUrl}${image}`

  }
}
