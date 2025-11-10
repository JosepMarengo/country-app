import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { RESTCountry } from '../interfaces/rest-countrys.interfaces';
import { catchError, delay, map, Observable, throwError, of, tap } from 'rxjs';
import { Country } from '../interfaces/country.interface';
import { CountryMapper } from '../mappers/contry.mapper';
import { Region } from '../interfaces/region.type';

const API_URL = 'https://restcountries.com/v3.1';

@Injectable({
  providedIn: 'root',
})
export class CountryService {
  private http = inject(HttpClient);
  private querycacheCapital = new Map<string, Country[]>()
  private queryCacheCountry = new Map<string, Country[]>()
  private queryCacheRegion = new Map<Region, Country[]>()
  

  searhByCapital(query: string): Observable<Country[]> {
    query = query.toLowerCase();

    if (this.querycacheCapital.has(query)){
      return of (this.querycacheCapital.get(query)!)
    }
    
    console.log(`llegando al servidor por ${ query }`);
    

    return this.http.get<RESTCountry[]>(`${API_URL}/capital/${query}`).pipe(
      map((resp) => CountryMapper.mapRestCountryArrayToCountryArray(resp)),
      tap((countries)=> this.querycacheCapital.set(query, countries)),
      catchError((error) => {
        console.log('Error fetching', error);

        return throwError(
          () => new Error(`No se puedo obtener países con ese query ${query}`)
        );
      })
    );
  }

  searchByCountry(query: string) {
    const url = `${API_URL}/name/${query}`;
    query = query.toLowerCase();

    if (this.queryCacheCountry.has(query)){
      return of ( this.queryCacheCountry.get(query)?? [])
    }

    console.log(`llegando al servidor por ${ query }`);
    
    return this.http.get<RESTCountry[]>(url).pipe(
      map((resp) => CountryMapper.mapRestCountryArrayToCountryArray(resp)),
      delay(2000),
      catchError((error) => {
        console.log('Error fetching', error);

        return throwError(
          () => new Error(`No se puedo obtener países con ese query ${query}`)
        );
      })
    );
  }

  searchByRegion(region: Region) {
     const url = `${API_URL}/region/${region}`;

    if (this.queryCacheCountry.has(region)){
      return of ( this.queryCacheCountry.get(region)?? [])
    }
    console.log(`llegando al servidor por ${ region }`);
    return this.http.get<RESTCountry[]>(url).pipe(
      map((resp) => CountryMapper.mapRestCountryArrayToCountryArray(resp)),
      tap((countries) => this.queryCacheCountry.set(region, countries)),
      catchError((error) => {
        console.log('Error fetching', error);

        return throwError(
          () => new Error(`No se puedo obtener países con ese query ${region}`)
        );
      })
    );
  }

  searchByCountryByAlphaCode(code: string) {
    const url = `${API_URL}/alpha/${code}`;
    
    return this.http.get<RESTCountry[]>(url).pipe(
      map((resp) => CountryMapper.mapRestCountryArrayToCountryArray(resp)),
      map((countries) => countries.at(0)),

      catchError((error) => {
        console.log('Error fetching', error);

        return throwError(
          () => new Error(`No se puedo obtener países con ese código ${code}`)
        );
      })
    );
  }
}
