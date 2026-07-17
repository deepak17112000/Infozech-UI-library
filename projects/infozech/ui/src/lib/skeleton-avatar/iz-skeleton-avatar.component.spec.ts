import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzSkeletonAvatarComponent } from './iz-skeleton-avatar.component';

describe('IzSkeletonAvatarComponent', () => {
  let fixture: ComponentFixture<IzSkeletonAvatarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzSkeletonAvatarComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzSkeletonAvatarComponent);
    fixture.detectChanges();
  });

  it('should create', () => expect(fixture.componentInstance).toBeTruthy());
  it('applies size class', () => {
    fixture.componentRef.setInput('size', 'xl');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-skeleton-avatar--xl')).toBeTruthy();
  });
  it('applies shape class', () => {
    fixture.componentRef.setInput('shape', 'square');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-skeleton-avatar--square')).toBeTruthy();
  });
});
