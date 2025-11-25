import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Publicacion } from '../../models/publicacion';

@Component({
  standalone: true,
  selector: 'app-publicacion-item',
  templateUrl: './publicacion-item.component.html',
  styleUrls: ['./publicacion-item.component.scss'],
  imports: [IonicModule, CommonModule],
})
export class PublicacionItemComponent {
  @Input() publicacion!: Publicacion;
  @Output() borrar = new EventEmitter<string>();

  onBorrar() {
    this.borrar.emit(this.publicacion.id);
  }
}