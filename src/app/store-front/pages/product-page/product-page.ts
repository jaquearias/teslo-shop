import { Component, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ProductCarousel } from '@products/components/product-carousel/product-carousel';
import { ProductsService } from '@products/services/products.service';

@Component({
  selector: 'app-product-page',
  imports: [ProductCarousel],
  templateUrl: './product-page.html',
})
export class ProductPage {
  private route = inject(ActivatedRoute);
  private params = toSignal(this.route.paramMap);


  productService = inject(ProductsService);

  productResource = rxResource({
    request: () => this.params()?.get('idSlug') ?? undefined,
    loader: ({ request: idSlug }) =>
      this.productService.getProductByIdSlug(idSlug),
  });
}
