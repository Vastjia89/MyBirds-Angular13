import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {
  year = new Date().getFullYear();

  qpWomen = { category: "women's clothing" };
  qpMen = { category: "men's clothing" };
  qpJewelery = { category: 'jewelery' };
}
