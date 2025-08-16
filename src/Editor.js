import React, {useState} from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { oneDark } from '@codemirror/theme-one-dark';
import { EditorView } from "@codemirror/view";

export default function Editor(props) {
  const { language, displayName, value, onChange } = props;
  const [open, setOpen] = useState(true)
  const [content, setContent] = useState('CLOSE')

  let extensions = [];
  if (language === 'javascript') extensions.push(javascript());
  else if (language === 'css') extensions.push(css());
  else if (language === 'html') extensions.push(html());

  return (
    <div className={`editor-container ${open ? '' : 'collapsed'}`}>
      <div className="editor-title">
        {displayName}
        <button onClick={() => {
            setOpen(prevOpen => !prevOpen);
            content === 'CLOSE' ? setContent('OPEN') : setContent('CLOSE')
            }
        }>{content}</button>
      </div>
      <CodeMirror
        value={value}
        height="40vh"
        theme={oneDark}
        className='code-editor'
        extensions={[
            ...extensions,           
            EditorView.lineWrapping  
        ]}
        onChange={(val) => onChange(val)}
      />
    </div>
  );
}
