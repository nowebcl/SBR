import PocketBase from 'pocketbase';

export const POCKETBASE_URL = 'https://sbr.noweb.cl';

export const pb = new PocketBase(POCKETBASE_URL);

// Auto load auth from localStorage if available
pb.autoCancellation(false);

export interface PBProperty {
  id: string;
  title: string;
  slug?: string;
  operation_type: 'Venta' | 'Arriendo';
  property_type: string;
  category?: 'Residencial' | 'Comercial' | 'Industrial' | 'Agrícola';
  price: number;
  price_currency: 'UF' | 'CLP' | '$';
  price_formatted?: string;
  location: string;
  commune: string;
  region: string;
  address?: string;
  description: string;
  surface_total?: number;
  surface_useful?: number;
  bedrooms?: number;
  bathrooms?: number;
  parking_spots?: number;
  storage_units?: number;
  status: 'Disponible' | 'Reservada' | 'Vendida' | 'Arrendada';
  featured?: boolean;
  features?: string[] | string;
  images?: string[];
  source_url?: string;
  agent_name?: string;
  agent_phone?: string;
  agent_email?: string;
  created?: string;
  updated?: string;
}

export interface PBContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  property_title?: string;
  status?: 'Nuevo' | 'Leído' | 'Contactado';
  created?: string;
}

/**
 * Returns the absolute URL for an image stored in PocketBase
 */
export function getPBImageUrl(record: { id: string; collectionName?: string; collectionId?: string } | null | undefined, filename: string): string {
  if (!record || !filename) return '';
  if (filename.startsWith('http')) return filename;
  const col = record.collectionName || record.collectionId || 'properties';
  return `${POCKETBASE_URL}/api/files/${col}/${record.id}/${filename}`;
}

/**
 * Admin Login against superusers or users collection
 */
export async function loginAdmin(identity: string, password: string) {
  try {
    // Try superusers first (PocketBase v0.23+)
    return await pb.collection('_superusers').authWithPassword(identity, password);
  } catch (err) {
    // Fallback to users collection
    return await pb.collection('users').authWithPassword(identity, password);
  }
}

export function logoutAdmin() {
  pb.authStore.clear();
}

export function isAdminAuthenticated(): boolean {
  return pb.authStore.isValid;
}

export function getAdminUser() {
  return pb.authStore.record;
}
