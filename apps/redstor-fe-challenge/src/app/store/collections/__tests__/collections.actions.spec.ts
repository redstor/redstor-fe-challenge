import { ICollection } from '../../../interfaces/collection.interface';
import { CollectionsActions } from '../collections.actions';
import { ApiResponse } from 'unsplash-js/dist/helpers/response';
import { IPhoto } from '../../../interfaces/photo.interface';

const data = [
  {
    id: 1,
    title: 'Grounded',
    published_at: new Date('2025-02-27T16:09:36Z'),
    cover_photo: {
      id: 'U9GZKDRyJp4',
      width: 2832,
      height: 4240,
      color: '#c0a68c',
      description: 'Water Colours',
      alt_description: 'a group of seaweed floating on top of a sandy beach',
      alternative_slugs: [],
      urls: {
        raw: '',
        full: '',
        regular: '',
        small: '',
        thumb: '',
        small_s3: ''
      },
      links: {
        self: '',
        html: '',
        download: '',
        download_location: ''
      },
      user: {
        id: 'opxTjfm4Yyo',
        username: 'summertime_studio',
        name: 'Summer Time',
        first_name: 'Summer Time',
        last_name: '',
        profile_image: {
          large: '',
          medium: '',
          small: ''
        },
        portfolio_url: '',
        location: ''
      },
      likes: 34,
      views: 19
    },
    total_photos: 57
  }
] as unknown as ICollection[];
const results: ICollection[] = data;
const total = 1;

const mockCollection = {
  status: 200,
  type: 'success',
  response: {
    results,
    total
  }
} as unknown as ApiResponse<{
  results: ICollection[];
  total: number;
}>;

const mockPhotoData = {
  status: 200,
  type: 'success',
  response: {
    results,
    total
  }
} as unknown as ApiResponse<{
  results: IPhoto[];
  total: number;
}>;

describe('loadCollections actions', () => {
  it('should return loadCollections', () => {
    const action = CollectionsActions.loadCollections({ page: 1, perPage: 10 });

    expect(action.type).toEqual('[Collections] Load Collections');
    expect(action.page).toEqual(1);
    expect(action.perPage).toEqual(10);
  });

  it('should return loadCollectionsSuccess', () => {
    const action = CollectionsActions.loadCollectionsSuccess(
      mockCollection.response?.results as ICollection[],
      mockCollection.response?.total as number
    );

    expect(action.type).toEqual('[Collections] Load Collections success');
    expect(action.total).toEqual(1);
  });

  it('should return loadCollectionsFailure', () => {
    const action = CollectionsActions.loadCollectionsFailure();

    expect(action.type).toEqual('[Collections] Load Collections failure');
  });

  it('should return loadPhotos', () => {
    const action = CollectionsActions.loadPhotos({ collectionId: '12345', page: 1, perPage: 10 });

    expect(action.type).toEqual('[Photos] Load Photos');
    expect(action.collectionId).toEqual('12345');
    expect(action.page).toEqual(1);
    expect(action.perPage).toEqual(10);
  });

  it('should return loadPhotosSuccess', () => {
    const action = CollectionsActions.loadPhotosSuccess(
      mockPhotoData.response?.results as IPhoto[],
      mockPhotoData.response?.total as number
    );

    expect(action.type).toEqual('[Photos] Load Photos success');
    expect(action.total).toEqual(1);
  });

  it('should return loadPhotosFailure', () => {
    const action = CollectionsActions.loadPhotosFailure();

    expect(action.type).toEqual('[Photos] Load Photos failure');
  });
});
