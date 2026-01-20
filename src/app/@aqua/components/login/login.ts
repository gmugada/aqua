import { AfterViewInit, Component, ElementRef, Inject, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule }
  from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-login',
  imports: [
    MatFormFieldModule, CommonModule,
    MatInputModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatIconModule, MatToolbarModule, MatButtonModule, MatCardModule, MatIconModule, MatDividerModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login implements AfterViewInit {
  // Contact info (as provided)
  contact = {
    name: 'Ganesh',
    phone: '9876543210',
    address: 'Vizianagram',
    email: 'gabnes@gmnail.com'
  };

  // Hero content
  hero = {
    title: 'Advanced Aquaculture Solutions',
    subtitle: 'Minerals, Probiotics & Supplements for Shrimp and Fish Growth & Water Quality',
    cta: 'Explore Products',
    image: 'assets/aqua-hero.jpg'
  };

  // Product data (sample + extend later)
  products = [
    {
      name: 'R MIN MAX',
      image: 'assets/rminmax.png',
      description: 'Organic minerals, vitamins, amino acids & probiotics.',
      benefits: ['Controls white discoloration', 'Prevents mineral deficiency', 'Improves muscle quality']
    },
    {
      name: 'R-PROB',
      image: 'assets/rprob.jpg',
      description: 'Multi-strain probiotic for water & soil.',
      benefits: ['Reduces harmful bacteria', 'Improves pond soil', 'Maintains phytoplankton bloom']
    },
    {
      name: 'R BOOSTER',
      image: 'assets/robster.jpg',
      description: 'Growth promoter with probiotics & enzymes.',
      benefits: ['Improves digestion', 'Faster growth', 'Prevents loose shell']
    }
    // Add more items from your catalog if needed
  ];

  // Lazy-loaded info
  @ViewChild('lazySection', { static: true }) lazySection!: ElementRef<HTMLDivElement>;
  moreInfoLoaded = false;
  moreInfo = {
    title: 'Aquaculture Medicines: When and Why',
    blocks: [
      {
        heading: 'Water quality management',
        text: 'Use water probiotics to reduce ammonia, nitrite, and hydrogen sulfide, stabilize phytoplankton, and maintain healthy pond bottoms.'
      },
      {
        heading: 'Growth and feed efficiency',
        text: 'Growth promoters improve digestion and nutrient absorption, increasing FCR and uniform growth across shrimp/fish populations.'
      },
      {
        heading: 'Mineral balance and molting',
        text: 'Purified minerals support proper molting cycles, shell strength, and osmoregulation, minimizing soft-shell and stress.'
      },
      {
        heading: 'Stress and immunity',
        text: 'Vitamin blends (e.g., stable Vitamin C) aid tissue repair, boost immunity, and reduce mortality under environmental stress.'
      }
    ]
  };
  scrollTo(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }

  ngAfterViewInit(): void {
    // Initialize AOS for scroll animations
    // import('aos').then(AOS => {
    //   AOS.init({
    //     duration: 800,
    //     easing: 'ease-out-cubic',
    //     once: true,
    //     offset: 80
    //   });
    // });

    // IntersectionObserver to load additional info on scroll
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !this.moreInfoLoaded) {
        this.moreInfoLoaded = true;
      }
    }, { root: null, threshold: 0.15 });

    observer.observe(this.lazySection.nativeElement);
  }

  onExplore(): void {
    const el = document.getElementById('products');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  onContact(): void {
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
