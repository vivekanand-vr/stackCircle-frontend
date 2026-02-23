/**
 * Social Links Component
 *
 * Displays user's social media and website links
 */

'use client';

import React from 'react';
import { Globe, Github, Linkedin } from 'lucide-react';
import {
  normalizeUrl,
  formatUrlForDisplay,
  normalizeGithubUrl,
  formatGithubProfile,
  normalizeLinkedinUrl,
} from '@/lib/utils/formatting';

export interface SocialLinksProps {
  website?: string;
  githubProfile?: string;
  linkedinProfile?: string;
}

export default function SocialLinks({ website, githubProfile, linkedinProfile }: SocialLinksProps) {
  // Don't render if no social links
  if (!website && !githubProfile && !linkedinProfile) {
    return null;
  }

  return (
    <div className="pt-4 border-t border-base-300">
      <div className="flex justify-start sm:justify-center">
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {website && (
            <a
              href={normalizeUrl(website)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 bg-base-100 hover:bg-primary/10 border border-base-300 hover:border-primary rounded-lg transition-all text-xs sm:text-sm text-base-content/70 hover:text-primary"
            >
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="truncate max-w-28 sm:max-w-40">{formatUrlForDisplay(website)}</span>
            </a>
          )}
          {githubProfile && (
            <a
              href={normalizeGithubUrl(githubProfile)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 bg-base-100 hover:bg-primary/10 border border-base-300 hover:border-primary rounded-lg transition-all text-xs sm:text-sm text-base-content/70 hover:text-primary"
            >
              <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="truncate max-w-28">{formatGithubProfile(githubProfile)}</span>
            </a>
          )}
          {linkedinProfile && (
            <a
              href={normalizeLinkedinUrl(linkedinProfile)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 bg-base-100 hover:bg-primary/10 border border-base-300 hover:border-primary rounded-lg transition-all text-xs sm:text-sm text-base-content/70 hover:text-primary"
            >
              <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>LinkedIn</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
