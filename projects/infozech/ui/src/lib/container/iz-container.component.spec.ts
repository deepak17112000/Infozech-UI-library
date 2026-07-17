import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzContainerComponent } from './iz-container.component';

describe('IzContainerComponent', () => {
  let fixture: ComponentFixture<IzContainerComponent>;
  let component: IzContainerComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [IzContainerComponent] }).compileComponents();
    fixture = TestBed.createComponent(IzContainerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());
  it('applies maxWidth class', () => {
    fixture.componentRef.setInput('maxWidth', 'lg');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.iz-container--lg')).toBeTruthy();
  });
  it('applies centered class by default', () => expect(fixture.nativeElement.querySelector('.iz-container--centered')).toBeTruthy());
});
