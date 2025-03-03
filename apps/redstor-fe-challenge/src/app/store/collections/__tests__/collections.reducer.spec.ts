import { Action } from '@ngrx/store';
import { initialState, reducer } from '../collections.reducer';
import { CollectionsActions } from '../collections.actions';
import { ApiResponse } from 'unsplash-js/dist/helpers/response';
import { ICollection } from '../../../interfaces/collection.interface';
import { IPhoto } from '../../../interfaces';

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
const total = 0;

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

describe('Collections Reducer', () => {
  describe('an unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as Action;

      const result = reducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('loadCollectionsSuccess action', () => {
    it('should update previous state', () => {
      const action = CollectionsActions.loadCollectionsSuccess(
        mockCollection.response?.results as ICollection[],
        mockCollection.response?.total as number
      );

      const result = reducer(initialState, action);

      expect(result.collections).toEqual(mockCollection.response?.results as ICollection[]);
      expect(result.isLoading).toEqual(false);
    });
  });

  describe('loadCollectionsFailure action', () => {
    it('should update previous state', () => {
      const action = CollectionsActions.loadCollectionsFailure();

      const result = reducer(initialState, action);

      expect(result.collections).toEqual([]);
      expect(result.isLoading).toEqual(false);
    });
  });

  describe('loadPhotosSuccess action', () => {
    it('should update previous state', () => {
      const action = CollectionsActions.loadPhotosSuccess(
        mockPhotoData.response?.results as IPhoto[],
        mockPhotoData.response?.total as number
      );

      const result = reducer(initialState, action);

      expect(result.photos).toEqual(mockPhotoData.response?.results as IPhoto[]);
      expect(result.isLoading).toEqual(false);
    });
  });

  describe('loadPhotosFailure action', () => {
    it('should update previous state', () => {
      const action = CollectionsActions.loadPhotosFailure();

      const result = reducer(initialState, action);

      expect(result.photos).toEqual([]);
      expect(result.isLoading).toEqual(false);
    });
  });
});
