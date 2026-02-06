// PowerShell-based Windows Control
class JARVISPowerShell {
    constructor() {
        this.initialize();
    }

    initialize() {
        this.addMessage('jarvis', '✅ PowerShell Control Ready');
        this.addMessage('jarvis', 'Click buttons below to run Windows commands.');
    }

    // Run PowerShell command
    runPowerShell(command) {
        // This creates a PowerShell script that runs immediately
        const psContent = `powershell -Command "${command}"`;
        
        // Create a batch file that runs PS command
        const batchContent = `@echo off\n${psContent}\npause`;
        
        // Create and execute the batch file
        this.createAndExecuteBatch(batchContent);
        
        return 'Executing PowerShell command...';
    }

    // Create and execute batch file
    createAndExecuteBatch(content) {
        const blob = new Blob([content], { type: 'application/bat' });
        const url = URL.createObjectURL(blob);
        
        // Create hidden iframe to execute
        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        iframe.src = url;
        document.body.appendChild(iframe);
        
        // Clean up
        setTimeout(() => {
            document.body.removeChild(iframe);
            URL.revokeObjectURL(url);
        }, 1000);
    }

    // Open applications using PowerShell
    openAppPS(appName) {
        const appCommands = {
            'notepad': 'Start-Process notepad.exe',
            'calculator': 'Start-Process calc.exe',
            'paint': 'Start-Process mspaint.exe',
            'cmd': 'Start-Process cmd.exe',
            'explorer': 'Start-Process explorer.exe'
        };
        
        const command = appCommands[appName.toLowerCase()];
        if (command) {
            return this.runPowerShell(command);
        }
        return `App "${appName}" not found.`;
    }

    addMessage(sender, text) {
        const conversation = document.getElementById('conversation');
        const div = document.createElement('div');
        div.className = `message ${sender}-message`;
        div.innerHTML = `<div class="message-sender">${sender}</div><div>${text}</div>`;
        conversation.appendChild(div);
        conversation.scrollTop = conversation.scrollHeight;
    }
}