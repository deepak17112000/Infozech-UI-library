import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzSkeletonCardComponent } from './iz-skeleton-card.component';

describe('IzSkeletonCardComponent', () => {
  let fixture: ComponentFixture<IzSkeletonCardComponent>;
  let component: IzSkeletonCardComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzSkeletonCardComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzSkeletonCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());
  it('shows media by default', () => expect(fixture.nativeElement.querySelector('.iz-skeleton-card__media')).toBeTruthy());
  it('hides media when showMedia=false', () => {
    fixture.componentRef.setInput('showMedia', false);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-skeleton-card__media')).toBeNull();
  });
  it('shows avatar when showAvatar=true', () => {
    fixture.componentRef.setInput('showAvatar', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-skeleton-card__avatar')).toBeTruthy();
  });
});
