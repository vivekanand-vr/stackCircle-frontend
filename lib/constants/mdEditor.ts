import * as commands from '@uiw/react-md-editor/commands';

// Filter out unwanted commands from the toolbar
export const customCommands = [
  commands.bold,
  commands.italic,
  commands.hr,
  commands.divider,
  commands.link,
  commands.quote,
  commands.code,
  commands.image,
  commands.divider,
  commands.unorderedListCommand,
  commands.orderedListCommand,
  commands.checkedListCommand,
];
