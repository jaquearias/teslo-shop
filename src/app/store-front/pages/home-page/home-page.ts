import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ProductCard } from '@products/components/product-card/product-card';
import { ProductsService } from '@products/services/products.service';

@Component({
  selector: 'app-home-page',
  imports: [ProductCard],
  templateUrl: './home-page.html',
})
export class HomePage {

  productService = inject(ProductsService);

  producstResource = rxResource({
    request: () => ({}),
    loader: ({request}) => {
      return this.productService.getProducts({
      });
    }
  })

}
