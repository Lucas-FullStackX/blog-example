const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

export async function fetchStrapi(path: string, urlParamsObject = {}, options = {}) {
  try {
    const queryString = Object.entries(urlParamsObject)
      .map(([key, value]) => `${key}=${value}`)
      .join('&');
    
    const requestUrl = `${STRAPI_URL}/api/${path}${queryString ? `?${queryString}` : ''}`;
    
    const response = await fetch(requestUrl, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      next: { revalidate: 60 } // Cache for 60 seconds
    });

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw new Error(`Please check if your Strapi server is running at ${STRAPI_URL}`);
  }
}

export function getStrapiMedia(url: string | null) {
  if (url == null) return null;
  if (url.startsWith('http') || url.startsWith('//')) return url;
  return `${STRAPI_URL}${url}`;
}
