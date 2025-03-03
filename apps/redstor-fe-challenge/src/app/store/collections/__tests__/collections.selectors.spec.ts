import { ApiResponse } from 'unsplash-js/dist/helpers/response';
import { State } from '../collections.reducer';
import { CollectionsSelectors } from '../collections.selectors';
import { ICollection } from '../../../interfaces/collection.interface';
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

describe('Collections Selectors', () => {
  const loadedDataState: State = {
    collections: mockCollection.response?.results as ICollection[],
    photos: mockPhotoData.response?.results as IPhoto[],
    total: 1,
    isLoading: true
  };

  const initialDataState: State = {
    collections: [],
    photos: [],
    total: 0,
    isLoading: false
  };

  it('should select the initial state', () => {
    const state = CollectionsSelectors.selectCollectionsFeature.projector(initialDataState);
    expect(state.collections).toEqual([]);
    expect(state.photos).toEqual([]);
    expect(state.total).toBe(0);
    expect(state.isLoading).toBe(false);
  });

  it('should select the collections state', () => {
    const collections = CollectionsSelectors.selectCollections.projector(loadedDataState);
    expect(collections).toEqual(mockCollection.response?.results as ICollection[]);
  });

  it('should select the photos state', () => {
    const photos = CollectionsSelectors.selectPhotos.projector(loadedDataState);
    expect(photos).toEqual(mockPhotoData.response?.results as IPhoto[]);
  });

  it('should select the collections state', () => {
    const total = CollectionsSelectors.selectTotal.projector(loadedDataState);
    expect(total).toBe(1);
  });
});
