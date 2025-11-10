import { ChangeDetectionStrategy, Component, inject, linkedSignal, signal } from '@angular/core';
import { CountryListComponent } from '../../components/country-list/country-list.component';
import { Region } from '../../interfaces/region.type';
import { rxResource } from '@angular/core/rxjs-interop';
import { CountryService } from '../../services/country.service';
import { of } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

function validateQueryParam (queryParam: string): Region{
  queryParam = queryParam.toLocaleLowerCase()

  const validRegions: Record<string, Region>={
    africa: 'Africa',
    americas: 'Americas',
    asia: 'Asia',
    europe: 'Europe',
    oceania: 'Oceania',
    antarctic: 'Antarctic'
  }
return validRegions[queryParam] ?? 'Americas'

}

@Component({
  selector: 'app-by-region-page',
  imports: [CountryListComponent],
  templateUrl: './by-region-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ByRegionPageComponent {

  CountryService = inject(CountryService)

  public regions: Region[] = [
    'Africa',
    'Americas',
    'Asia',
    'Europe',
    'Oceania',
    'Antarctic',
  ];

  activateRoute = inject(ActivatedRoute)
  router = inject(Router)

  queryParam = this.activateRoute.snapshot.queryParamMap.get('region')??
  ''

  selectedRegion = linkedSignal<Region>(() => validateQueryParam(this.queryParam))

  countryResource = rxResource({
  // params en vez de request
  params: () => ({ region: this.selectedRegion() }),
  // stream en vez de loader
  stream: ({ params}) => {
    if (!params.region) return of([])

    this.router.navigate(['/country/by-region',{
      queryParam: {
        region: params.region,
      }
    }])


    return this.CountryService.searchByRegion(params.region)
  }
})

}
