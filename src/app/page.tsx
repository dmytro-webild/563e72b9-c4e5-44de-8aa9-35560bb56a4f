"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="large"
        background="fluid"
        cardStyle="soft-shadow"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Experience",
          id: "experience",
        },
        {
          name: "Gallery",
          id: "gallery",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="SIERRA BRASSERIE"
      button={{
        text: "Reserve",
        href: "#reserve",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "sparkles-gradient",
      }}
      title="Indulge in Elegance. Savor Perfection."
      description="Wagyu. Rib Eye. Fine Wine. A dining experience where every detail is crafted for those who expect more."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/view-christmas-decor-table_23-2150678952.jpg",
          alt: "Luxury Steak",
        },
        {
          src: "http://img.b2bpic.net/free-photo/side-view-hand-pouring-wine-carafe_23-2149746486.jpg",
          alt: "Wine Pour",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-cooks-fried-meat-pan-pour-tomato-juice_140725-9177.jpg",
          alt: "Table Setting",
        },
        {
          src: "http://img.b2bpic.net/free-photo/hand-pouring-pomegranate-juice-glass-cup-with-ice-cubes_114579-52076.jpg",
          alt: "Ambiance",
        },
        {
          src: "http://img.b2bpic.net/free-photo/valentine-s-day-celebration-with-flowers_23-2151917799.jpg",
          alt: "Valentine's day celebration with flowers",
        },
      ]}
      buttons={[
        {
          text: "Reserve a Table",
          href: "#reserve",
        },
        {
          text: "Order Online",
          href: "#order",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Wagyu Selection",
        },
        {
          type: "text",
          text: "Fine Wine",
        },
        {
          type: "text",
          text: "Private Dining",
        },
        {
          type: "text",
          text: "Chef's Table",
        },
        {
          type: "text",
          text: "Open Nightly",
        },
      ]}
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          title: "Excellent",
          quote: "Best steak I’ve ever had.",
          name: "John Doe",
          role: "Foodie",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-white-poinsettia-assortement_23-2149138711.jpg",
        },
        {
          id: "2",
          title: "Great",
          quote: "Luxury dining without the stiffness.",
          name: "Jane Smith",
          role: "Local",
          imageSrc: "http://img.b2bpic.net/free-photo/restaurant-table-with-cutlery_23-2148172713.jpg",
        },
        {
          id: "3",
          title: "Perfect",
          quote: "Perfect date night spot.",
          name: "Alice Brown",
          role: "Guest",
          imageSrc: "http://img.b2bpic.net/free-photo/candlelight-dinner-glass-juice_140725-9361.jpg",
        },
        {
          id: "4",
          title: "Amazing",
          quote: "Wine selection is unmatched.",
          name: "Bob White",
          role: "Connoisseur",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-wine-carafe-table_23-2149631791.jpg",
        },
        {
          id: "5",
          title: "Stellar",
          quote: "Everything was divine.",
          name: "Carol Black",
          role: "Diner",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-high-quality-wine-still-life_23-2149710957.jpg",
        },
      ]}
      title="Guest Accolades"
      description="4.5 Rating from 940+ Guests"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Wagyu Burger",
          price: "$38",
          imageSrc: "http://img.b2bpic.net/free-photo/tasty-truffle-dish-arrangement-top-view_23-2149525169.jpg",
        },
        {
          id: "p2",
          name: "Rib Eye Steak",
          price: "$65",
          imageSrc: "http://img.b2bpic.net/free-photo/risotto-rice-with-mushrooms-white-ceramic-plate_23-2147925971.jpg",
        },
        {
          id: "p3",
          name: "Creamy Risotto",
          price: "$28",
          imageSrc: "http://img.b2bpic.net/free-photo/fried-steak-table_140725-44194.jpg",
        },
        {
          id: "p4",
          name: "Truffle Fries",
          price: "$12",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-delicious-burger-composition_23-2148868224.jpg",
        },
        {
          id: "p5",
          name: "Caesar Salad",
          price: "$18",
          imageSrc: "http://img.b2bpic.net/free-photo/fusilli-pasta-with-mushrooms-chicken-top-view_114579-10677.jpg",
        },
        {
          id: "p6",
          name: "Chocolate Soufflé",
          price: "$15",
          imageSrc: "http://img.b2bpic.net/free-photo/steamed-bao-bun-with-braised-pork-belly-fresh-asian-slaw_84443-85877.jpg",
        },
      ]}
      title="Signature Menu"
      description="Exquisite dishes crafted with premium ingredients."
      buttons={[
        {
          text: "View Full Menu",
          href: "/menu",
        },
      ]}
    />
  </div>

  <div id="experience" data-section="experience">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="A True Dining Experience"
      description="At Sierra Brasserie, dining is not just a meal — it’s an experience crafted for the soul."
      bulletPoints={[
        {
          title: "Ambient Lighting",
          description: "Intimate atmosphere.",
        },
        {
          title: "Crafted Cocktails",
          description: "Premium spirits.",
        },
        {
          title: "Modern Charm",
          description: "Elegant interior.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/virtual-love-cute-blonde-girl-red-dress-distance-date-with-wine-candles-talking_140725-163854.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="perfect-for" data-section="perfect-for">
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Romantic Dates",
          description: "The perfect intimate escape.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-dining-table-arrangement_23-2150312216.jpg",
        },
        {
          title: "Business Dinners",
          description: "Impress your colleagues.",
          imageSrc: "http://img.b2bpic.net/free-photo/profiteroles-chocolate-sauce-inside-white-plate_114579-2410.jpg",
        },
        {
          title: "Celebrations",
          description: "Make memories here.",
          imageSrc: "http://img.b2bpic.net/free-photo/wine-glass_1203-2992.jpg",
        },
      ]}
      title="Perfect For"
      description="Every occasion deserves a special setting."
    />
  </div>

  <div id="gallery" data-section="gallery">
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Steak Close-ups",
          description: "Exquisite details.",
          imageSrc: "http://img.b2bpic.net/free-photo/group-adult-friends-having-dinner-together_23-2148454168.jpg",
        },
        {
          title: "Wine Pours",
          description: "Fine spirits.",
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-dining-room-authentic-interior-design_53876-129853.jpg",
        },
        {
          title: "Ambiance",
          description: "Modern elegance.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-food-styling-steak-rustic-style_53876-42887.jpg",
        },
      ]}
      title="Visual Gallery"
      description="A glimpse into our world."
    />
  </div>

  <div id="hours" data-section="hours">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Opening Hours"
      tag="Daily"
      metrics={[
        {
          id: "m1",
          value: "11 AM",
          description: "Open Daily",
        },
        {
          id: "m2",
          value: "10 PM",
          description: "Close Daily",
        },
        {
          id: "m3",
          value: "7 Days",
          description: "Available",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "rotated-rays-animated",
      }}
      text="Find us. Experience us."
      buttons={[
        {
          text: "Get Directions",
          href: "#map",
        },
        {
          text: "Call Now",
          href: "tel:+123456789",
        },
        {
          text: "Reserve Instantly",
          href: "#reserve",
        },
      ]}
    />
  </div>

  <div id="final-cta" data-section="final-cta">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      text="Tables fill fast. Don’t miss out. Reserve Your Table Now"
      buttons={[
        {
          text: "Reserve Table",
          href: "#reserve",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-vector/brewery-landing-page-design_23-2150131057.jpg"
      logoText="SIERRA BRASSERIE"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy",
              href: "#",
            },
            {
              label: "Terms",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
