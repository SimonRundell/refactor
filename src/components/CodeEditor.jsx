import Editor from '@monaco-editor/react';

/**
 * Monaco-based Python editor. A thin wrapper so the rest of the app
 * never imports @monaco-editor/react directly.
 *
 * @param {Object} props
 * @param {string} props.value
 * @param {(value: string) => void} props.onChange
 * @param {string} [props.height='420px']
 * @returns {JSX.Element}
 */
export default function CodeEditor({ value, onChange, height = '420px' }) {
  return (
    <div className="code-editor">
      <Editor
        height={height}
        defaultLanguage="python"
        value={value}
        onChange={(next) => onChange(next ?? '')}
        theme="vs-dark"
        options={{
          fontFamily: '"Courier New", monospace',
          fontSize: 14,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          tabSize: 4,
          wordWrap: 'on',
          automaticLayout: true,
        }}
      />
    </div>
  );
}
