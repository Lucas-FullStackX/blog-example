'use client';

import Link from 'next/link';
import type { StrapiPost } from '@/types/post';
import { getStrapiMedia } from '@/lib/strapi';
import { motion } from 'framer-motion';

interface PostCardProps {
  post: StrapiPost;
  index: number;
}

export default function PostCard({ post, index }: PostCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-card-bg border border-card-border rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
    >
      <Link href={`/blog/${post.slug || post.attributes?.slug || '#'}`}>
        <div className="aspect-video relative overflow-hidden bg-muted/20">
          {post.cover?.url || post.cover?.attributes?.url ? (
            <motion.img
              src={getStrapiMedia(post.cover.url || post.cover.attributes?.url) || ''}
              alt={post.title || post.attributes?.title || 'Post'}
              className="object-cover w-full h-full"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.5 }}
            />
          ) : (
            <div className="flex items-center justify-center h-full text-muted">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full"
              />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <div className="p-6">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            {post.category && (post.category.name || post.category.attributes?.name) && (
              <motion.span
                className="px-3 py-1 text-xs font-semibold text-primary bg-primary/10 rounded-full"
                whileHover={{ scale: 1.1 }}
              >
                {post.category.name || post.category.attributes?.name}
              </motion.span>
            )}
            <span className="text-xs text-muted">
              {new Date(post.publishedDate || post.publishedAt || post.createdAt || post.attributes?.publishedDate || post.attributes?.publishedAt || new Date().toISOString()).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </span>
          </div>
          <motion.h3
            className="text-xl font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2"
            whileHover={{ x: 5 }}
          >
            {post.title || post.attributes?.title || 'Sin título'}
          </motion.h3>
          <p className="text-muted line-clamp-3 text-sm mb-4">
            {(post.content || post.attributes?.content) ? (post.content || post.attributes?.content || '').substring(0, 150) + '...' : 'Sin contenido...'}
          </p>
          {post.author && (post.author.name || post.author.attributes?.name) && (
            <div className="flex items-center gap-2 pt-4 border-t border-card-border">
              {post.author.avatar?.url || post.author.avatar?.attributes?.url || post.author.attributes?.avatar?.data?.attributes?.url ? (
                <img
                  src={getStrapiMedia(post.author.avatar?.url || post.author.avatar?.attributes?.url || post.author.attributes?.avatar?.data?.attributes?.url) || ''}
                  alt={post.author.name || post.author.attributes?.name || 'Autor'}
                  className="w-8 h-8 rounded-full object-cover"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">
                  {(post.author.name || post.author.attributes?.name || 'A').charAt(0)}
                </div>
              )}
              <span className="text-sm text-muted">{post.author.name || post.author.attributes?.name || 'Autor'}</span>
            </div>
          )}
          <motion.div
            className="mt-4 text-primary text-sm font-semibold flex items-center gap-2"
            whileHover={{ x: 5 }}
          >
            Leer más
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </motion.div>
        </div>
      </Link>
    </motion.article>
  );
}
