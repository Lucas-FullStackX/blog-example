const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

interface FetchOptions extends RequestInit {
  headers?: Record<string, string>;
}

export async function fetchStrapi(path: string, urlParamsObject: Record<string, string | number | boolean | null | undefined> = {}, options: FetchOptions = {}) {
  try {
    // Construir query string correctamente para Strapi v5
    const queryParams: string[] = [];
    
    Object.entries(urlParamsObject).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        // Para Strapi v5, los parámetros deben estar en formato específico
        // populate=* se pasa directamente
        // sort=field:order se pasa directamente
        // filters[field][operator]=value para filtros
        if (key.startsWith('filters[')) {
          // Ya está en el formato correcto para filtros
          queryParams.push(`${key}=${encodeURIComponent(String(value))}`);
        } else {
          // Para otros parámetros como populate, sort, etc.
          queryParams.push(`${key}=${encodeURIComponent(String(value))}`);
        }
      }
    });
    
    const queryString = queryParams.join('&');
    const requestUrl = `${STRAPI_URL}/api/${path}${queryString ? `?${queryString}` : ''}`;
    
    console.log('Fetching from:', requestUrl);
    
    const response = await fetch(requestUrl, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      next: { revalidate: 60 } // Cache for 60 seconds
    });

    if (!response.ok) {
      const errorText = await response.text();
      let errorData;
      try {
        errorData = JSON.parse(errorText);
      } catch {
        errorData = { message: errorText };
      }
      console.error('Strapi API Error:', response.status, errorData);
      
      // Si es un error 500, puede ser un problema del servidor
      if (response.status === 500) {
        console.error('⚠️ Error 500 del servidor Strapi. Posibles causas:');
        console.error('1. Verifica que las migraciones estén aplicadas');
        console.error('2. Verifica que los permisos estén configurados (Settings > Roles > Public)');
        console.error('3. Revisa los logs del servidor Strapi para más detalles');
        console.error('4. Puede haber un problema con las relaciones (author, category, tags)');
      }
      
      throw new Error(`Strapi API returned ${response.status}: ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    console.log('Strapi Response:', data);
    return data;
  } catch (error) {
    console.error('Error fetching from Strapi:', error);
    throw new Error(`Please check if your Strapi server is running at ${STRAPI_URL}. Error: ${error instanceof Error ? error.message : String(error)}`);
  }
}

export function getStrapiMedia(url: string | null | undefined) {
  if (!url) return null;
  
  // Si ya es una URL completa, devolverla tal cual
  if (url.startsWith('http') || url.startsWith('//')) return url;
  
  // Si empieza con /, es una ruta relativa
  if (url.startsWith('/')) {
    return `${STRAPI_URL}${url}`;
  }
  
  // Si no empieza con /, agregarlo
  return `${STRAPI_URL}/${url}`;
}
