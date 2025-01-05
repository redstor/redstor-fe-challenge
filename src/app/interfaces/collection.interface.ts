import { IPhoto } from './photo.interface';

export interface ICollection {
  id: any;
  title: string;
  description: string | null;
  published_at: string;
  last_collected_at: string;
  updated_at: string;
  featured: boolean;
  total_photos: number;
  private: boolean;
  share_key: string;
  tags: Array<{
    type: string;
    title: string;
  }>;
  links: {
    self: string;
    html: string;
    photos: string;
    related: string;
  };
  user: {
    id: string;
    updated_at: string;
    username: string;
    name: string;
    first_name: string;
    last_name: string;
    twitter_username: string | null;
    portfolio_url: string | null;
    bio: string | null;
    location: string | null;
    links: {
      self: string;
      html: string;
      photos: string;
      likes: string;
      portfolio: string;
      following: string;
      followers: string;
    };
    profile_image: {
      small: string;
      medium: string;
      large: string;
    };
    instagram_username: string | null;
    total_collections: number;
    total_likes: number;
    total_photos: number;
    total_promoted_photos: number;
    total_illustrations: number;
    total_promoted_illustrations: number;
    accepted_tos: boolean;
    for_hire: boolean;
    social: {
      instagram_username: string | null;
      portfolio_url: string | null;
      twitter_username: string | null;
      paypal_email: string | null;
    };
  };
  cover_photo: {
    id: string;
    slug: string;
    alternative_slugs: Record<string, string>;
    created_at: string;
    updated_at: string;
    promoted_at: string | null;
    width: number;
    height: number;
    color: string;
    blur_hash: string;
    description: string | null;
    alt_description: string | null;
    urls: {
      raw: string;
      full: string;
      regular: string;
      small: string;
      thumb: string;
      small_s3: string;
    };
    links: {
      self: string;
      html: string;
      download: string;
      download_location: string;
    };
    likes: number;
    liked_by_user: boolean;
    current_user_collections: Array<any>;
    sponsorship: any | null;
    topic_submissions: Record<string, any>;
    asset_type: string;
    user: {
      id: string;
      updated_at: string;
      username: string;
      name: string;
      first_name: string;
      last_name: string;
      twitter_username: string | null;
      portfolio_url: string | null;
      bio: string | null;
      location: string | null;
      links: {
        self: string;
        html: string;
        photos: string;
        likes: string;
        portfolio: string;
        following: string;
        followers: string;
      };
      profile_image: {
        small: string;
        medium: string;
        large: string;
      };
      instagram_username: string | null;
      total_collections: number;
      total_likes: number;
      total_photos: number;
      total_promoted_photos: number;
      total_illustrations: number;
      total_promoted_illustrations: number;
      accepted_tos: boolean;
      for_hire: boolean;
      social: {
        instagram_username: string | null;
        portfolio_url: string | null;
        twitter_username: string | null;
        paypal_email: string | null;
      };
    };
  };
  preview_photos: Array<{
    id: string;
    slug: string;
    created_at: string;
    updated_at: string;
    blur_hash: string;
    urls: {
      raw: string;
      full: string;
      regular: string;
      small: string;
      thumb: string;
      small_s3: string;
    };
  }>;
}

const mockCollections: ICollection[] = [
  {
    id: '1',
    title: 'Collection 1',
    description: 'Description 1',
    published_at: '2024-01-01',
    last_collected_at: '2024-01-02',
    updated_at: '2024-01-03',
    featured: true,
    total_photos: 10,
    private: false,
    share_key: 'share-key-1',
    tags: [
      { type: 'category', title: 'Nature' },
      { type: 'category', title: 'Landscape' },
    ],
    links: {
      self: 'self-link-1',
      html: 'html-link-1',
      photos: 'photos-link-1',
      related: 'related-link-1',
    },
    user: {
      id: 'user-1',
      updated_at: '2024-01-01',
      username: 'user1',
      name: 'User One',
      first_name: 'User',
      last_name: 'One',
      twitter_username: null,
      portfolio_url: null,
      bio: null,
      location: null,
      links: {
        self: 'self-link',
        html: 'html-link',
        photos: 'photos-link',
        likes: 'likes-link',
        portfolio: 'portfolio-link',
        following: 'following-link',
        followers: 'followers-link',
      },
      profile_image: {
        small: 'small-image-url',
        medium: 'medium-image-url',
        large: 'large-image-url',
      },
      instagram_username: null,
      total_collections: 5,
      total_likes: 100,
      total_photos: 50,
      total_promoted_photos: 10,
      total_illustrations: 0,
      total_promoted_illustrations: 0,
      accepted_tos: true,
      for_hire: false,
      social: {
        instagram_username: null,
        portfolio_url: null,
        twitter_username: null,
        paypal_email: null,
      },
    },
    cover_photo: {
      id: 'cover-photo-1',
      slug: 'cover-photo-slug-1',
      alternative_slugs: { en: 'english-slug' },
      created_at: '2024-01-01',
      updated_at: '2024-01-02',
      promoted_at: null,
      width: 1920,
      height: 1080,
      color: '#FFFFFF',
      blur_hash: 'blur-hash-1',
      description: 'Cover photo description 1',
      alt_description: 'Alt description 1',
      urls: {
        raw: 'raw-image-url-1',
        full: 'full-image-url-1',
        regular: 'regular-image-url-1',
        small: 'small-image-url-1',
        thumb: 'thumb-image-url-1',
        small_s3: 'small-s3-image-url-1',
      },
      links: {
        self: 'self-link',
        html: 'html-link',
        download: 'download-link',
        download_location: 'download-location-link',
      },
      likes: 50,
      liked_by_user: false,
      current_user_collections: [],
      sponsorship: null,
      topic_submissions: {},
      asset_type: 'image',
      user: {
        id: 'user-1',
        updated_at: '2024-01-01',
        username: 'user1',
        name: 'User One',
        first_name: 'User',
        last_name: 'One',
        twitter_username: null,
        portfolio_url: null,
        bio: null,
        location: null,
        links: {
          self: 'self-link',
          html: 'html-link',
          photos: 'photos-link',
          likes: 'likes-link',
          portfolio: 'portfolio-link',
          following: 'following-link',
          followers: 'followers-link',
        },
        profile_image: {
          small: 'small-image-url',
          medium: 'medium-image-url',
          large: 'large-image-url',
        },
        instagram_username: null,
        total_collections: 5,
        total_likes: 100,
        total_photos: 50,
        total_promoted_photos: 10,
        total_illustrations: 0,
        total_promoted_illustrations: 0,
        accepted_tos: true,
        for_hire: false,
        social: {
          instagram_username: null,
          portfolio_url: null,
          twitter_username: null,
          paypal_email: null,
        },
      },
    },
    preview_photos: [
      {
        id: 'preview-photo-1',
        slug: 'preview-photo-slug-1',
        created_at: '2024-01-01',
        updated_at: '2024-01-02',
        blur_hash: 'blur-hash-1',
        urls: {
          raw: 'raw-preview-image-url-1',
          full: 'full-preview-image-url-1',
          regular: 'regular-preview-image-url-1',
          small: 'small-preview-image-url-1',
          thumb: 'thumb-preview-image-url-1',
          small_s3: 'small-s3-preview-image-url-1',
        },
      },
    ],
  },
];

export { mockCollections };

