
import Header from '@editorjs/header';
import List from '@editorjs/list';
import Embed from '@editorjs/embed';

export const EDITOR_JS_TOOLS = {
  header: {
    class: Header,
    config: {
      placeholder: 'Enter a header',
      levels: [2, 3, 4], 
      defaultLevel: 2
    }
  },
  list: List,
  embed: Embed,
};