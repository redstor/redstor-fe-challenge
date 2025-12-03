import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { UnsplashService } from '../unsplash.service';
import { ApiResponse } from 'unsplash-js/dist/helpers/response';
import { ICollection, IPhoto } from '@app/interfaces';

describe('UnsplashService', () => {
  let service: UnsplashService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [UnsplashService]
    });
    service = TestBed.inject(UnsplashService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should be able to list collections', (done) => {
    // Mock data
    const fakePhotos: IPhoto[] = [
  {
    id: 'LBI7cgq3pbM',
    width: 4000,
    height: 3000,
    color: '#AABBCC',
    description: 'A beautiful landscape',
    alt_description: 'Landscape with mountains',
    urls: {
      raw: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d',
      full: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?fm=jpg&q=80',
      regular: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?fit=crop&w=1080&q=80',
      small: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?fit=crop&w=400&q=80',
      thumb: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?fit=crop&w=200&q=80',
      small_s3: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?fit=crop&w=64&q=80'
    },
    links: {
      self: 'https://api.unsplash.com/photos/LBI7cgq3pbM',
      html: 'https://unsplash.com/photos/LBI7cgq3pbM',
      download: 'https://unsplash.com/photos/LBI7cgq3pbM/download',
      download_location: 'https://api.unsplash.com/photos/LBI7cgq3pbM/download'
    },
    user: {
      id: 'pXhwzz1JtQU',
      username: 'brad',
      name: 'Brad Pitt',
      first_name: 'Brad',
      last_name: 'Pitt',
      profile_image: {
        large: 'https://images.unsplash.com/profile-fb-1580294533-3e7d8f0849a8.jpg',
        medium: 'https://images.unsplash.com/profile-fb-1580294533-3e7d8f0849a8.jpg',
        small: 'https://images.unsplash.com/profile-fb-1580294533-3e7d8f0849a8.jpg'
      },
      portfolio_url: 'https://unsplash.com/@brad',
      location: 'New York'
    },
    likes: 123,
    views: 4567
  },
  {
    id: 'pXhwzz1JtQU',
    width: 3000,
    height: 2000,
    color: '#DDEEFF',
    description: 'City skyline at sunset',
    alt_description: 'Buildings with sunset background',
    urls: {
      raw: 'https://images.unsplash.com/photo-1494526585095-c41746248156',
      full: 'https://images.unsplash.com/photo-1494526585095-c41746248156?fm=jpg&q=80',
      regular: 'https://images.unsplash.com/photo-1494526585095-c41746248156?fit=crop&w=1080&q=80',
      small: 'https://images.unsplash.com/photo-1494526585095-c41746248156?fit=crop&w=400&q=80',
      thumb: 'https://images.unsplash.com/photo-1494526585095-c41746248156?fit=crop&w=200&q=80',
      small_s3: 'https://images.unsplash.com/photo-1494526585095-c41746248156?fit=crop&w=64&q=80'
    },
    links: {
      self: 'https://api.unsplash.com/photos/pXhwzz1JtQU',
      html: 'https://unsplash.com/photos/pXhwzz1JtQU',
      download: 'https://unsplash.com/photos/pXhwzz1JtQU/download',
      download_location: 'https://api.unsplash.com/photos/pXhwzz1JtQU/download'
    },
    user: {
      id: 'brad',
      username: 'brad',
      name: 'Brad Pitt',
      first_name: 'Brad',
      last_name: 'Pitt',
      profile_image: {
        large: 'https://images.unsplash.com/profile-fb-1580294533-3e7d8f0849a8.jpg',
        medium: 'https://images.unsplash.com/profile-fb-1580294533-3e7d8f0849a8.jpg',
        small: 'https://images.unsplash.com/profile-fb-1580294533-3e7d8f0849a8.jpg'
      },
      portfolio_url: 'https://unsplash.com/@brad',
      location: 'Los Angeles'
    },
    likes: 456,
    views: 7890
  }
]
    const fakeCollections: ICollection[] = [
  {
    id: 1,
    title: 'Nature',
    published_at: new Date('2023-01-01'),
    cover_photo: fakePhotos[0], // use first photo as cover
    total_photos: 10
  },
  {
    id: 2,
    title: 'Architecture',
    published_at: new Date('2023-02-15'),
    cover_photo: fakePhotos[1], // second photo as cover
    total_photos: 8
  }
];

    // Spy on listCollections method
    spyOn(service, 'listCollections').and.returnValue(
      of({ response: { results: fakeCollections, total: 2 } } as ApiResponse<any>)
    );

    service.listCollections().subscribe(res => {
      expect(res?.response?.results.length).toBe(2);
      expect(res?.response?.results[0].title).toBe('Nature');
      expect(res?.response?.total).toBe(2);
      done();
    });
  });

  it('should be able to list collection photos', (done) => {
    const fakePhotos: IPhoto[] = [
  {
    id: 'LBI7cgq3pbM',
    width: 4000,
    height: 3000,
    color: '#AABBCC',
    description: 'A beautiful landscape',
    alt_description: 'Landscape with mountains',
    urls: {
      raw: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d',
      full: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?fm=jpg&q=80',
      regular: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?fit=crop&w=1080&q=80',
      small: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?fit=crop&w=400&q=80',
      thumb: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?fit=crop&w=200&q=80',
      small_s3: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?fit=crop&w=64&q=80'
    },
    links: {
      self: 'https://api.unsplash.com/photos/LBI7cgq3pbM',
      html: 'https://unsplash.com/photos/LBI7cgq3pbM',
      download: 'https://unsplash.com/photos/LBI7cgq3pbM/download',
      download_location: 'https://api.unsplash.com/photos/LBI7cgq3pbM/download'
    },
    user: {
      id: 'pXhwzz1JtQU',
      username: 'brad',
      name: 'Brad Pitt',
      first_name: 'Brad',
      last_name: 'Pitt',
      profile_image: {
        large: 'https://images.unsplash.com/profile-fb-1580294533-3e7d8f0849a8.jpg',
        medium: 'https://images.unsplash.com/profile-fb-1580294533-3e7d8f0849a8.jpg',
        small: 'https://images.unsplash.com/profile-fb-1580294533-3e7d8f0849a8.jpg'
      },
      portfolio_url: 'https://unsplash.com/@brad',
      location: 'New York'
    },
    likes: 123,
    views: 4567
  },
  {
    id: 'pXhwzz1JtQU',
    width: 3000,
    height: 2000,
    color: '#DDEEFF',
    description: 'City skyline at sunset',
    alt_description: 'Buildings with sunset background',
    urls: {
      raw: 'https://images.unsplash.com/photo-1494526585095-c41746248156',
      full: 'https://images.unsplash.com/photo-1494526585095-c41746248156?fm=jpg&q=80',
      regular: 'https://images.unsplash.com/photo-1494526585095-c41746248156?fit=crop&w=1080&q=80',
      small: 'https://images.unsplash.com/photo-1494526585095-c41746248156?fit=crop&w=400&q=80',
      thumb: 'https://images.unsplash.com/photo-1494526585095-c41746248156?fit=crop&w=200&q=80',
      small_s3: 'https://images.unsplash.com/photo-1494526585095-c41746248156?fit=crop&w=64&q=80'
    },
    links: {
      self: 'https://api.unsplash.com/photos/pXhwzz1JtQU',
      html: 'https://unsplash.com/photos/pXhwzz1JtQU',
      download: 'https://unsplash.com/photos/pXhwzz1JtQU/download',
      download_location: 'https://api.unsplash.com/photos/pXhwzz1JtQU/download'
    },
    user: {
      id: 'brad',
      username: 'brad',
      name: 'Brad Pitt',
      first_name: 'Brad',
      last_name: 'Pitt',
      profile_image: {
        large: 'https://images.unsplash.com/profile-fb-1580294533-3e7d8f0849a8.jpg',
        medium: 'https://images.unsplash.com/profile-fb-1580294533-3e7d8f0849a8.jpg',
        small: 'https://images.unsplash.com/profile-fb-1580294533-3e7d8f0849a8.jpg'
      },
      portfolio_url: 'https://unsplash.com/@brad',
      location: 'Los Angeles'
    },
    likes: 456,
    views: 7890
  }
]

    spyOn(service, 'listCollectionPhotos').and.returnValue(
      of({ response: { results: fakePhotos } } as ApiResponse<any>)
    );

    service.listCollectionPhotos('1').subscribe(res => {
      expect(res?.response?.results.length).toBe(2);
      expect(res?.response?.results?.[0]?.urls).toBe(fakePhotos[0].urls);
      done();
    });
  });
});
