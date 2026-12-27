export interface AudioVersion {
  language: 'en' | 'fi' | 'ar';
  fileName: string;
  filePath: string;
  duration?: string;
  seoTitle?: string;
  seoDescription?: string;
}

export interface AudioMetadata {
  id: string;
  title: string;
  description: string;
  fileName: string;
  filePath: string;
  duration?: string;
  category: string;
  tags: string[];
  publishedDate: string;
  author: string;
  coverImage: string;
  language: 'en' | 'fi' | 'ar';
  featured?: boolean;
  size?: number;
  bitrate?: string;
  format?: string;
  slug: string;
  seoTitle?: string;
  seoDescription?: string;
  socialImage?: string;
  // New field for multiple language versions
  versions?: AudioVersion[];
  // Indicates if this is a multi-language audio
  isMultiLanguage?: boolean;
}

export interface AudioLibraryConfig {
  title: string;
  description: string;
  author: string;
  website: string;
  coverImage: string;
  copyright: string;
}
