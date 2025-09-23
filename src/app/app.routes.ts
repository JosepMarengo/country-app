import { Routes } from '@angular/router';
import { CountryLayoutComponent } from './country/layouts/CountryLayout/CountryLayout.component';
import { ByCapitalPageComponent } from './country/pages/by-capital-page/by-capital-page.component';
import { ByCountryPageComponent } from './country/pages/by-country-page/by-country-page.component';
import { ByRegionPageComponent } from './country/pages/by-region-page/by-region-page.component';

export const routes: Routes = [
 {
        path: '',
        component: CountryLayoutComponent,
        children:[
          {
            path:'by-capital',
            component: ByCapitalPageComponent
          },
          {
            path:'by-country',
            component: ByCountryPageComponent
          },
          {
            path:'by-region',
            component: ByRegionPageComponent
          },
          {
            path: '**',
            redirectTo: ''
          },
        ]
    },
];
