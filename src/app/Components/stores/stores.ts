import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import {  CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";
import { StoreService } from '../../Services/store-service';

@Component({
  selector: 'app-stores',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './stores.html',
  styleUrl: './stores.css'
})
export class Stores implements AfterViewInit {
  stores: any[] = [];
  loading = true;
  error: string | null = null;
  
  @ViewChild('sliderTrack') sliderTrack!: ElementRef;
  @ViewChild('cardsTrack') cardsTrack!: ElementRef;
  currentSlideIndex = 0;
  currentCardIndex: number = 0;
  cardsPerView: number = 3;

  constructor(private storeService: StoreService) {}

  ngOnInit(): void {
    this.loadStores();
  }

  ngAfterViewInit(): void {
    this.updateSliderSize();
  }

  loadStores(): void {
    this.storeService.getAllStores().subscribe({
      next: (data) => {
        this.stores = data;
        this.loading = false;
        setTimeout(() => this.updateSliderSize(), 0);
      },
      error: (err) => {
        this.error = 'Failed to load stores. Please try again later.';
        this.loading = false;
        console.error('Error loading stores:', err);
      }
    });
  }

  prevSlide(): void {
    if (this.currentSlideIndex > 0) {
      this.currentSlideIndex--;
      this.scrollToCurrentSlide();
    }
  }

  nextSlide(): void {
    if (this.currentSlideIndex < this.stores.length - 1) {
      this.currentSlideIndex++;
      this.scrollToCurrentSlide();
    }
  }

  scrollToCurrentSlide(): void {
    const slideElement = this.sliderTrack.nativeElement.querySelector('.slider-slide');
    const slideWidth = slideElement.offsetWidth;
    this.sliderTrack.nativeElement.scrollTo({
      left: this.currentSlideIndex * slideWidth,
      behavior: 'smooth'
    });
  }

  updateSliderSize(): void {
    if (this.sliderTrack?.nativeElement) {
      const slides = this.sliderTrack.nativeElement.querySelectorAll('.slider-slide');
      slides.forEach((slide: HTMLElement) => {
        slide.style.width = `${this.sliderTrack.nativeElement.offsetWidth}px`;
      });
    }
  }

  prevCard(): void {
    if (this.currentCardIndex > 0) {
      this.currentCardIndex--;
      this.updateCardsPosition();
    }
  }

  nextCard(): void {
    if (this.currentCardIndex < this.stores.length - this.cardsPerView) {
      this.currentCardIndex++;
      this.updateCardsPosition();
    }
  }

  updateCardsPosition(): void {
    const track = this.cardsTrack.nativeElement;
    const cardWidth = track.children[0]?.clientWidth + 20; // Including gap
    track.style.transform = `translateX(-${this.currentCardIndex * cardWidth}px)`;
  }
}

