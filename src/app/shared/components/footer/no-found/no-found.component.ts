import { Location } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
@Component({
  selector: 'app-no-found',
  imports: [],
  templateUrl: './no-found.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NoFoundComponent {

  location = inject(Location)

  goBack(){
    this.location.back()
  }



 }
