export interface StrapiPost {
  id: number;
  title: string;
  slug: string;
  content?: string;
  excerpt?: string;
  publishedDate?: string;
  publishedAt?: string;
  createdAt?: string;
  cover?: {
    id?: number;
    url?: string;
    attributes?: {
      url?: string;
      alternativeText?: string;
    };
  };
  author?: {
    id?: number;
    name?: string;
    avatar?: {
      url?: string;
      attributes?: {
        url?: string;
      };
    };
    attributes?: {
      name?: string;
      avatar?: {
        data?: {
          id: number;
          attributes: {
            url: string;
          };
        };
      };
    };
  };
  category?: {
    id?: number;
    name?: string;
    attributes?: {
      name?: string;
    };
  };
  tags?: Array<{
    id?: number;
    name?: string;
    attributes?: {
      name?: string;
    };
  }>;
  attributes?: {
    title?: string;
    slug?: string;
    content?: string;
    publishedAt?: string;
    publishedDate?: string;
    author?: {
      data?: {
        id: number;
        attributes: {
          name: string;
          avatar?: {
            data?: {
              id: number;
              attributes: {
                url: string;
              };
            };
          };
        };
      };
    };
    category?: {
      data?: {
        id: number;
        attributes: {
          name: string;
        };
      };
    };
    tags?: {
      data?: Array<{
        id: number;
        attributes: {
          name: string;
        };
      }>;
    };
    cover?: {
      data?: {
        id: number;
        attributes: {
          url: string;
          alternativeText?: string;
        };
      };
    };
  };
}

export interface StrapiResponse<T> {
  data: T;
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}
