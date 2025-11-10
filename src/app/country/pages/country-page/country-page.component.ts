import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { CountryService } from '../../services/country.service';
import { NoFoundComponent } from '../../../shared/components/footer/no-found/no-found.component';
import { CountryInformationComponent } from './country-information/country-information.component';

@Component({
  selector: 'app-country-page',
  imports: [NoFoundComponent, CountryInformationComponent],
  templateUrl: './country-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CountryPageComponent { 

countryCode = inject(ActivatedRoute).snapshot.params['code']
CountryService = inject(CountryService)

countryResource = rxResource({
  // params en vez de request
  params: () => ({ code: this.countryCode }),
  // stream en vez de loader
  stream: ({ params}) => {
    return this.CountryService.searchByCountryByAlphaCode(params.code)
  }



})

}
