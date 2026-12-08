import { pb, PBProperty, getPBImageUrl } from '../lib/pocketbase';
import { Property } from '../types';

// Initial local fallback data using the real scraped properties from the document
export const fallbackProperties: Property[] = [
  {
    id: 'a19f6h7mhzi4xmb',
    title: 'Casona Histórica Cerro Castillo - Ideal Hotel Boutique u Oficinas',
    priceUF: 55500,
    priceCLP: 2081250000,
    operation: 'Venta',
    propertyType: 'Casa',
    featured: true,
    tag: 'Patrimonial',
    location: {
      address: 'Balmaceda 102, Cerro Castillo',
      comuna: 'Viña del Mar',
      city: 'Valparaíso'
    },
    specs: {
      bedrooms: 17,
      bathrooms: 17,
      areaM2: 1000,
      parkings: 7
    },
    images: [
      'https://sbr.noweb.cl/api/files/properties/a19f6h7mhzi4xmb/img_1_d_nq_np_790031_mlc73906925773_012024_f_cerro_castillo_vina_del_mar_edzvj5oq0f.webp',
      'https://sbr.noweb.cl/api/files/properties/a19f6h7mhzi4xmb/img_2_d_nq_np_734375_mlc73906857823_012024_f_cerro_castillo_vina_del_mar_uj23x58q5c.webp',
      'https://sbr.noweb.cl/api/files/properties/a19f6h7mhzi4xmb/img_3_d_nq_np_971249_mlc73906702523_012024_f_cerro_castillo_vina_del_mar_zj5w3juzaz.webp',
      'https://sbr.noweb.cl/api/files/properties/a19f6h7mhzi4xmb/img_4_d_nq_np_851618_mlc73906672691_012024_f_cerro_castillo_vina_del_mar_m2sgdjp655.webp',
      'https://sbr.noweb.cl/api/files/properties/a19f6h7mhzi4xmb/img_5_d_nq_np_998785_mlc73906857825_012024_f_cerro_castillo_vina_del_mar_mng3623w6j.webp'
    ],
    agent: {
      name: 'Mauricio Bittencourt Guitart',
      role: 'Broker SBR.cl / Servicios Bienes Raíces',
      phone: '+56 9 9299 0961',
      email: 'BITTENCOURT@SBR.cl',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&q=80'
    },
    description: 'CERRO CASTILLO VIÑA DEL MAR.\nHISTÓRICA CASONA TRÍPLEX, IDEAL PARA HOTEL BOUTIQUE - HOSTAL - CENTRO CULTURAL - OFICINAS CORPORATIVAS.\nEco Hostal Offenbacher-Hof. Traspaso comercial llave en mano. 17 Habitaciones con baño privado, funcionando en óptimas condiciones. Cuenta con 1.000 m² totales de terreno y 600 m² construidos, 7 estacionamientos, salones de eventos y vistas privilegiadas a la bahía.',
    features: [
      '17 Habitaciones con baño en suite',
      'Vistas Panorámicas a la Bahía',
      '7 Estacionamientos',
      'Calefacción y Chimenea',
      'Salones de Eventos',
      'Traspaso Llave en Mano'
    ],
    yearBuilt: 1944
  },
  {
    id: '20arevuxbs9wmf6',
    title: 'Oficina Premium 45.44 m² | 3 Privados + 2 Baños + Estacionamiento Techado',
    priceUF: 19,
    priceCLP: 712500,
    operation: 'Arriendo',
    propertyType: 'Oficina',
    featured: true,
    tag: 'Premium',
    location: {
      address: 'Avda. Pehuenche Norte 1161, Piso 4',
      comuna: 'Hacienda La Esmeralda',
      city: 'Talca'
    },
    specs: {
      bedrooms: 3,
      bathrooms: 2,
      areaM2: 45,
      parkings: 1
    },
    images: [
      'https://sbr.noweb.cl/api/files/properties/20arevuxbs9wmf6/img_10_d_nq_np_849453_mlc109954302666_042026_o_oficina_premium_45_m2_3_privados2_banos_esta_arriendo_xhrgy9o7f7.webp',
      'https://sbr.noweb.cl/api/files/properties/20arevuxbs9wmf6/img_1_d_nq_np_2_x_952262_mlc109955037218_042026_f_oficina_premium_45_m2_3_privados2_banos_esta_arrie_mijrye74nc.webp',
      'https://sbr.noweb.cl/api/files/properties/20arevuxbs9wmf6/img_2_d_nq_np_952262_mlc109955037218_042026_o_oficina_premium_45_m2_3_privados2_banos_esta_arriendo_sozehiej4d.webp',
      'https://sbr.noweb.cl/api/files/properties/20arevuxbs9wmf6/img_3_d_nq_np_2_x_739940_mlc110860350325_042026_f_oficina_premium_45_m2_3_privados2_banos_esta_arrie_vzy3z5755o.webp',
      'https://sbr.noweb.cl/api/files/properties/20arevuxbs9wmf6/img_4_d_nq_np_739940_mlc110860350325_042026_o_oficina_premium_45_m2_3_privados2_banos_esta_arriendo_r9mian9te0.webp',
      'https://sbr.noweb.cl/api/files/properties/20arevuxbs9wmf6/img_5_d_nq_np_2_x_863302_mlc110859460175_042026_f_oficina_premium_45_m2_3_privados2_banos_esta_arrie_r6r0ov6zj1.webp'
    ],
    agent: {
      name: 'Mauricio Bittencourt Guitart',
      role: 'Broker SBR.cl / Servicios Bienes Raíces',
      phone: '+56 9 9299 0961',
      email: 'CONTACTO@SBR.cl',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&q=80'
    },
    description: 'Moderna oficina de 45.44 m² útiles en Edificio Espacio Hacienda, Talca. Diseñada para brindar máxima funcionalidad y confort corporativo. Cuenta con 3 privados, 2 baños y 1 estacionamiento techado subterráneo. Edificio con control de acceso 24/7 y ascensores de alta velocidad.',
    features: [
      '3 Privados',
      '2 Baños',
      '1 Estacionamiento Techado',
      'Seguridad 24/7',
      'Climatización',
      'Sector Hacienda La Esmeralda'
    ],
    yearBuilt: 2025
  },
  {
    id: '4jq9iuxlemnnd2l',
    title: 'Oportunidad Oficina Nueva 39.85 m² | 2 Privados + 2 Baños + Estacionamiento',
    priceUF: 14,
    priceCLP: 525000,
    operation: 'Arriendo',
    propertyType: 'Oficina',
    featured: false,
    tag: 'Oportunidad',
    location: {
      address: 'Avda. Pehuenche Norte 1161, Piso 3',
      comuna: 'Hacienda La Esmeralda',
      city: 'Talca'
    },
    specs: {
      bedrooms: 2,
      bathrooms: 2,
      areaM2: 40,
      parkings: 1
    },
    images: [
      'https://sbr.noweb.cl/api/files/properties/4jq9iuxlemnnd2l/img_10_d_nq_np_719580_mlc109953868894_042026_o_0purtunidad_oficina_nueva_espacio_hacienda_uugt4epqkx.webp',
      'https://sbr.noweb.cl/api/files/properties/4jq9iuxlemnnd2l/img_1_d_nq_np_2_x_946279_mlc110857848661_042026_f_0purtunidad_oficina_nueva_espacio_hacienda_yxw8j6crfw.webp',
      'https://sbr.noweb.cl/api/files/properties/4jq9iuxlemnnd2l/img_2_d_nq_np_946279_mlc110857848661_042026_o_0purtunidad_oficina_nueva_espacio_hacienda_u8wq6ku46p.webp',
      'https://sbr.noweb.cl/api/files/properties/4jq9iuxlemnnd2l/img_3_d_nq_np_2_x_732818_mlc109953221944_042026_f_0purtunidad_oficina_nueva_espacio_hacienda_uytw30y6sl.webp',
      'https://sbr.noweb.cl/api/files/properties/4jq9iuxlemnnd2l/img_4_d_nq_np_732818_mlc109953221944_042026_o_0purtunidad_oficina_nueva_espacio_hacienda_9sac7rykhn.webp',
      'https://sbr.noweb.cl/api/files/properties/4jq9iuxlemnnd2l/img_5_d_nq_np_2_x_710796_mlc109953868898_042026_f_0purtunidad_oficina_nueva_espacio_hacienda_tzs4jxo2dp.webp'
    ],
    agent: {
      name: 'Mauricio Bittencourt Guitart',
      role: 'Broker SBR.cl / Servicios Bienes Raíces',
      phone: '+56 9 9299 0961',
      email: 'CONTACTO@SBR.cl',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&q=80'
    },
    description: 'Oficina a estrenar en Edificio Espacio Hacienda, 39.85 m² útiles. 2 privados independientes con luz natural, 2 baños y estacionamiento techado. Gastos comunes eficientes y conectividad inmediata.',
    features: [
      '2 Privados',
      '2 Baños',
      '1 Estacionamiento Asignado',
      'Vigilancia Permanente',
      'Gastos Comunes Eficientes'
    ],
    yearBuilt: 2025
  },
  {
    id: 'c44n5liwdt9dbsu',
    title: 'Oportunidad Comercial / Terreno 1.600 m² en Panguilemo, Ruta 5 Sur Talca',
    priceUF: 4990,
    priceCLP: 187125000,
    operation: 'Venta',
    propertyType: 'Parcela',
    featured: true,
    tag: 'Estratégico',
    location: {
      address: 'Ruta 5 Sur Km 237, Caletera Oriente',
      comuna: 'Panguilemo',
      city: 'Talca'
    },
    specs: {
      bedrooms: 0,
      bathrooms: 0,
      areaM2: 1600,
      parkings: 10
    },
    images: [
      'https://sbr.noweb.cl/api/files/properties/c44n5liwdt9dbsu/img_10_d_nq_np_795896_mlc116390480877_082026_o_oportunidad_comercial_1600_m_en_paguilemo_talca_km2tfruyyn.webp',
      'https://sbr.noweb.cl/api/files/properties/c44n5liwdt9dbsu/img_1_d_nq_np_2_x_779023_mlc116391004447_082026_f_oportunidad_comercial_1600_m_en_paguilemo_talca_xzklizdurs.webp',
      'https://sbr.noweb.cl/api/files/properties/c44n5liwdt9dbsu/img_2_d_nq_np_779023_mlc116391004447_082026_o_oportunidad_comercial_1600_m_en_paguilemo_talca_us2x1t1ay8.webp',
      'https://sbr.noweb.cl/api/files/properties/c44n5liwdt9dbsu/img_3_d_nq_np_2_x_661819_mlc116391063501_082026_f_oportunidad_comercial_1600_m_en_paguilemo_talca_7mzj15n9v6.webp',
      'https://sbr.noweb.cl/api/files/properties/c44n5liwdt9dbsu/img_4_d_nq_np_661819_mlc116391063501_082026_o_oportunidad_comercial_1600_m_en_paguilemo_talca_ipcuuiqtrq.webp',
      'https://sbr.noweb.cl/api/files/properties/c44n5liwdt9dbsu/img_5_d_nq_np_2_x_643870_mlc116390709733_082026_f_oportunidad_comercial_1600_m_en_paguilemo_talca_zbxedevwo5.webp'
    ],
    agent: {
      name: 'Mauricio Bittencourt Guitart',
      role: 'Broker SBR.cl / Servicios Bienes Raíces',
      phone: '+56 9 9299 0961',
      email: 'INVERSIONES@SBR.cl',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&q=80'
    },
    description: 'Terreno comercial de 1.600 m² con 30 metros de frente directo a la Ruta 5 Sur, Kilómetro 237, frente al Aeródromo de Panguilemo, Talca. Gran visibilidad vehicular constante y accesibilidad inmediata para empresas industriales, bodegaje o automotoras.',
    features: [
      '1.600 m² Superficie Plana',
      '30 Metros de Frente a Ruta 5 Sur',
      'Caletera Oriente Pavimentada',
      'Frente a Aeródromo de Panguilemo',
      'Uso Comercial e Industrial Permitido'
    ],
    yearBuilt: 2024
  },
  {
    id: 'gnq8dg8bunxs1hp',
    title: 'Oportunidad Comercial en Arriendo / Terreno 1.600 m² Ruta 5 Sur Panguilemo',
    priceUF: 24,
    priceCLP: 900000,
    operation: 'Arriendo',
    propertyType: 'Parcela',
    featured: false,
    tag: 'Arriendo Comercial',
    location: {
      address: 'Ruta 5 Sur Km 237, Caletera Oriente',
      comuna: 'Panguilemo',
      city: 'Talca'
    },
    specs: {
      bedrooms: 0,
      bathrooms: 0,
      areaM2: 1600,
      parkings: 10
    },
    images: [
      'https://sbr.noweb.cl/api/files/properties/gnq8dg8bunxs1hp/img_10_d_nq_np_886753_mlc116283090991_082026_o_oportunidad_comercial_ruta_5_sur_panguilemo_talca_8fgfcmw9zn.webp',
      'https://sbr.noweb.cl/api/files/properties/gnq8dg8bunxs1hp/img_1_d_nq_np_2_x_838050_mlc116283090953_082026_f_oportunidad_comercial_ruta_5_sur_panguilemo_talca_r3mv1vi5cy.webp',
      'https://sbr.noweb.cl/api/files/properties/gnq8dg8bunxs1hp/img_2_d_nq_np_838050_mlc116283090953_082026_o_oportunidad_comercial_ruta_5_sur_panguilemo_talca_chr7e5uwbw.webp',
      'https://sbr.noweb.cl/api/files/properties/gnq8dg8bunxs1hp/img_3_d_nq_np_2_x_778722_mlc114904553738_082026_f_oportunidad_comercial_ruta_5_sur_panguilemo_talca_zuyv0d2lkf.webp',
      'https://sbr.noweb.cl/api/files/properties/gnq8dg8bunxs1hp/img_4_d_nq_np_778722_mlc114904553738_082026_o_oportunidad_comercial_ruta_5_sur_panguilemo_talca_2emime27r9.webp',
      'https://sbr.noweb.cl/api/files/properties/gnq8dg8bunxs1hp/img_5_d_nq_np_2_x_920350_mlc116282945257_082026_f_oportunidad_comercial_ruta_5_sur_panguilemo_talca_0tklz0ytbb.webp'
    ],
    agent: {
      name: 'Mauricio Bittencourt Guitart',
      role: 'Broker SBR.cl / Servicios Bienes Raíces',
      phone: '+56 9 9299 0961',
      email: 'INVERSIONES@SBR.cl',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&q=80'
    },
    description: 'Sitio comercial en arriendo con inmejorable ubicación en la Ruta 5 Sur, Panguilemo, Talca. 1.600 m² aptos para exhibición de maquinarias, camiones, centro de faena o almacenaje.',
    features: [
      '1.600 m² Terreno Regular',
      '30 Metros de Frente',
      'Fácil Maniobra para Camiones',
      'Contrato Flexible'
    ],
    yearBuilt: 2024
  }
];

export function pbPropertyToAppProperty(pbProp: any): Property {
  // UF to CLP estimate ~37,500
  const ufPrice = pbProp.price_currency === 'UF' ? pbProp.price : Math.round(pbProp.price / 37500);
  const clpPrice = pbProp.price_currency === 'CLP' ? pbProp.price : Math.round(pbProp.price * 37500);

  let rawImages: string[] = [];
  if (Array.isArray(pbProp.images) && pbProp.images.length > 0) {
    rawImages = pbProp.images.map((img: string) => getPBImageUrl(pbProp, img));
  } else {
    rawImages = ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'];
  }

  let featuresList: string[] = [];
  if (Array.isArray(pbProp.features)) {
    featuresList = pbProp.features;
  } else if (typeof pbProp.features === 'string') {
    try {
      featuresList = JSON.parse(pbProp.features);
    } catch {
      featuresList = pbProp.features.split(',').map((s: string) => s.trim()).filter(Boolean);
    }
  }

  // Normalize propertyType for badge
  let pType: any = 'Casa';
  const rawType = (pbProp.property_type || '').toLowerCase();
  if (rawType.includes('oficina')) pType = 'Oficina';
  else if (rawType.includes('depa')) pType = 'Departamento';
  else if (rawType.includes('terreno') || rawType.includes('sitio') || rawType.includes('parcela')) pType = 'Parcela';
  else if (rawType.includes('casa')) pType = 'Casa';
  else pType = 'Casa';

  return {
    id: pbProp.id,
    title: pbProp.title,
    priceUF: ufPrice,
    priceCLP: clpPrice,
    operation: pbProp.operation_type === 'Arriendo' ? 'Arriendo' : 'Venta',
    propertyType: pType,
    featured: !!pbProp.featured,
    tag: pbProp.featured ? 'Destacada' : (pbProp.status === 'Disponible' ? 'Disponible' : pbProp.status),
    location: {
      address: pbProp.address || pbProp.location || 'Talca',
      comuna: pbProp.commune || 'Talca',
      city: pbProp.region || 'Región del Maule'
    },
    specs: {
      bedrooms: pbProp.bedrooms || 0,
      bathrooms: pbProp.bathrooms || 0,
      areaM2: pbProp.surface_useful || pbProp.surface_total || 0,
      parkings: pbProp.parking_spots || 0
    },
    images: rawImages,
    agent: {
      name: pbProp.agent_name || 'Mauricio Bittencourt Guitart',
      role: 'Broker SBR.cl / Servicios Bienes Raíces',
      phone: pbProp.agent_phone || '+56 9 9299 0961',
      email: pbProp.agent_email || 'CONTACTO@SBR.cl',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&q=80'
    },
    description: pbProp.description || '',
    features: featuresList,
    yearBuilt: 2024
  };
}

/**
 * Fetch all properties from PocketBase with fallback
 */
export async function getLiveProperties(): Promise<{ properties: Property[]; rawPB: PBProperty[] }> {
  try {
    let records: PBProperty[] = [];
    try {
      records = await pb.collection('properties').getFullList<PBProperty>({
        sort: '-created'
      });
    } catch {
      records = await pb.collection('properties').getFullList<PBProperty>();
    }

    if (records && records.length > 0) {
      const converted = records.map(pbPropertyToAppProperty);
      return { properties: converted, rawPB: records };
    }
  } catch (err) {
    console.warn('PocketBase fetch failed, using fallback:', err);
  }

  return { properties: fallbackProperties, rawPB: [] };
}

/**
 * Fetch single property by ID
 */
export async function getLivePropertyById(id: string): Promise<Property | null> {
  try {
    const record = await pb.collection('properties').getOne<PBProperty>(id);
    if (record) {
      return pbPropertyToAppProperty(record);
    }
  } catch (err) {
    console.warn(`Could not get property ${id} from PB:`, err);
  }

  const found = fallbackProperties.find((p) => p.id === id);
  return found || null;
}

/**
 * Send contact inquiry to PocketBase
 */
export async function submitContactInquiry(data: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  property_title?: string;
}): Promise<boolean> {
  try {
    await pb.collection('contact_messages').create({
      ...data,
      status: 'Nuevo'
    });
    return true;
  } catch (err) {
    console.error('Error submitting contact form:', err);
    return false;
  }
}
