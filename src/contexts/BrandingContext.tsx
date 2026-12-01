import React, { createContext, useContext, useEffect } from 'react';
import { getHexColor, hexToRgb } from '../lib/colors';

interface BrandingSettings {
  siteName: string;
  tagline: string;
  primaryColor: string;
  accentColor: string;
  logoUrl?: string;
  faviconUrl?: string;
  content: {
    about: {
      hero: string;
      mission: string;
      commitment: string;
    };
    contact: {
      address: string;
      legalEmail: string;
      supportEmail: string;
      phone: string;
    };
    privacy: string;
    terms: string;
    dmca: string;
    aup: string;
  };
}

const legalPublicBase = import.meta.env.BASE_URL;
const legalPublicAsset = (filename: string) => `${legalPublicBase}${filename}`;

const defaultBranding: BrandingSettings = {
  siteName: "GR Legal",
  tagline: "Protect • Advise • Empower",
  primaryColor: "purple-600",
  accentColor: "amber-400",
  logoUrl: legalPublicAsset("android-chrome-512x512.png"),
  faviconUrl: legalPublicAsset("favicon.ico"),
  content: {
    about: {
      hero: "GR Studios AI is an independent creative and technology business. GR Legal is its public center for policies, support, and requests related to its websites and apps.",
      mission: "Use GR Legal to find privacy policies, terms of service, refund information, and account or data deletion instructions. Each service has its own policies and support information.",
      commitment: "For help finding a policy or making a request, email support@grstudios.shop."
    },
    contact: {
      address: "Business Support",
      legalEmail: "support@grstudios.shop",
      supportEmail: "support@grstudios.shop",
      phone: "(918) 558-0315"
    },
    privacy: "GR Studios AI collects information necessary to provide ultra-low latency cloud services and customized AI experiences.",
    terms: "By accessing GR Studios AI services, you certify that your digital identity is verified.",
    dmca: "GR Studios AI respects the intellectual property rights of all digital creators.",
    aup: "You may not use GR Studios AI infrastructure to conduct cyber-warfare."
  }
};

interface BrandingContextType {
  branding: BrandingSettings;
  loading: boolean;
}

const BrandingContext = createContext<BrandingContextType | undefined>(undefined);

export function BrandingProvider({ children }: { children: React.ReactNode }) {
  const branding = defaultBranding;
  const loading = false;

  useEffect(() => {
    const root = document.documentElement;
    const primaryHex = getHexColor(branding.primaryColor, '#9333ea');
    const accentHex = getHexColor(branding.accentColor, '#22d3ee');

    root.style.setProperty('--primary-color', primaryHex);
    root.style.setProperty('--accent-color', accentHex);
    root.style.setProperty('--primary-color-rgb', hexToRgb(primaryHex));
    root.style.setProperty('--accent-color-rgb', hexToRgb(accentHex));
  }, []);

  return (
    <BrandingContext.Provider value={{ branding, loading }}>
      {children}
    </BrandingContext.Provider>
  );
}

export function useBranding() {
  const context = useContext(BrandingContext);
  if (context === undefined) {
    throw new Error('useBranding must be used within a BrandingProvider');
  }
  return context;
}
