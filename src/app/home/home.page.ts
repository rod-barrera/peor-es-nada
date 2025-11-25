import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PublicacionesService } from '../services/publicaciones.service';
import { Publicacion } from '../models/publicacion';
import { PublicacionItemComponent } from '../components/publicacion-item/publicacion-item.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, PublicacionItemComponent],
})
export class HomePage implements OnInit {

  publicaciones: Publicacion[] = [];
  publicacionAEliminar: Publicacion | null = null;

  constructor(
    private publicacionesService: PublicacionesService,
    private router: Router
  ) {}

  async ngOnInit() {
    await this.cargarPublicaciones();
  }

  async ionViewWillEnter() {
    await this.cargarPublicaciones();
  }

  private async cargarPublicaciones() {
    this.publicaciones = await this.publicacionesService.getTodas();
  }

  abrirFormularioNueva() {
    this.router.navigateByUrl('/publicacion/nueva');
  }

  pedirConfirmacionBorrar(id: string) {
    const pub = this.publicaciones.find(p => p.id === id) || null;
    this.publicacionAEliminar = pub;
  }

  cancelarBorrado() {
    this.publicacionAEliminar = null;
  }

  async confirmarBorrado() {
    if (!this.publicacionAEliminar) return;
    await this.publicacionesService.eliminar(this.publicacionAEliminar.id);
    this.publicacionAEliminar = null;
    await this.cargarPublicaciones();
  }
}