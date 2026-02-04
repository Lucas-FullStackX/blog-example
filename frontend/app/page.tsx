import AnimatedSection from '@/components/AnimatedSection';
import Hero from '@/components/Hero';
import PostCard from '@/components/PostCard';
import type { StrapiPost } from '@/types/post';
import { fetchStrapi } from '@/lib/strapi';

async function getPosts(): Promise<StrapiPost[]> {
  try {
    // Intentamos primero sin populate para verificar que la API funciona
    let response;
    
    try {
      // Primero intentamos sin populate
      response = await fetchStrapi('posts', {
        'sort': 'publishedAt:desc'
      });
    } catch (error) {
      console.warn('Error with sort, trying without:', error);
      // Si falla, intentamos sin sort
      try {
        response = await fetchStrapi('posts', {});
      } catch (error2) {
        console.error('Error fetching posts without parameters:', error2);
        throw error2;
      }
    }
    
    console.log('Full response:', JSON.stringify(response, null, 2));
    
    // Si la respuesta tiene error, lo mostramos
    if (response?.error) {
      console.error('Strapi API returned error:', response.error);
      return [];
    }
    
    // La respuesta de Strapi v5 tiene esta estructura: { data: [...], meta: {...} }
    if (response && response.data) {
      const posts = Array.isArray(response.data) ? response.data : [];
      
      // Normalizar la estructura (Strapi v5 puede usar attributes o no)
      return posts.map((post: StrapiPost) => {
        if (post.attributes) {
          // Formato Strapi v5 con attributes
          return {
            id: post.id,
            ...post.attributes,
            // Aplanar relaciones si están en attributes
            author: post.attributes.author?.data ? {
              id: post.attributes.author.data.id,
              ...post.attributes.author.data.attributes
            } : post.attributes.author,
            category: post.attributes.category?.data ? {
              id: post.attributes.category.data.id,
              ...post.attributes.category.data.attributes
            } : post.attributes.category,
            tags: post.attributes.tags?.data ? post.attributes.tags.data.map((tag) => ({
              id: tag.id,
              ...tag.attributes
            })) : post.attributes.tags,
            cover: post.attributes.cover?.data ? {
              id: post.attributes.cover.data.id,
              ...post.attributes.cover.data.attributes
            } : post.attributes.cover
          };
        }
        // Si ya está en formato plano, devolverlo tal cual
        return post;
      });
    }
    
    console.warn('Unexpected response structure:', response);
    return [];
  } catch (error) {
    console.error('Error fetching posts:', error);
    // Retornamos array vacío en lugar de lanzar error para que la página se renderice
    return [];
  }
}

export default async function Home() {
  const posts = await getPosts();
console.log(posts);
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <Hero />

      {/* Featured Posts Section */}
      <AnimatedSection className="container mx-auto px-6 py-20" delay={0.2}>
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-pink-500">
              Artículos Destacados
            </span>
          </h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Descubre nuestros mejores contenidos seleccionados especialmente para ti
          </p>
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <PostCard key={post.id} post={post} index={index} />
            ))}
          </div>
        ) : (
          <AnimatedSection className="py-20 text-center" delay={0.3}>
            <div className="bg-card-bg border border-card-border p-12 rounded-3xl max-w-2xl mx-auto shadow-lg">
              <div className="mb-6">
                <svg
                  className="w-24 h-24 mx-auto text-muted/30"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">No hay artículos todavía</h3>
              <p className="text-muted mb-8 text-lg">
                Parece que aún no has creado ningún post en Strapi o el servidor está apagado.
              </p>
              <div className="bg-black/5 dark:bg-white/5 p-6 rounded-xl text-left">
                <code className="block text-sm text-muted leading-relaxed">
                  <span className="text-primary font-semibold">1.</span> Inicia Strapi: <span className="text-foreground">npm run develop</span>
                  <br />
                  <span className="text-primary font-semibold">2.</span> Crea un Post en el Admin Panel
                  <br />
                  <span className="text-primary font-semibold">3.</span> Ve a Settings → Roles → Public y activa &apos;find&apos; para Posts
                </code>
              </div>
            </div>
          </AnimatedSection>
        )}
      </AnimatedSection>

      {/* Stats Section */}
      {posts.length > 0 && (
        <AnimatedSection className="bg-card-bg border-y border-card-border py-16" delay={0.4}>
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {posts.length}+
                </div>
                <div className="text-muted text-lg">Artículos Publicados</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {new Set(posts.map((p) => p.category?.id).filter(Boolean)).size}
                </div>
                <div className="text-muted text-lg">Categorías</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {new Set(posts.map((p) => p.author?.id).filter(Boolean)).size}
                </div>
                <div className="text-muted text-lg">Autores</div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      )}

      {/* CTA Section */}
      <AnimatedSection className="container mx-auto px-6 py-20 text-center" delay={0.5}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-pink-500">
              ¿Listo para empezar?
            </span>
          </h2>
          <p className="text-xl text-muted mb-10">
            Únete a nuestra comunidad y mantente al día con las últimas tendencias y noticias
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-primary text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105">
              Suscribirse
            </button>
            <button className="px-8 py-4 bg-transparent border-2 border-primary text-primary rounded-full font-semibold text-lg hover:bg-primary/10 transition-all hover:scale-105">
              Contactar
            </button>
          </div>
        </div>
      </AnimatedSection>

      {/* Footer */}
      <footer className="border-t border-card-border py-12 bg-card-bg/50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-muted text-sm">
              &copy; {new Date().getFullYear()} Mi Increíble Blog. Construido con Next.js y Strapi.
            </div>
            <div className="flex gap-6 text-sm text-muted">
              <a href="#" className="hover:text-primary transition-colors">Sobre Nosotros</a>
              <a href="#" className="hover:text-primary transition-colors">Contacto</a>
              <a href="#" className="hover:text-primary transition-colors">Política de Privacidad</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
