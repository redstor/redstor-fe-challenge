export interface IPhoto {
  id: string;
  width: number;
  height: number;
  color: string;
  description: string;
  alt_description: string;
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
  user: {
    id: string;
    username: string;
    name: string;
    first_name: string;
    last_name: string;
    profile_image: {
      large: string;
      medium: string;
      small: string;
    };
    portfolio_url: string;
    location: string;
  };
  likes: number;
  views: number;

}

export interface IPhotoSingle {
  id: string;
  width: number;
  height: number;
  color: string;
  description: string;
  alt_description: string;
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
  user: {
    id: string;
    username: string;
    name: string;
    first_name: string;
    last_name: string;
    profile_image: {
      large: string;
      medium: string;
      small: string;
    };
    portfolio_url: string;
    location: string;
  };
  likes: number;
  views: number;
  tags: Array<{
    type: string;
    title: string;
  }>;
  exif: {
    make: string
    model: string
    name: string
  }
  created_at: string;
  updated_at: string;
  current_user_collections: Array<any>;
  related_collections: {
    total: number;
    type: string;
    results: IRelatedCollection[]
  },
}


export interface IPreviewPhoto {
  id: string;
  slug: string;
  created_at: string;
  updated_at: string;
  blur_hash: string;
  asset_type: string;
  urls: {
    raw: string;
    full: string;
    regular: string;
    small: string;
    thumb: string;
    small_s3: string;
  };
}

export interface IRelatedCollection {
  id: string;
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
  preview_photos: IPreviewPhoto[]
  user: {
    id: string;
    updated_at: string;
    username: string;
    name: string;
    first_name: string;
    last_name: string;
    twitter_username: string | null;
    portfolio_url: string | null;
    bio: string;
    location: string;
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
    instagram_username: string;
    total_collections: number;
    total_likes: number;
    total_photos: number;
    total_promoted_photos: number;
    total_illustrations: number;
    total_promoted_illustrations: number;
    accepted_tos: boolean;
    for_hire: boolean;
    social: {
      instagram_username: string;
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
    promoted_at: string;
    width: number;
    height: number;
    color: string;
    blur_hash: string;
    description: string | null;
    alt_description: string;
    breadcrumbs: Array<any>;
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
    sponsorship: any;
    topic_submissions: Record<string, { status: string; approved_on?: string }>;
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
      bio: string;
      location: string;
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
      instagram_username: string;
      total_collections: number;
      total_likes: number;
      total_photos: number;
      total_promoted_photos: number;
      total_illustrations: number;
      total_promoted_illustrations: number;
      accepted_tos: boolean;
      for_hire: boolean;
      social: {
        instagram_username: string;
        portfolio_url: string | null;
        twitter_username: string | null;
        paypal_email: string | null;
      };
    };
  };
}


export const mockPhotos: IPhoto[] = [
  {
    id: '1',
    width: 1920,
    height: 1080,
    color: '#ff5733',
    description: 'Beautiful landscape with mountains and a river.',
    alt_description: 'A breathtaking view of mountains and a river',
    urls: {
      raw: 'https://example.com/photo1/raw',
      full: 'https://example.com/photo1/full',
      regular: 'https://example.com/photo1/regular',
      small: 'https://example.com/photo1/small',
      thumb: 'https://example.com/photo1/thumb',
      small_s3: 'https://example.com/photo1/small_s3',
    },
    links: {
      self: 'https://example.com/photo1',
      html: 'https://example.com/photo1/html',
      download: 'https://example.com/photo1/download',
      download_location: 'https://example.com/photo1/download_location',
    },
    user: {
      id: 'user1',
      username: 'johndoe',
      name: 'John Doe',
      first_name: 'John',
      last_name: 'Doe',
      profile_image: {
        large: 'https://example.com/johndoe/large.jpg',
        medium: 'https://example.com/johndoe/medium.jpg',
        small: 'https://example.com/johndoe/small.jpg',
      },
      portfolio_url: 'https://example.com/johndoe/portfolio',
      location: 'New York, USA',
    },
    likes: 150,
    views: 1200,
  },
  {
    id: '2',
    width: 1600,
    height: 900,
    color: '#c70039',
    description: 'A beautiful sunset over the ocean.',
    alt_description: 'Sunset over the ocean with vibrant colors.',
    urls: {
      raw: 'https://example.com/photo2/raw',
      full: 'https://example.com/photo2/full',
      regular: 'https://example.com/photo2/regular',
      small: 'https://example.com/photo2/small',
      thumb: 'https://example.com/photo2/thumb',
      small_s3: 'https://example.com/photo2/small_s3',
    },
    links: {
      self: 'https://example.com/photo2',
      html: 'https://example.com/photo2/html',
      download: 'https://example.com/photo2/download',
      download_location: 'https://example.com/photo2/download_location',
    },
    user: {
      id: 'user2',
      username: 'janesmith',
      name: 'Jane Smith',
      first_name: 'Jane',
      last_name: 'Smith',
      profile_image: {
        large: 'https://example.com/janesmith/large.jpg',
        medium: 'https://example.com/janesmith/medium.jpg',
        small: 'https://example.com/janesmith/small.jpg',
      },
      portfolio_url: 'https://example.com/janesmith/portfolio',
      location: 'Los Angeles, USA',
    },
    likes: 200,
    views: 1500,
  },
  {
    id: '3',
    width: 1280,
    height: 720,
    color: '#900c3f',
    description: 'A calm lake surrounded by trees and mountains.',
    alt_description: 'A serene lake with trees and mountains in the background',
    urls: {
      raw: 'https://example.com/photo3/raw',
      full: 'https://example.com/photo3/full',
      regular: 'https://example.com/photo3/regular',
      small: 'https://example.com/photo3/small',
      thumb: 'https://example.com/photo3/thumb',
      small_s3: 'https://example.com/photo3/small_s3',
    },
    links: {
      self: 'https://example.com/photo3',
      html: 'https://example.com/photo3/html',
      download: 'https://example.com/photo3/download',
      download_location: 'https://example.com/photo3/download_location',
    },
    user: {
      id: 'user3',
      username: 'michaeljohnson',
      name: 'Michael Johnson',
      first_name: 'Michael',
      last_name: 'Johnson',
      profile_image: {
        large: 'https://example.com/michaeljohnson/large.jpg',
        medium: 'https://example.com/michaeljohnson/medium.jpg',
        small: 'https://example.com/michaeljohnson/small.jpg',
      },
      portfolio_url: 'https://example.com/michaeljohnson/portfolio',
      location: 'Chicago, USA',
    },
    likes: 80,
    views: 950,
  }
];

