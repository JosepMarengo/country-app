import {  Routes } from '@angular/router';
import { ByCapitalPageComponent } from './pages/by-capital-page/by-capital-page.component';
import { CountryLayoutComponent } from './layouts/CountryLayout/CountryLayout.component';


 
 
export const countryRoutes: Routes = [

    {
        path: '',
        component: CountryLayoutComponent,
        children:[
            {
                path: 'by-capital',
                component:ByCapitalPageComponent
            },
            {
                path: 'by-country',
                component:ByCapitalPageComponent
            },
            {
                path: 'by-region',
                component:ByCapitalPageComponent
            },
            {
                path: 'by/:code',
                component:ByCapitalPageComponent
            },
            
            {
                path:'**',
                redirectTo: 'by-capital'
            }
        ]
    }
]

export default countryRoutes