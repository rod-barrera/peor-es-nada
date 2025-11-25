import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { PublicacionesService } from '../services/publicaciones.service';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-publicacion-form',
  templateUrl: './publicacion-form.page.html',
  styleUrls: ['./publicacion-form.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class PublicacionFormPage {
  titulo = '';
  descripcion = '';
  imagenWebPath: string | null = null;

  mensajeError = '';

  tituloEnFoco = false;
  descripcionEnFoco = false;

  constructor(
    private publicacionesService: PublicacionesService,
    private router: Router
  ) {}

  async ionViewWillEnter() {
    this.resetFormulario();
  }

  private resetFormulario() {
    this.titulo = '';
    this.descripcion = '';
    this.imagenWebPath = null;
    this.mensajeError = '';
    this.tituloEnFoco = false;
    this.descripcionEnFoco = false;
  }

  onTituloFocus() {
    this.tituloEnFoco = true;
  }

  onTituloBlur() {
    this.tituloEnFoco = false;
  }

  onDescripcionFocus() {
    this.descripcionEnFoco = true;
  }

  onDescripcionBlur() {
    this.descripcionEnFoco = false;
  }

  async tomarFoto() {
    try {
      const foto = await Camera.getPhoto({
        quality: 70,
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera,
        saveToGallery: false,
      });

      this.imagenWebPath = foto.webPath ?? null;
    } catch (err) {
      console.error('Error al tomar foto', err);
    }
  }

  async onSubmit(form: NgForm) {
    this.mensajeError = '';

    if (!form.valid) {
      this.mensajeError = 'Revisa los campos marcados en rojo.';
      return;
    }

    if (!this.imagenWebPath) {
      this.mensajeError = 'Debes agregar una fotografía del aviso.';
      return;
    }

    const fechaFinal = new Date().toISOString();

    await this.publicacionesService.crear({
      titulo: this.titulo.trim(),
      descripcion: this.descripcion.trim(),
      fecha: fechaFinal,
      imagenWebPath: this.imagenWebPath,
    });

    this.resetFormulario();

    this.router.navigateByUrl('/');
  }
}