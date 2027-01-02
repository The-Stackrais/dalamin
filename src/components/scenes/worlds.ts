import type { ComponentType } from 'react';
import { AdsScene, AppScene, MapScene, NightScene, SearchScene, SocialScene, StoreScene, WebAppScene, WebsiteScene } from './service-scenes';

type World = {
  Scene: ComponentType;
  /** A second picture for the service's own page. */
  PageScene?: ComponentType;
  color: string;
  dark?: boolean;
};

/** Every service has its own color and its own small moving picture. */
export const worlds: Record<string, World> = {
  'business-websites': { Scene: WebsiteScene, color: 'bg-violet text-white on-dark', dark: true },
  'online-stores': { Scene: StoreScene, color: 'bg-leaf' },
  'mobile-apps': { Scene: AppScene, color: 'bg-pink' },
  'web-apps': { Scene: WebAppScene, color: 'bg-sky' },
  'seo-and-ai-search': { Scene: SearchScene, color: 'bg-lilac' },
  'google-maps': { Scene: MapScene, color: 'bg-aqua' },
  'ads-and-social-media': { Scene: SocialScene, PageScene: AdsScene, color: 'bg-peach' },
  'ai-chat-and-automation': { Scene: NightScene, color: 'bg-ink text-white on-dark', dark: true },
};
