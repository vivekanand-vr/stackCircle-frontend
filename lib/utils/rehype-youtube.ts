/**
 * Rehype plugin to convert YouTube links into embedded iframes
 * Automatically detects YouTube URLs in markdown and replaces them with video embeds
 */

import { visit } from 'unist-util-visit';
import type { Node } from 'unist';
import { extractYouTubeId, isYouTubeUrl } from './youtube';

interface ElementNode extends Node {
  type: 'element';
  tagName: string;
  properties?: Record<string, any>;
  children?: Node[];
}

interface TextNode extends Node {
  type: 'text';
  value: string;
}

interface ParentNode extends Node {
  children: Node[];
}

/**
 * Create YouTube iframe wrapper element
 */
function createYouTubeEmbed(videoId: string): ElementNode {
  return {
    type: 'element',
    tagName: 'div',
    properties: {
      className: ['youtube-embed-wrapper'],
      style:
        'position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; max-width: 100%; margin: 1.5rem 0;',
    },
    children: [
      {
        type: 'element',
        tagName: 'iframe',
        properties: {
          src: `https://www.youtube.com/embed/${videoId}`,
          style: 'position: absolute; top: 0; left: 0; width: 100%; height: 100%;',
          frameBorder: '0',
          allow:
            'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
          allowFullScreen: true,
          title: 'YouTube video player',
        },
        children: [],
      } as ElementNode,
    ],
  };
}

/**
 * Check if a paragraph contains only a YouTube URL
 */
function getYouTubeUrlFromParagraph(node: ElementNode): string | null {
  if (!node.children || node.children.length === 0) return null;

  // Handle single child (text or link)
  if (node.children.length === 1) {
    const child = node.children[0];

    // Handle plain text URL
    if (child.type === 'text') {
      const text = (child as TextNode).value.trim();
      if (isYouTubeUrl(text)) {
        return extractYouTubeId(text);
      }
    }

    // Handle markdown link: [text](url)
    if (child.type === 'element') {
      const element = child as ElementNode;
      if (element.tagName === 'a' && element.properties?.href) {
        const href = element.properties.href as string;
        if (isYouTubeUrl(href)) {
          return extractYouTubeId(href);
        }
      }
    }
  }

  // Handle case where paragraph might have text nodes with only whitespace around a link
  // e.g., <p>\n  <a href="youtube-url">text</a>\n</p>
  let nonWhitespaceChildren = 0;
  let youtubeLink: ElementNode | null = null;

  for (const child of node.children) {
    if (child.type === 'text') {
      const text = (child as TextNode).value.trim();
      if (text.length > 0) {
        // Non-whitespace text found, not a standalone YouTube link
        if (!isYouTubeUrl(text)) {
          return null;
        }
        // It's a plain YouTube URL
        return extractYouTubeId(text);
      }
    } else if (child.type === 'element') {
      const element = child as ElementNode;
      if (element.tagName === 'a' && element.properties?.href) {
        const href = element.properties.href as string;
        if (isYouTubeUrl(href)) {
          youtubeLink = element;
          nonWhitespaceChildren++;
        } else {
          // Non-YouTube link found
          return null;
        }
      } else {
        // Other element found
        nonWhitespaceChildren++;
      }
    }
  }

  // If we found exactly one YouTube link (with optional whitespace around it)
  if (nonWhitespaceChildren === 1 && youtubeLink) {
    return extractYouTubeId(youtubeLink.properties!.href as string);
  }

  return null;
}

/**
 * Rehype plugin to transform YouTube links into embedded video players
 */
export function rehypeYouTube() {
  return (tree: Node) => {
    const nodesToReplace: Array<{ parent: ParentNode; index: number; videoId: string }> = [];

    // First pass: collect nodes to replace
    visit(tree, 'element', (node: ElementNode, index, parent) => {
      if (typeof index !== 'number' || !parent) return;

      // Check if this is a paragraph with only a YouTube URL
      if (node.tagName === 'p') {
        const videoId = getYouTubeUrlFromParagraph(node);
        if (videoId) {
          nodesToReplace.push({ parent: parent as ParentNode, index, videoId });
        }
      }
    });

    // Second pass: replace collected nodes
    // Replace in reverse order to maintain correct indices
    for (let i = nodesToReplace.length - 1; i >= 0; i--) {
      const { parent, index, videoId } = nodesToReplace[i];
      parent.children[index] = createYouTubeEmbed(videoId);
    }
  };
}
