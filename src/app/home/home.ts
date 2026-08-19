import { Component, ChangeDetectorRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth'; 
import { PokemonService } from '../pokemon';
import { SettingsComponent } from '../components/settings/settings';

// Interfaces para mantener el tipado fuerte
interface PokemonData {
  name: string;
  id: number;
  sprites: { front_default: string; other?: { 'official-artwork'?: { front_default?: string } } };
  types: { type: { name: string } }[];
  height: number;
  weight: number;
  stats: { base_stat: number; stat: { name: string } }[];
}

interface PokemonType {
  name: string;
  url: string;
}

interface FilteredPokemon {
  pokemon: { 
    name: string; 
    url: string; 
    id?: string; 
  }
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, SettingsComponent], 
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {
  // Inyección de dependencias moderna con inject()
  private pokemonService = inject(PokemonService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  activeView: 'menu' | 'random' | 'types' | 'search' | 'settings' = 'menu';
  
  pokemon: PokemonData | null = null;
  types: PokemonType[] = [];
  filteredPokemon: FilteredPokemon[] = []; 
  searchName = '';
  loading = false;
  error = '';

  typeColors: Record<string, string> = {
    normal: '#a8a878', fire: '#f08030', water: '#6890f0', electric: '#f8d030',
    grass: '#78c850', ice: '#98d8d8', fighting: '#c03028', poison: '#a040a0',
    ground: '#e0c068', flying: '#a890f0', psychic: '#f85888', bug: '#a8b820',
    rock: '#b8a038', ghost: '#705898', dragon: '#7038f8', dark: '#705848',
    steel: '#b8b8d0', fairy: '#ee99ac'
  };

  fetchRandomPokemon(): void {
    this.loading = true;
    this.error = '';
    this.pokemon = null;
    this.activeView = 'random';
    
    this.pokemonService.getRandomPokemon().subscribe({
      next: (data: any) => { 
        this.pokemon = data; 
        this.loading = false; 
        this.cdr.detectChanges();
      },
      error: () => { 
        this.error = 'No se pudo obtener el Pokémon aleatorio.';
        this.loading = false; 
        this.cdr.detectChanges();
      }
    });
  }

  fetchTypes(): void {
    this.loading = true;
    this.error = '';
    this.activeView = 'types';

    this.pokemonService.getTypes().subscribe({
      next: (data: any) => { 
        this.types = data.results.filter((t: any) => this.typeColors[t.name]);
        this.loading = false; 
        this.cdr.detectChanges();
      },
      error: () => { 
        this.error = 'Error al obtener los tipos.'; 
        this.loading = false; 
        this.cdr.detectChanges();
      }
    });
  }

  fetchPokemonByType(typeName: string): void {
    this.loading = true;
    this.error = '';
    this.pokemon = null; 
    this.filteredPokemon = [];
    
    //  metodo generico del servicio para traer los detalles del tipo
    this.pokemonService.getPokemonByUrl(`https://pokeapi.co/api/v2/type/${typeName}`).subscribe({
      next: (data: any) => {
        this.filteredPokemon = data.pokemon.map((p: any) => {
          const urlParts = p.pokemon.url.split('/');
          const id = urlParts[urlParts.length - 2];
          return {
            pokemon: { ...p.pokemon, id: id }
          };
        });
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = `Error al cargar Pokémon de tipo ${typeName}`;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  searchPokemon(): void {
    const term = this.searchName.toLowerCase().trim();
    if (!term) return;

    this.loading = true;
    this.error = '';
    this.pokemon = null;
    this.activeView = 'search';

    this.pokemonService.getPokemonByName(term).subscribe({
      next: (data: any) => { 
        this.pokemon = data; 
        this.loading = false; 
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = `No se encontró el Pokémon "${this.searchName}"`; 
        this.loading = false; 
        this.cdr.detectChanges();
      }
    });
  }

  openSearch(): void {
    this.activeView = 'search';
    this.error = '';
    this.pokemon = null;
  }

  goBack(): void {
    this.activeView = 'menu';
    this.error = '';
    this.pokemon = null;
  }

  getArtwork(p: PokemonData): string {
    return p.sprites.other?.['official-artwork']?.front_default || p.sprites.front_default;
  }

  getStatWidth(baseStat: number): string {
    return Math.min((baseStat / 255) * 100, 100) + '%';
  }

  getTypeColor(typeName: string): string {
    return this.typeColors[typeName] || '#999';
  }
}