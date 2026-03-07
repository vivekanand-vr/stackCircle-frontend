/**
 * Markdown Guide Page
 * Comprehensive guide for writing markdown content with syntax examples
 */

'use client';

import { useState } from 'react';
import PageHeader from '@/components/layout/PageHeader';
import { Copy, Check } from 'lucide-react';
import { toast } from '@/lib/utils/toast';

interface ExampleSection {
  title: string;
  description: string;
  syntax: string;
  preview: React.ReactNode;
}

export default function MarkdownGuidePage() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    toast.success('Copied!', 'Markdown syntax copied to clipboard');
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const sections: ExampleSection[] = [
    {
      title: 'Headers',
      description: 'Use # for headers. More # symbols create smaller headers.',
      syntax:
        '# H1 Header\n## H2 Header\n### H3 Header\n#### H4 Header\n##### H5 Header\n###### H6 Header',
      preview: (
        <div className="space-y-2">
          <h1 className="text-4xl font-bold">H1 Header</h1>
          <h2 className="text-3xl font-bold">H2 Header</h2>
          <h3 className="text-2xl font-bold">H3 Header</h3>
          <h4 className="text-xl font-bold">H4 Header</h4>
          <h5 className="text-lg font-bold">H5 Header</h5>
          <h6 className="text-base font-bold">H6 Header</h6>
        </div>
      ),
    },
    {
      title: 'Text Formatting',
      description: 'Style your text with bold, italic, strikethrough, and more.',
      syntax:
        '**Bold text**\n*Italic text*\n***Bold and italic***\n~~Strikethrough~~\n`Inline code`',
      preview: (
        <div className="space-y-2">
          <p>
            <strong>Bold text</strong>
          </p>
          <p>
            <em>Italic text</em>
          </p>
          <p>
            <strong>
              <em>Bold and italic</em>
            </strong>
          </p>
          <p>
            <del>Strikethrough</del>
          </p>
          <p>
            <code className="bg-base-300 px-2 py-1 rounded text-sm">Inline code</code>
          </p>
        </div>
      ),
    },
    {
      title: 'Lists',
      description: 'Create ordered and unordered lists.',
      syntax:
        '**Unordered List:**\n- Item 1\n- Item 2\n  - Nested item\n  - Another nested\n- Item 3\n\n**Ordered List:**\n1. First item\n2. Second item\n3. Third item',
      preview: (
        <div className="space-y-4">
          <div>
            <p className="font-semibold mb-2">Unordered List:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Item 1</li>
              <li>Item 2</li>
              <ul className="list-circle list-inside ml-6 space-y-1">
                <li>Nested item</li>
                <li>Another nested</li>
              </ul>
              <li>Item 3</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold mb-2">Ordered List:</p>
            <ol className="list-decimal list-inside space-y-1">
              <li>First item</li>
              <li>Second item</li>
              <li>Third item</li>
            </ol>
          </div>
        </div>
      ),
    },
    {
      title: 'Links',
      description: 'Add clickable links to your content.',
      syntax: '[Link text](https://example.com)\n[Link with title](https://example.com "Title")',
      preview: (
        <div className="space-y-2">
          <p>
            <a href="https://example.com" className="text-primary hover:underline">
              Link text
            </a>
          </p>
          <p>
            <a href="https://example.com" title="Title" className="text-primary hover:underline">
              Link with title
            </a>
          </p>
        </div>
      ),
    },
    {
      title: 'Images',
      description: 'Embed images in your posts.',
      syntax:
        '![Alt text](https://via.placeholder.com/150)\n![Image with title](https://via.placeholder.com/150 "Image Title")',
      preview: (
        <div className="space-y-2">
          <img
            src="https://via.placeholder.com/150"
            alt="Alt text"
            className="rounded border border-base-300"
          />
        </div>
      ),
    },
    {
      title: 'Code Blocks',
      description: 'Display code with syntax highlighting.',
      syntax:
        '```javascript\nfunction greet(name) {\n  console.log(`Hello, ${name}!`);\n}\ngreet("World");\n```',
      preview: (
        <pre className="bg-base-300 p-4 rounded overflow-x-auto">
          <code className="text-sm">
            {`function greet(name) {
  console.log(\`Hello, \${name}!\`);
}
greet("World");`}
          </code>
        </pre>
      ),
    },
    {
      title: 'Blockquotes',
      description: 'Quote text or highlight important information.',
      syntax: '> This is a blockquote.\n> It can span multiple lines.\n>\n> > Nested blockquote',
      preview: (
        <blockquote className="border-l-4 border-primary pl-4 italic text-base-content/80">
          <p>This is a blockquote.</p>
          <p>It can span multiple lines.</p>
          <blockquote className="border-l-4 border-secondary pl-4 mt-2">
            <p>Nested blockquote</p>
          </blockquote>
        </blockquote>
      ),
    },
    {
      title: 'Horizontal Rule',
      description: 'Add a horizontal line to separate content.',
      syntax: '---\nor\n***\nor\n___',
      preview: (
        <div className="space-y-4">
          <hr className="border-base-300" />
          <hr className="border-base-300" />
          <hr className="border-base-300" />
        </div>
      ),
    },
    {
      title: 'Tables',
      description: 'Create tables to organize data.',
      syntax:
        '| Header 1 | Header 2 | Header 3 |\n|----------|----------|----------|\n| Cell 1   | Cell 2   | Cell 3   |\n| Cell 4   | Cell 5   | Cell 6   |',
      preview: (
        <table className="w-full border-collapse border border-base-300">
          <thead>
            <tr className="bg-base-200">
              <th className="border border-base-300 px-4 py-2">Header 1</th>
              <th className="border border-base-300 px-4 py-2">Header 2</th>
              <th className="border border-base-300 px-4 py-2">Header 3</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-base-300 px-4 py-2">Cell 1</td>
              <td className="border border-base-300 px-4 py-2">Cell 2</td>
              <td className="border border-base-300 px-4 py-2">Cell 3</td>
            </tr>
            <tr>
              <td className="border border-base-300 px-4 py-2">Cell 4</td>
              <td className="border border-base-300 px-4 py-2">Cell 5</td>
              <td className="border border-base-300 px-4 py-2">Cell 6</td>
            </tr>
          </tbody>
        </table>
      ),
    },
    {
      title: 'Task Lists',
      description: 'Create checkboxes for tasks.',
      syntax: '- [x] Completed task\n- [ ] Incomplete task\n- [ ] Another task',
      preview: (
        <ul className="space-y-2">
          <li className="flex items-center gap-2">
            <input type="checkbox" checked readOnly className="cursor-default" />
            <span className="line-through text-base-content/70">Completed task</span>
          </li>
          <li className="flex items-center gap-2">
            <input type="checkbox" readOnly className="cursor-default" />
            <span>Incomplete task</span>
          </li>
          <li className="flex items-center gap-2">
            <input type="checkbox" readOnly className="cursor-default" />
            <span>Another task</span>
          </li>
        </ul>
      ),
    },
    {
      title: 'YouTube Videos',
      description: 'Embed YouTube videos by pasting the URL as a link.',
      syntax: '[YouTube Video](https://www.youtube.com/watch?v=dQw4w9WgXcQ)',
      preview: (
        <div className="bg-base-200 p-4 rounded border border-base-300">
          <p className="text-sm text-base-content/70">
            Paste a YouTube URL as a link and it will be automatically embedded in the preview.
          </p>
          <a
            href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
            className="text-primary hover:underline"
          >
            YouTube Video
          </a>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-base-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <PageHeader
          title="Markdown Guide"
          subtitle="Learn how to format your posts with Markdown syntax"
          backTitle="Back to editor"
          backRoute="/create-post"
        />

        <div className="mt-8 space-y-6">
          {/* Introduction */}
          <div className="bg-base-100 rounded-lg border border-base-300 p-6">
            <h2 className="text-xl font-bold text-base-content mb-3">What is Markdown?</h2>
            <p className="text-base-content/70 mb-4">
              Markdown is a lightweight markup language that allows you to format text using simple
              syntax. It's widely used for writing documentation, README files, and posts on
              platforms like ours.
            </p>
            <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
              <p className="text-sm text-primary">
                <strong>💡 Tip:</strong> You can paste images directly into the editor, and YouTube
                URLs will be automatically converted to embedded videos!
              </p>
            </div>
          </div>

          {/* Syntax Examples */}
          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-base-100 rounded-lg border border-base-300 overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-base-300 bg-base-200">
                <h3 className="text-lg font-bold text-base-content">{section.title}</h3>
                <p className="text-sm text-base-content/70 mt-1">{section.description}</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-base-300">
                {/* Syntax */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-sm font-semibold text-base-content/70">Syntax</h4>
                    <button
                      onClick={() => handleCopy(section.syntax, index)}
                      className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors"
                    >
                      {copiedIndex === index ? (
                        <>
                          <Check className="w-3 h-3" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="bg-base-200 p-4 rounded border border-base-300 overflow-x-auto">
                    <code className="text-sm text-base-content whitespace-pre-wrap">
                      {section.syntax}
                    </code>
                  </pre>
                </div>

                {/* Preview */}
                <div className="p-6">
                  <h4 className="text-sm font-semibold text-base-content/70 mb-3">Preview</h4>
                  <div className="prose prose-sm max-w-none">{section.preview}</div>
                </div>
              </div>
            </div>
          ))}

          {/* Additional Tips */}
          <div className="bg-base-100 rounded-lg border border-base-300 p-6">
            <h2 className="text-xl font-bold text-base-content mb-4">Additional Tips</h2>
            <ul className="space-y-3 text-base-content/70">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>
                  <strong>Line breaks:</strong> Add two spaces at the end of a line or use a blank
                  line to create a new paragraph.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>
                  <strong>Escape characters:</strong> Use a backslash (\) before special characters
                  to display them literally.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>
                  <strong>HTML support:</strong> Most HTML tags are supported if you need more
                  advanced formatting.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>
                  <strong>Preview your work:</strong> Always check the preview pane to see how your
                  markdown will look.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
