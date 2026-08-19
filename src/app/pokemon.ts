import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  // Inyectamos el cliente HTTP para hacer las peticiones
  private http = inject(HttpClient);
  private apiUrl = 'https://pokeapi.co/api/v2';

  //Obtener un Pokrmon aleatorio 
  getRandomPokemon() {
    const randomId = Math.floor(Math.random() * 151) + 1;
    return this.http.get(`${this.apiUrl}/pokemon/${randomId}`);
  }

  // Listar tipos de Pokémon
  getTypes() {
    return this.http.get(`${this.apiUrl}/type/`);
  }

  //  Buscar Pokemon por nombre 
  getPokemonByName(name: string) {
    return this.http.get(`${this.apiUrl}/pokemon/${name.toLowerCase()}`);
  }

  // Petición generica para cuando se hace clic en un tipo específico
  getPokemonByUrl(url: string) {
    return this.http.get(url);
  }
}