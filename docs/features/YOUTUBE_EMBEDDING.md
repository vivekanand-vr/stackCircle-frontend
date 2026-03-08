# YouTube Video Embedding

## Overview

The platform automatically converts YouTube links in markdown posts into responsive, embedded video players. Simply paste a YouTube URL in your post, and it will be rendered as an interactive video embed.

## How It Works

### Automatic Detection

The system uses a custom **rehype plugin** that scans markdown content and:

1. Identifies YouTube URLs in posts
2. Extracts the video ID
3. Replaces the link with a responsive iframe embed
4. Maintains valid HTML structure (prevents hydration errors)

### Supported URL Formats

All common YouTube URL formats are supported:

```
https://www.youtube.com/watch?v=VIDEO_ID
https://youtu.be/VIDEO_ID
https://www.youtube.com/embed/VIDEO_ID
https://youtube.com/watch?v=VIDEO_ID
```

With or without query parameters:

```
https://www.youtube.com/watch?v=VIDEO_ID&si=abc123
https://youtu.be/VIDEO_ID?t=30
```

## Usage

### Creating Posts with Videos

**Option 1: Plain URL (Recommended)**

```markdown
Check out this tutorial:

https://www.youtube.com/watch?v=dQw4w9WgXcQ

Hope you find it helpful!
```

**Option 2: Markdown Link**

```markdown
Watch [this amazing video](https://www.youtube.com/watch?v=dQw4w9WgXcQ)
```

**Option 3: Auto-Format on Paste**

Simply paste a YouTube link in the editor:

1. Copy YouTube URL from browser
2. Paste into markdown editor
3. System auto-formats as: `[YouTube Video](url)`
4. See live preview in editor preview pane

### Live Preview

The markdown editor shows real-time preview:

- **Edit pane** (left): See markdown source
- **Preview pane** (right): See embedded video
- Toggle between edit and preview modes

### Published Posts

When viewing published posts:

- Videos load with lazy loading for performance
- Responsive 16:9 aspect ratio maintained
- Full YouTube player controls available
- Auto-adjusts to screen size (mobile/desktop)

## Technical Implementation

### Custom Rehype Plugin

Located in `lib/utils/rehype-youtube.ts`

**Key Features:**

- Parses markdown Abstract Syntax Tree (AST)
- Detects YouTube URLs in paragraphs and links
- Replaces with iframe embed elements
- Maintains document structure integrity

**Detection Logic:**

1. Scans for `<p>` elements with YouTube URLs
2. Checks if paragraph contains only the URL (standalone)
3. Extracts video ID using regex patterns
4. Creates responsive embed wrapper

### Embed Structure

Generated HTML for each video:

```html
<div class="youtube-embed-wrapper" style="position: relative; padding-bottom: 56.25%; height: 0;">
  <iframe
    src="https://www.youtube.com/embed/VIDEO_ID"
    style="position: absolute; top: 0; left: 0; width: 100%; height: 100%;"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen
    title="YouTube video player"
  />
</div>
```

**Responsive Design:**

- 16:9 aspect ratio using padding-bottom trick
- Absolute positioned iframe fills container
- Works on all screen sizes

### Integration Points

**Markdown Processing Pipeline:**

```
User Input (Markdown)
    ↓
react-markdown renderer
    ↓
remark-gfm (GitHub Flavored Markdown)
    ↓
rehype-raw (HTML support)
    ↓
rehype-youtube (Custom plugin) ← Video embedding
    ↓
Rendered HTML
```

**Files Involved:**

- `lib/utils/rehype-youtube.ts` - Main plugin
- `lib/utils/youtube.ts` - URL parsing utilities
- Components using markdown:
  - `components/posts/PostDetails.tsx`
  - `components/posts/Comment.tsx`
  - Editor preview components

## Benefits

### For Users

- ✅ **Easy to Use**: Just paste YouTube URL
- ✅ **Live Preview**: See video before publishing
- ✅ **Responsive**: Works on mobile and desktop
- ✅ **Rich Content**: Embed tutorials, demos, presentations
- ✅ **Native Player**: Full YouTube controls (quality, captions, speed)

### For Platform

- ✅ **SEO Friendly**: Proper video markup
- ✅ **Performance**: Lazy loading support
- ✅ **No Manual HTML**: Automatic conversion
- ✅ **Security**: Uses official YouTube embed URLs
- ✅ **Consistent**: Same rendering across all posts

## Best Practices

### When to Use

✅ **Good Uses:**

- Tutorial videos explaining concepts
- Product demos and showcases
- Conference talks and presentations
- Bug reproductions and walkthroughs
- Code review sessions

❌ **Avoid:**

- Unrelated entertainment content
- Multiple videos in one post (use sparingly)
- Private or unlisted videos (may not load)

### Formatting Tips

1. **Standalone URLs**: Place YouTube links on their own line

   ```markdown
   Here's the video:

   https://youtube.com/watch?v=abc123

   More content below...
   ```

2. **Add Context**: Explain what the video shows

   ```markdown
   Watch this 5-minute tutorial on React Hooks:

   https://youtube.com/watch?v=abc123
   ```

3. **Timestamps**: Include timestamp parameter for specific sections
   ```markdown
   https://youtube.com/watch?v=abc123&t=120
   ```
   (Starts at 2:00)

### Accessibility

- Videos include `title` attribute for screen readers
- YouTube's native controls are accessible
- Consider adding text description for deaf users
- Provide transcript link when possible

## Limitations

### Current Constraints

1. **YouTube Only**: Currently supports YouTube, not Vimeo or other platforms
2. **Standalone Links**: Works best with URLs on their own line
3. **Public Videos**: Requires publicly accessible videos
4. **Client-Side**: Processing happens in browser (not SSR)

### Known Issues

- **Mixed Content**: Links in lists or alongside other content may not convert
- **Code Blocks**: URLs in code blocks are not converted (by design)
- **Very Long URLs**: URLs with extremely long query strings might not parse

## Troubleshooting

### Video Not Embedding?

**Check:**

1. ✓ URL is on its own line (paragraph)
2. ✓ URL format is correct
3. ✓ Video is public and not age-restricted
4. ✓ No extra text in same paragraph
5. ✓ Not inside code block or quote

**Example - Won't Work:**

```markdown
Check this out https://youtube.com/watch?v=123 it's great!
```

**Example - Will Work:**

```markdown
Check this out:

https://youtube.com/watch?v=123

It's great!
```

### Preview Not Showing?

- Refresh the editor
- Check browser console for errors
- Ensure JavaScript is enabled
- Try a different YouTube URL

### Embed Not Responsive?

- Clear browser cache
- Check if custom CSS is interfering
- Verify iframe wrapper has correct styles

## Future Enhancements

Potential improvements:

- [ ] Support for other video platforms (Vimeo, Dailymotion)
- [ ] Thumbnail-only mode with click-to-play
- [ ] Custom embed parameters (autoplay, mute, etc.)
- [ ] Video playlist support
- [ ] Timestamp preview on hover
- [ ] Analytics tracking for video views
- [ ] Fallback for blocked embeds
- [ ] Video metadata extraction (title, duration)

## Examples

### Tutorial Post

```markdown
# Getting Started with Next.js

Next.js makes React development easier. Here's a great introduction:

https://www.youtube.com/watch?v=Sklc_fQBmcs

The video covers routing, data fetching, and deployment.
```

### Problem Solution

```markdown
I was stuck on this issue for hours, then found this solution:

https://youtu.be/abc123?t=300

Watch from 5:00 mark for the fix.
```

### Showcase Post

```markdown
# My New Project Demo

Here's a live demo of the app I built:

https://www.youtube.com/watch?v=demo123

Check out the smooth animations at 2:15!
```

---

**Note**: This feature is built with `react-markdown`, `remark-gfm`, `rehype-raw`, and `unist-util-visit` for robust markdown processing.
