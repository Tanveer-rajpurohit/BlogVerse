
import React, { useEffect, memo } from 'react';
import EditorJS, { type OutputData } from '@editorjs/editorjs';
import { EDITOR_JS_TOOLS } from './editor-tools'; // We will create this file next

interface EditorProps {
  initialData?: OutputData;
  editorRef: React.MutableRefObject<EditorJS | null>;
  holder: string;
}

const Editor: React.FC<EditorProps> = ({ initialData, editorRef, holder }) => {
  useEffect(() => {
    if (!editorRef.current) {
      const editor = new EditorJS({
        holder: holder,
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        //@ts-ignore
        tools: EDITOR_JS_TOOLS,
        data: initialData,
        autofocus: true,
        placeholder: "Let's write an awesome story!",
      });
      editorRef.current = editor;
    }

    return () => {
      if (editorRef.current && editorRef.current.destroy) {
        editorRef.current.destroy();
        editorRef.current = null;
      }
    };
  }, []);

  return <div id={holder} className="prose max-w-full" />;
};

export default memo(Editor);