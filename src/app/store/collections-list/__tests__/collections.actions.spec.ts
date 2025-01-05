import { CollectionListActions } from '../collections-list.actions';
import { ICollection } from '@app/interfaces';

describe('Collections Actions', () => {

  describe('loadCollections', () => {
    it('should create an action to load collections', () => {
      const action = CollectionListActions.loadCollectionPhotos({collectionId : '1234'});
      expect(action.type).toBe('[Collections] Load Collections');
    });
  });

  describe('loadCollectionsSuccess', () => {
    it('should create an action with collections payload', () => {
      const collections: ICollection[] = [{
        id: '1',
        title: 'Sample Collection',
        description: 'This is a sample collection',
        published_at: '2024-01-01T00:00:00Z',
        last_collected_at: '2024-01-01T00:00:00Z',
        updated_at: '2024-01-01T00:00:00Z',
        featured: true,
        total_photos: 100,
        private: false,
        share_key: 'sample-share-key',
        tags: [
          { type: 'keyword', title: 'Nature' },
          { type: 'keyword', title: 'Landscape' }
        ],
        links: {
          self: 'https://api.example.com/collections/1',
          html: 'https://example.com/collections/1',
          photos: 'https://example.com/collections/1/photos',
          related: 'https://example.com/collections/1/related',
        },
        user: {
          id: 'user1',
          updated_at: '2024-01-01T00:00:00Z',
          username: 'user123',
          name: 'User One',
          first_name: 'User',
          last_name: 'One',
          twitter_username: null,
          portfolio_url: null,
          bio: null,
          location: null,
          links: {
            self: 'https://api.example.com/users/user1',
            html: 'https://example.com/users/user1',
            photos: 'https://example.com/users/user1/photos',
            likes: 'https://example.com/users/user1/likes',
            portfolio: 'https://example.com/users/user1/portfolio',
            following: 'https://example.com/users/user1/following',
            followers: 'https://example.com/users/user1/followers',
          },
          profile_image: {
            small: 'https://example.com/images/user1_small.jpg',
            medium: 'https://example.com/images/user1_medium.jpg',
            large: 'https://example.com/images/user1_large.jpg',
          },
          instagram_username: null,
          total_collections: 10,
          total_likes: 50,
          total_photos: 200,
          total_promoted_photos: 0,
          total_illustrations: 5,
          total_promoted_illustrations: 2,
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
          id: 'cover1',
          slug: 'cover1-slug',
          alternative_slugs: {},
          created_at: '2024-01-01T00:00:00Z',
          updated_at: '2024-01-01T00:00:00Z',
          promoted_at: null,
          width: 1920,
          height: 1080,
          color: '#000000',
          blur_hash: 'L4Xx-F@%OqW',
          description: null,
          alt_description: 'Beautiful landscape',
          urls: {
            raw: 'https://example.com/photos/cover1/raw',
            full: 'https://example.com/photos/cover1/full',
            regular: 'https://example.com/photos/cover1/regular',
            small: 'https://example.com/photos/cover1/small',
            thumb: 'https://example.com/photos/cover1/thumb',
            small_s3: 'https://example.com/photos/cover1/small_s3',
          },
          links: {
            self: 'https://api.example.com/photos/cover1',
            html: 'https://example.com/photos/cover1',
            download: 'https://example.com/photos/cover1/download',
            download_location: 'https://example.com/photos/cover1/download-location',
          },
          likes: 100,
          liked_by_user: false,
          current_user_collections: [],
          sponsorship: null,
          topic_submissions: {},
          asset_type: 'photo',
          user: {
            id: 'user1',
            updated_at: '2024-01-01T00:00:00Z',
            username: 'user123',
            name: 'User One',
            first_name: 'User',
            last_name: 'One',
            twitter_username: null,
            portfolio_url: null,
            bio: null,
            location: null,
            links: {
              self: 'https://api.example.com/users/user1',
              html: 'https://example.com/users/user1',
              photos: 'https://example.com/users/user1/photos',
              likes: 'https://example.com/users/user1/likes',
              portfolio: 'https://example.com/users/user1/portfolio',
              following: 'https://example.com/users/user1/following',
              followers: 'https://example.com/users/user1/followers',
            },
            profile_image: {
              small: 'https://example.com/images/user1_small.jpg',
              medium: 'https://example.com/images/user1_medium.jpg',
              large: 'https://example.com/images/user1_large.jpg',
            },
            instagram_username: null,
            total_collections: 10,
            total_likes: 50,
            total_photos: 200,
            total_promoted_photos: 0,
            total_illustrations: 5,
            total_promoted_illustrations: 2,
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
            id: 'preview1',
            slug: 'preview1-slug',
            created_at: '2024-01-01T00:00:00Z',
            updated_at: '2024-01-01T00:00:00Z',
            blur_hash: 'L4Xx-F@%OqW',
            urls: {
              raw: 'https://example.com/photos/preview1/raw',
              full: 'https://example.com/photos/preview1/full',
              regular: 'https://example.com/photos/preview1/regular',
              small: 'https://example.com/photos/preview1/small',
              thumb: 'https://example.com/photos/preview1/thumb',
              small_s3: 'https://example.com/photos/preview1/small_s3',
            },
          },
        ],
      }];

      const action = CollectionListActions.loadCollectionPhotosSuccess({photos : ''});
      expect(action.type).toBe('[Collections] Load Collections success');
      expect(action.photos).toEqual(collections);
    });
  });

  describe('loadCollectionsFailure', () => {
    it('should create an action with error payload', () => {
      const error = 'Something went wrong';
      const action = CollectionListActions.loadCollectionPhotosFailure({error : 'error'});
      expect(action.type).toBe('[Collections] Load Collections failure');
      expect(action.error).toEqual(error);
    });
  });
});
