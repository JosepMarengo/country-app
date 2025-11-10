import { Component, inject, linkedSignal, resource, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { SearchInputComponent } from '../../components/search-input/search-input.component';
import { CountryListComponent } from '../../components/country-list/country-list.component';
import { CountryService } from '../../services/country.service';
import { Country } from '../../interfaces/country.interface';
import { first, firstValueFrom, of } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-by-capital-page',
  imports: [SearchInputComponent, CountryListComponent],
  templateUrl: './by-capital-page.component.html',
})
export class ByCapitalPageComponent {
  countryService = inject(CountryService);
  
  activateRoute = inject(ActivatedRoute)
  router = inject(Router)

  queryParam = this.activateRoute.snapshot.queryParamMap.get('query')??''
  
  query = linkedSignal(() => this.queryParam)

        //CON OBSERVABLE
  countryResource = rxResource({
    params: () => ({ query: this.query() }),
    stream: ({ params }) => {
      
      
      if (!params.query) return of([]);

      this.router.navigate(['/country/by-capital',{
        queryParam: {
          query: params.query
        }
      }])

      return this.countryService.searhByCapital(params.query);
    },
  });
}

        //CON PROMESAS
//   loader: async ({ params }) => {
//     if (!params.query) return [];

//     return await firstValueFrom(
//       this.countryService.searhByCapital(params.query)
//     );
//   },
// });

// countryResource = resource({
//   params: () => ({ query: this.query() }),
//   loader: async ({ params }) => {
//     if (!params.query) return [];

//     return await firstValueFrom(
//       this.countryService.searhByCapital(params.query)
//     );
//   },
// });

// isLoading = signal(false)
// isError = signal<string|null>(null)
// countries = signal<Country[]>([])

// onSearch(query: string){
//   if(this.isLoading()) return

//   this.isLoading.set(true)
//   this.isError.set(null)

//   this.countryService.searhByCapital(query)
//     .subscribe({
//       next: (countries) => {
//         this.isLoading.set(false)
//         this.countries.set(countries)
//       },
//       error:(err) => {
//         this.isLoading.set(false)
//         this.countries.set([])
//         this.isError.set(err)

//       },

//     })

//   }
