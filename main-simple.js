class JARVISSimple {
    constructor() {
        this.isActive = true;
        this.initialize();
    }

    initialize() {
        this.addMessage('jarvis', 'JARVIS Windows Assistant Ready');
        document.getElementById('sendBtn').addEventListener('click', () => this.processCommand());
        document.getElementById('commandInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.processCommand();
        });
    }

    processCommand() {
        const input = document.getElementById('commandInput');
        const command = input.value.trim().toLowerCase();
        input.value = '';
        
        if (!command) return;
        
        this.addMessage('user', command);
        
        if (command.includes('notepad')) {
            this.createBatchFile('notepad.bat', 'start notepad.exe');
            this.addMessage('jarvis', 'Notepad batch file created. Run it to open Notepad.');
        }
        else if (command.includes('calculator')) {
            this.createBatchFile('calculator.bat', 'start calc.exe');
            this.addMessage('jarvis', 'Calculator batch file created. Run it.');
        }
        else if (command.includes('paint')) {
            this.createBatchFile('paint.bat', 'start mspaint.exe');
            this.addMessage('jarvis', 'Paint batch file created. Run it.');
        }
        else if (command.includes('cmd')) {
            this.createBatchFile('cmd.bat', 'start cmd.exe');
            this.addMessage('jarvis', 'CMD batch file created. Run it.');
        }
        else if (command.includes('shutdown')) {
            this.createBatchFile('shutdown.bat', 'shutdown /s /t 0');
            this.addMessage('jarvis', 'Shutdown batch file created. Run as Admin.');
        }
        else {
            this.addMessage('jarvis', 'Command: ' + command);
        }
    }

    createBatchFile(filename, content) {
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    addMessage(sender, text) {
        const div = document.createElement('div');
        div.className = `message ${sender}-message`;
        div.innerHTML = `<div class="message-content">${text}</div>`;
        document.getElementById('conversation').appendChild(div);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new JARVISSimple();
});