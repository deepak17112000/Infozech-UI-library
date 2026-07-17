import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IzVideoPlayerComponent } from './iz-video-player.component';

describe('IzVideoPlayerComponent', () => {
  let component: IzVideoPlayerComponent;
  let fixture: ComponentFixture<IzVideoPlayerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IzVideoPlayerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IzVideoPlayerComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('src', 'https://example.com/sample.mp4');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render a video element', () => {
    const video = fixture.nativeElement.querySelector('.iz-video-player__video');
    expect(video).toBeTruthy();
  });

  it('should show native controls by default', () => {
    const video: HTMLVideoElement = fixture.nativeElement.querySelector('video');
    expect(video.controls).toBeTrue();
  });

  it('should hide controls when controls is false', () => {
    fixture.componentRef.setInput('controls', false);
    fixture.detectChanges();
    const video: HTMLVideoElement = fixture.nativeElement.querySelector('video');
    expect(video.controls).toBeFalse();
  });

  it('should apply poster attribute', () => {
    fixture.componentRef.setInput('poster', 'https://example.com/poster.jpg');
    fixture.detectChanges();
    const video: HTMLVideoElement = fixture.nativeElement.querySelector('video');
    expect(video.poster).toContain('poster.jpg');
  });

  it('should emit videoPlay on play event', () => {
    const spy = jasmine.createSpy('videoPlay');
    component.videoPlay.subscribe(spy);
    const video: HTMLVideoElement = fixture.nativeElement.querySelector('video');
    video.dispatchEvent(new Event('play'));
    expect(spy).toHaveBeenCalled();
  });

  it('should emit videoPause on pause event', () => {
    const spy = jasmine.createSpy('videoPause');
    component.videoPause.subscribe(spy);
    const video: HTMLVideoElement = fixture.nativeElement.querySelector('video');
    video.dispatchEvent(new Event('pause'));
    expect(spy).toHaveBeenCalled();
  });

  it('should emit videoEnded on ended event', () => {
    const spy = jasmine.createSpy('videoEnded');
    component.videoEnded.subscribe(spy);
    const video: HTMLVideoElement = fixture.nativeElement.querySelector('video');
    video.dispatchEvent(new Event('ended'));
    expect(spy).toHaveBeenCalled();
  });

  it('should emit videoError on error event', () => {
    const spy = jasmine.createSpy('videoError');
    component.videoError.subscribe(spy);
    const video: HTMLVideoElement = fixture.nativeElement.querySelector('video');
    video.dispatchEvent(new Event('error'));
    expect(spy).toHaveBeenCalled();
  });

  it('should not autoplay by default', () => {
    const video: HTMLVideoElement = fixture.nativeElement.querySelector('video');
    expect(video.autoplay).toBeFalse();
  });

  it('should not loop by default', () => {
    const video: HTMLVideoElement = fixture.nativeElement.querySelector('video');
    expect(video.loop).toBeFalse();
  });
});
