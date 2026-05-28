/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Vehicle {
  id: string;
  name: string;
  category: "hyper-ev" | "performance" | "custom" | "sourced";
  description: Record<string, string>; // language code -> text
  specs: {
    power: string;
    acceleration: string;
    range?: string;
    topSpeed: string;
  };
  priceEtb: number;
  imageUrl: string;
  featured: boolean;
}

export interface ServiceItem {
  id: string;
  title: Record<string, string>;
  description: Record<string, string>;
  details: Record<string, string[]>;
  priceEtb: number;
  iconName: string; // lucide icon identifier
}

export interface FAQItem {
  id: string;
  question: Record<string, string>;
  answer: Record<string, string>;
}

export interface Testimonial {
  id: string;
  name: string;
  role: Record<string, string>;
  company: string;
  comment: Record<string, string>;
  stars: number;
  avatarUrl: string;
}

export type Language = "en" | "fr" | "ar" | "am";

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}
