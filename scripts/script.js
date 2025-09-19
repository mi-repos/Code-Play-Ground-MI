document.addEventListener('DOMContentLoaded', function() {
    // Initialize Ace editors
    const htmlEditor = ace.edit("html-editor");
    htmlEditor.setTheme("ace/theme/monokai");
    htmlEditor.session.setMode("ace/mode/html");
    htmlEditor.setOptions({
        fontSize: "14px",
        enableBasicAutocompletion: true,
        enableLiveAutocompletion: true
    });
    htmlEditor.setValue(`<!DOCTYPE html>
<html>
<head>
    <title>My Playground</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            padding: 20px;
            text-align: center;
        }
        h1 {
            color: #4ec9b0;
        }
    </style>
</head>
<body>
    <h1>Welcome to AI Code Playground</h1>
    <p>Start editing to see some magic happen!</p>
    
    <script>
        console.log('Hello from the playground!');
    <\/script>
</body>
</html>`, 1);

    const cssEditor = ace.edit("css-editor");
    cssEditor.setTheme("ace/theme/monokai");
    cssEditor.session.setMode("ace/mode/css");
    cssEditor.setOptions({
        fontSize: "14px",
        enableBasicAutocompletion: true,
        enableLiveAutocompletion: true
    });
    cssEditor.setValue(`body {
    background: linear-gradient(135deg, #1a2a6c, #b21f1f, #fdbb2d);
    color: white;
    min-height: 100vh;
    margin: 0;
    padding: 20px;
}

h1 {
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}

.container {
    max-width: 800px;
    margin: 0 auto;
    background: rgba(255, 255, 255, 0.1);
    padding: 30px;
    border-radius: 10px;
    backdrop-filter: blur(10px);
}`, 1);

    const jsEditor = ace.edit("js-editor");
    jsEditor.setTheme("ace/theme/monokai");
    jsEditor.session.setMode("ace/mode/javascript");
    jsEditor.setOptions({
        fontSize: "14px",
        enableBasicAutocompletion: true,
        enableLiveAutocompletion: true
    });
    jsEditor.setValue(`// JavaScript code
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded and parsed');
    
    // Create a dynamic clock
    function updateClock() {
        const now = new Date();
        const timeStr = now.toLocaleTimeString();
        document.getElementById('clock').textContent = timeStr;
    }
    
    // Create clock element if it doesn't exist
    if (!document.getElementById('clock')) {
        const clock = document.createElement('div');
        clock.id = 'clock';
        clock.style.fontSize = '2em';
        clock.style.margin = '20px 0';
        document.body.appendChild(clock);
    }
    
    // Update clock every second
    setInterval(updateClock, 1000);
    updateClock();
});`, 1);

    // Set editors to use tabs instead of spaces
    [htmlEditor, cssEditor, jsEditor].forEach(editor => {
        editor.session.setUseWorker(false);
        editor.session.setTabSize(2);
        editor.session.setUseSoftTabs(true);
    });

    // Run code function
    function runCode() {
        const htmlCode = htmlEditor.getValue();
        const cssCode = cssEditor.getValue();
        const jsCode = jsEditor.getValue();
        
        const previewFrame = document.getElementById('preview-frame');
        const preview = previewFrame.contentDocument || previewFrame.contentWindow.document;
        
        preview.open();
        preview.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <style>${cssCode}</style>
            </head>
            <body>
                ${htmlCode}
                <script>${jsCode}<\/script>
            </body>
            </html>
        `);
        preview.close();
    }

    // Format code function
    function formatCode(editor) {
        const session = editor.getSession();
        const value = session.getValue();
        
        // Simple formatting for demonstration
        // In a real application, you would use a proper formatter like js-beautify
        let formatted = value;
        
        if (editor === htmlEditor) {
            formatted = formatHtml(value);
        } else if (editor === cssEditor) {
            formatted = formatCss(value);
        } else if (editor === jsEditor) {
            formatted = formatJs(value);
        }
        
        session.setValue(formatted);
    }

    // Simple formatters for demonstration
    function formatHtml(code) {
        return code.replace(/(>)(<)(\/*)/g, '$1\r\n$2$3');
    }

    function formatCss(code) {
        return code.replace(/\s*\{\s*/g, ' {\n  ')
                  .replace(/\s*\}\s*/g, '\n}\n')
                  .replace(/\s*;\s*/g, ';\n  ')
                  .replace(/;\s*}/g, ';\n}');
    }

    function formatJs(code) {
        return code.replace(/\s*\{\s*/g, ' {\n  ')
                  .replace(/\s*\}\s*/g, '\n}\n')
                  .replace(/\s*;\s*/g, ';\n  ')
                  .replace(/;\s*}/g, ';\n}');
    }

    // AI suggestions simulation
    let suggestionTimeout;
    const aiSuggestions = document.getElementById('ai-suggestions');
    const suggestionList = document.getElementById('suggestion-list');
    
    function showAiSuggestions(editor, cursorPosition) {
        // Clear previous timeout
        clearTimeout(suggestionTimeout);
        
        // Set new timeout to show suggestions
        suggestionTimeout = setTimeout(() => {
            const line = editor.session.getLine(cursorPosition.row);
            const suggestions = generateAiSuggestions(line, cursorPosition.column);
            
            if (suggestions.length > 0) {
                suggestionList.innerHTML = '';
                suggestions.forEach(suggestion => {
                    const item = document.createElement('div');
                    item.className = 'suggestion-item';
                    item.textContent = suggestion;
                    item.addEventListener('click', () => {
                        applySuggestion(editor, suggestion);
                        hideAiSuggestions();
                    });
                    suggestionList.appendChild(item);
                });
                
                aiSuggestions.style.display = 'block';
            }
        }, 1000);
    }
    
    function generateAiSuggestions(line, column) {
        // Simple AI suggestion simulation
        // In a real application, this would connect to an AI API
        const suggestions = [];
        
        if (line.includes('color')) {
            suggestions.push('color: #4ec9b0;', 'color: white;', 'color: #1e1e1e;');
        }
        
        if (line.includes('font')) {
            suggestions.push('font-family: Arial, sans-serif;', 'font-size: 16px;', 'font-weight: bold;');
        }
        
        if (line.includes('display')) {
            suggestions.push('display: flex;', 'display: grid;', 'display: block;');
        }
        
        if (line.includes('function')) {
            suggestions.push('function newFunction() {\n  // TODO: Implement function\n}');
        }
        
        if (line.includes('addEventListener')) {
            suggestions.push('addEventListener(\'click\', function() {\n  // TODO: Handle click\n});');
        }
        
        // Add some generic suggestions if none matched
        if (suggestions.length === 0) {
            suggestions.push('// AI: This looks good!', '// AI: Consider adding comments', '// AI: You might need error handling here');
        }
        
        return suggestions.slice(0, 3); // Return max 3 suggestions
    }
    
    function applySuggestion(editor, suggestion) {
        editor.insert(suggestion);
    }
    
    function hideAiSuggestions() {
        aiSuggestions.style.display = 'none';
    }
    
    // Set up event listeners for AI suggestions
    [htmlEditor, cssEditor, jsEditor].forEach(editor => {
        editor.on('changeSelection', () => {
            const cursorPosition = editor.getCursorPosition();
            showAiSuggestions(editor, cursorPosition);
        });
    });

    // Event listeners for buttons
    document.getElementById('run-btn').addEventListener('click', runCode);
    document.getElementById('refresh-btn').addEventListener('click', runCode);
    document.getElementById('format-btn').addEventListener('click', function() {
        formatCode(htmlEditor);
        formatCode(cssEditor);
        formatCode(jsEditor);
    });
    
    document.getElementById('close-suggestions').addEventListener('click', hideAiSuggestions);
    
    // Layout controls
    document.getElementById('layout-vertical').addEventListener('click', function() {
        document.querySelector('.playground').classList.remove('horizontal-layout');
        document.querySelector('.playground').classList.add('vertical-layout');
    });
    
    document.getElementById('layout-horizontal').addEventListener('click', function() {
        document.querySelector('.playground').classList.remove('vertical-layout');
        document.querySelector('.playground').classList.add('horizontal-layout');
    });
    
    // Responsive mode
    document.getElementById('responsive-btn').addEventListener('click', function() {
        document.body.classList.toggle('responsive-mode');
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl+Enter to run code
        if (e.ctrlKey && e.key === 'Enter') {
            runCode();
            e.preventDefault();
        }
        
        // Ctrl+Shift+F to format code
        if (e.ctrlKey && e.shiftKey && e.key === 'F') {
            formatCode(htmlEditor);
            formatCode(cssEditor);
            formatCode(jsEditor);
            e.preventDefault();
        }
        
        // Escape to close suggestions
        if (e.key === 'Escape') {
            hideAiSuggestions();
        }
    });
    
    // Initial code run
    runCode();
});