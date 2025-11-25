import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { Publicacion } from '../models/publicacion';

const STORAGE_KEY = 'publicaciones';

@Injectable({
  providedIn: 'root'
})
export class PublicacionesService {

  constructor() {}

  private async cargarDesdeStorage(): Promise<Publicacion[]> {
    const { value } = await Preferences.get({ key: STORAGE_KEY });
    if (!value) {
      return [];
    }
    return JSON.parse(value) as Publicacion[];
  }

  private async guardarEnStorage(publicaciones: Publicacion[]): Promise<void> {
    await Preferences.set({
      key: STORAGE_KEY,
      value: JSON.stringify(publicaciones)
    });
  }

  async getTodas(): Promise<Publicacion[]> {
    return await this.cargarDesdeStorage();
  }

  async crear(publicacion: Omit<Publicacion, 'id'>): Promise<void> {
    const lista = await this.cargarDesdeStorage();
    const nueva: Publicacion = {
      ...publicacion,
      id: crypto.randomUUID()
    };
    lista.push(nueva);
    await this.guardarEnStorage(lista);
  }

  async eliminar(id: string): Promise<void> {
    const lista = await this.cargarDesdeStorage();
    const filtradas = lista.filter(p => p.id !== id);
    await this.guardarEnStorage(filtradas);
  }
}