/** Opens the command menu from anywhere, without importing the menu. */
export const OPEN_COMMAND_MENU_EVENT = 'alux:open-command-menu';

export function triggerCommandMenu() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_COMMAND_MENU_EVENT));
  }
}
