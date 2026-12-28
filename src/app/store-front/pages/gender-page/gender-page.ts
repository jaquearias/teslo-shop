import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { routes } from '../../../app.routes';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { ProductsService } from '@products/services/products.service';
import { ProductCard } from '@products/components/product-card/product-card';

@Component({
  selector: 'app-gender-page',
  imports: [ProductCard],
  templateUrl: './gender-page.html',
})
export class GenderPage {

  route = inject(ActivatedRoute);
  productService = inject(ProductsService);

  gender = toSignal(
    this.route.params.pipe(
      map( ({ gender }) => gender )
    )
  );

  productsResource = rxResource({
    request: () => ({gender: this.gender()}),
    loader: ({request}) => {
      return this.productService.getProducts({
        gender: request.gender,
      });
    }
  })
}
