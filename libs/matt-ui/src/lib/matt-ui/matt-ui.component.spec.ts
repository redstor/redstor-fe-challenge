import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MattUiComponent } from './matt-ui.component';

describe('MattUiComponent', () => {
  let component: MattUiComponent;
  let fixture: ComponentFixture<MattUiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MattUiComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(MattUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
