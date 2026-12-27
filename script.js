// Ritesh Pawar DevOps Portfolio Logic

// --- System Variables ---
let currentLogTimeout = null;
let currentPipelineInterval = null;
let commandHistory = [];
let historyIndex = -1;

// --- DOM elements ---
const navLinks = document.getElementById('nav-links');
const menuToggle = document.getElementById('menu-toggle');
const consoleBody = document.getElementById('console-body');
const consoleInput = document.getElementById('console-input');
const consoleOutput = document.getElementById('console-output');
const pipelineLogsBox = document.getElementById('pipeline-logs-box');
const pipelineTriggerBtn = document.getElementById('pipeline-trigger-btn');
const pipelineStatusText = document.getElementById('pipeline-status-text');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // 1. Start Clock
    updateClock();
    setInterval(updateClock, 1000);

    // 2. Mobile Menu Toggle
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('mobile-active');
        });
        
        // Close menu on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('mobile-active');
            });
        });
    }

    // 3. Initialize Skill Bars Animation using IntersectionObserver
    initSkillBars();

    // 4. Generate Random Incident ID for the form
    resetTicketFormId();
});

// --- 1. Clock Implementation ---
function updateClock() {
    const clockElement = document.getElementById('terminal-clock');
    if (clockElement) {
        const now = new Date();
        const timeString = now.toISOString().replace('T', ' ').substring(11, 19) + ' UTC';
        clockElement.textContent = timeString;
    }
}

// --- 2. Scroll to Terminal CLI ---
function scrollToTerminal() {
    const terminalSection = document.getElementById('terminal');
    if (terminalSection) {
        terminalSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(focusConsoleInput, 800);
    }
}

function focusConsoleInput() {
    if (consoleInput) {
        consoleInput.focus();
    }
}

// --- 3. Skills Bar Animation ---
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const percentage = target.getAttribute('data-percentage');
                target.style.width = percentage;
                observer.unobserve(target); // Stop observing after anim runs
            }
        });
    }, { threshold: 0.1 });

    skillBars.forEach(bar => observer.observe(bar));
}

// --- 4. Pipeline Simulation Logic ---
const pipelineSteps = [
    {
        nodeId: 'node-commit',
        startLogs: [
            "Initializing pipeline runner on agent: aws-eks-node-runner-prod-01",
            "Checking authorization secrets...",
            "SUCCESS: Access granted. Deploy target: eks-prod-namespace-west",
            "Fetching commit changes from remote: riteshP777/production-service...",
            "Pulling commit hash: b1e7fc3a921d (Merge PR #42 from staging)"
        ],
        successLog: "SUCCESS: Repository cloned successfully. Checksum validated."
    },
    {
        nodeId: 'node-build',
        startLogs: [
            "Starting Docker Build daemon...",
            "Command: docker build -t ritesh/app:v2.4.1 . --pull --no-cache",
            "Step 1/8 : FROM node:20-alpine",
            " ---> running in daemon container 3c18b760a92d",
            "Step 2/8 : WORKDIR /usr/src/app",
            "Step 3/8 : COPY package*.json ./",
            "Step 4/8 : RUN npm ci --only=production",
            "Audited 284 packages in 2.31s. Found 0 vulnerabilities.",
            "Step 5/8 : COPY . .",
            "Step 6/8 : EXPOSE 3000",
            "Step 7/8 : CMD [\"npm\", \"start\"]",
            "Step 8/8 : Pushing image to container registry (AWS ECR)...",
            "v2.4.1: digest: sha256:5e12f679bc42... size: 1420"
        ],
        successLog: "SUCCESS: Image pushed to AWS ECR. Manifest tag: v2.4.1"
    },
    {
        nodeId: 'node-test',
        startLogs: [
            "Launching validation test suites...",
            "INFO: Executing static code analysis (SonarQube)...",
            "INFO: Code Quality gate: PASSED (Bugs: 0, Vulnerabilities: 0)",
            "INFO: Executing unit and integration tests...",
            "PASS  tests/auth.test.js (3.8s)",
            "PASS  tests/database.test.js (4.1s)",
            "PASS  tests/routes.test.js (1.9s)",
            "Test Suites: 3 passed, 3 total",
            "Tests:       32 passed, 32 total",
            "Time:        9.8s"
        ],
        successLog: "SUCCESS: Security quality gate passed. Unit tests: 100% OK."
    },
    {
        nodeId: 'node-deploy',
        startLogs: [
            "Preparing deploy script configuration...",
            "Command: helm upgrade --install microservice-app ./charts --namespace prod --set image.tag=v2.4.1",
            "Release \"microservice-app\" upgraded. Current version: 12",
            "NAMESPACE: prod",
            "STATUS: deployed",
            "Deployment rolling upgrade initiated. Monitoring probes...",
            "Waiting for replica set rollout (1/3 healthy)...",
            "Waiting for replica set rollout (2/3 healthy)...",
            "Deployment rollout finished successfully."
        ],
        successLog: "SUCCESS: Kubernetes pods updated. Traffic redirected. Revision 12 deployed."
    },
    {
        nodeId: 'node-monitor',
        startLogs: [
            "Executing post-deploy health check suite...",
            "HTTP probe: GET http://microservice.prod.svc.cluster.local/healthz",
            "HTTP 200 OK | latency = 12ms (Target threshold < 50ms)",
            "Prometheus active scrapers refreshed.",
            "Grafana dashboard 'EKS Cluster Monitoring': UPDATED"
        ],
        successLog: "SUCCESS: Telemetry active. All microservices operational. Pipeline completed!"
    }
];

function addPipelineLog(text, type = 'info') {
    if (!pipelineLogsBox) return;
    
    const now = new Date();
    const timestamp = now.toTimeString().split(' ')[0];
    
    const line = document.createElement('div');
    line.className = 'log-line';
    
    const timeSpan = document.createElement('span');
    timeSpan.className = 'log-time';
    timeSpan.textContent = `[${timestamp}]`;
    
    const textSpan = document.createElement('span');
    textSpan.className = `log-text ${type}`;
    textSpan.textContent = text;
    
    line.appendChild(timeSpan);
    line.appendChild(textSpan);
    pipelineLogsBox.appendChild(line);
    
    // Auto scroll to bottom
    pipelineLogsBox.scrollTop = pipelineLogsBox.scrollHeight;
}

function startPipelineSimulation() {
    if (pipelineTriggerBtn.disabled) return;
    
    // Set status
    pipelineTriggerBtn.disabled = true;
    pipelineStatusText.textContent = "Deploying Cluster Nodes...";
    pipelineStatusText.style.color = "var(--accent-cyan)";
    
    // Clear logs
    pipelineLogsBox.innerHTML = '';
    addPipelineLog("INCOMING PIPELINE TRIGGER RECEIVED.", 'process');
    
    // Reset nodes visual style
    const nodes = document.querySelectorAll('.pipeline-node');
    nodes.forEach(n => {
        n.classList.remove('active', 'completed', 'failed');
    });

    let currentStepIndex = 0;
    let logLineIndex = 0;
    
    function processPipeline() {
        if (currentStepIndex >= pipelineSteps.length) {
            // Pipeline finished
            pipelineStatusText.textContent = "Completed (Stable)";
            pipelineStatusText.style.color = "var(--accent-green)";
            pipelineTriggerBtn.disabled = false;
            addPipelineLog("=========================================", 'success');
            addPipelineLog("DEPLOYMENT COMPLETED STABLE: 100% OK", 'success');
            return;
        }
        
        const step = pipelineSteps[currentStepIndex];
        const node = document.getElementById(step.nodeId);
        
        if (logLineIndex === 0) {
            // Activate node visual state
            if (node) node.classList.add('active');
            addPipelineLog(`PHASE STARTING: ${step.nodeId.replace('node-', '').toUpperCase()}`, 'process');
        }
        
        if (logLineIndex < step.startLogs.length) {
            // Output normal log line
            addPipelineLog(step.startLogs[logLineIndex], 'info');
            logLineIndex++;
            currentLogTimeout = setTimeout(processPipeline, 200 + Math.random() * 300);
        } else {
            // Step complete
            addPipelineLog(step.successLog, 'success');
            if (node) {
                node.classList.remove('active');
                node.classList.add('completed');
            }
            
            // Go to next node
            currentStepIndex++;
            logLineIndex = 0;
            currentLogTimeout = setTimeout(processPipeline, 800);
        }
    }
    
    processPipeline();
}

// --- 5. Interactive CLI Terminal Console ---
function handleConsoleInput(event) {
    if (event.key !== 'Enter') {
        // Handle history keys
        if (event.key === 'ArrowUp') {
            event.preventDefault();
            if (commandHistory.length > 0 && historyIndex < commandHistory.length - 1) {
                historyIndex++;
                consoleInput.value = commandHistory[commandHistory.length - 1 - historyIndex];
            }
        } else if (event.key === 'ArrowDown') {
            event.preventDefault();
            if (historyIndex > 0) {
                historyIndex--;
                consoleInput.value = commandHistory[commandHistory.length - 1 - historyIndex];
            } else if (historyIndex === 0) {
                historyIndex = -1;
                consoleInput.value = "";
            }
        }
        return;
    }

    const command = consoleInput.value.trim();
    consoleInput.value = "";
    
    if (command === "") return;
    
    // Add to history
    commandHistory.push(command);
    historyIndex = -1;
    
    // Print user command to terminal
    printTerminalLine(`guest@ritesh-devops-cli:~$ ${command}`, 'user-command');
    
    // Parse command
    const args = command.toLowerCase().split(' ');
    const cmd = args[0];
    
    switch (cmd) {
        case 'help':
            printTerminalHelp();
            break;
        case 'about':
            printTerminalAbout();
            break;
        case 'skills':
            printTerminalSkills();
            break;
        case 'projects':
            printTerminalProjects();
            break;
        case 'contact':
            printTerminalContact();
            break;
        case 'neofetch':
            printTerminalNeofetch();
            break;
        case 'clear':
            clearTerminal();
            break;
        case 'deploy':
            triggerPipelineFromTerminal();
            break;
        case 'matrix':
            triggerMatrixRain();
            break;
        default:
            printTerminalLine(`command not found: '${cmd}'. Type 'help' to see system options.`, 'error');
            break;
    }
    
    // Scroll terminal to bottom
    setTimeout(() => {
        consoleBody.scrollTop = consoleBody.scrollHeight;
    }, 10);
}

function printTerminalLine(text, type = 'normal') {
    const line = document.createElement('div');
    if (type === 'user-command') {
        line.innerHTML = `<span style="color: var(--accent-cyan);">${text.substring(0, 26)}</span>${text.substring(26)}`;
    } else if (type === 'error') {
        line.innerHTML = `<span style="color: var(--accent-red);">${text}</span>`;
    } else if (type === 'success') {
        line.innerHTML = `<span style="color: var(--accent-green);">${text}</span>`;
    } else if (type === 'accent') {
        line.innerHTML = `<span style="color: var(--accent-purple);">${text}</span>`;
    } else {
        line.textContent = text;
    }
    consoleOutput.appendChild(line);
}

function clearTerminal() {
    consoleOutput.innerHTML = '';
}

function printTerminalHelp() {
    printTerminalLine('Ritesh DevOps Console - Available Commands:', 'accent');
    printTerminalLine('  about       - Detailed summary of roles & profile');
    printTerminalLine('  skills      - Graphical visual list of DevOps stack');
    printTerminalLine('  projects    - Production projects summary');
    printTerminalLine('  deploy      - Execute pipeline simulation dynamically');
    printTerminalLine('  neofetch    - Display core operating system credentials');
    printTerminalLine('  contact     - List endpoints for professional communication');
    printTerminalLine('  matrix      - Initialize matrix digital rain telemetry');
    printTerminalLine('  clear       - Wipe output log cache');
}

function printTerminalAbout() {
    printTerminalLine('Profile Summary:', 'accent');
    printTerminalLine('  DevOps engineer specializing in system automation, secure cloud architectures, and GitOps deployments.');
    printTerminalLine('  Passionate about converting brittle, manual infrastructure processes into robust, self-healing code pipelines.');
    printTerminalLine('  Key tenets: High SLA guarantees, zero-downtime deployments, rapid microservice provisioning, and automated monitoring.');
}

function printTerminalSkills() {
    printTerminalLine('Active Skill Matrices:', 'accent');
    printTerminalLine('  Terraform        [====================] 90%');
    printTerminalLine('  Kubernetes       [==================  ] 85%');
    printTerminalLine('  Docker           [====================] 92%');
    printTerminalLine('  GitHub Actions   [====================] 90%');
    printTerminalLine('  AWS / GCP        [==================  ] 88%');
    printTerminalLine('  Prometheus Stack [=================   ] 85%');
    printTerminalLine('  Python / Bash    [==================  ] 88%');
}

function printTerminalProjects() {
    printTerminalLine('Deployed Production Case Studies:', 'accent');
    printTerminalLine('1. Multi-Region Kubernetes GitOps: EKS / Terraform / ArgoCD');
    printTerminalLine('   - Automated state reconciliation and provisioning of cloud clusters.');
    printTerminalLine('2. Zero-Downtime Blue-Green Release: GitHub Actions / Docker / Nginx');
    printTerminalLine('   - Automated production switch with Nginx load balancer nodes.');
    printTerminalLine('3. Observability Cluster Architecture: Prometheus / Grafana / AlertManager');
    printTerminalLine('   - Logging & telemetry dashboard covering >50 instances.');
}

function printTerminalContact() {
    printTerminalLine('Communication Gateway Endpoints:', 'accent');
    printTerminalLine('  Email:    riteshpawar777@gmail.com');
    printTerminalLine('  GitHub:   https://github.com/riteshP777');
    printTerminalLine('  LinkedIn: https://www.linkedin.com/in/ritesh-pawar-a9579b336/');
}

function printTerminalNeofetch() {
    printTerminalLine('           .---.          OS: Antigravity DevOps Node v3.5', 'success');
    printTerminalLine('          /     \\         Host: aws-eks-prod-cluster-01', 'success');
    printTerminalLine('          \\     /         Kernel: 5.15.0-kubernetes-generic', 'success');
    printTerminalLine('           \'---\'          Uptime: 99.99% (SLA Guaranteed)', 'success');
    printTerminalLine('          /     \\         Shell: bash (Interactive)', 'success');
    printTerminalLine('         |       |        CPU: 16-Core Cloud Virtual Engine', 'success');
    printTerminalLine('         |       |        Memory: 32GB RAM / 1000GB NVMe', 'success');
    printTerminalLine('          \\     /         Status: ONLINE (12 Microservices nominal)', 'success');
    printTerminalLine('           \'---\'          Location: India (Asia-South1)', 'success');
}

function triggerPipelineFromTerminal() {
    printTerminalLine('Triggering pipeline simulation from terminal...', 'success');
    const pipelineSection = document.getElementById('pipeline');
    if (pipelineSection) {
        pipelineSection.scrollIntoView({ behavior: 'smooth' });
    }
    setTimeout(startPipelineSimulation, 1000);
}

function triggerMatrixRain() {
    clearTerminal();
    printTerminalLine('Initializing digital stream matrix...', 'success');
    
    let counter = 0;
    const chars = "01010110011001010100111100110101101010011010101101001010101010";
    
    const matrixInterval = setInterval(() => {
        let line = "";
        for (let i = 0; i < 15; i++) {
            const charIndex = Math.floor(Math.random() * chars.length);
            const spaces = " ".repeat(Math.floor(Math.random() * 4));
            line += chars[charIndex] + spaces;
        }
        printTerminalLine(line, 'success');
        
        consoleBody.scrollTop = consoleBody.scrollHeight;
        counter++;
        
        if (counter > 30) {
            clearInterval(matrixInterval);
            printTerminalLine('Digital telemetry scan complete. Buffer flushed.', 'accent');
            consoleBody.scrollTop = consoleBody.scrollHeight;
        }
    }, 80);
}

// --- 6. Contact SLA Ticket Form Logic ---
function updateTicketSeverity(value) {
    const ticketSevLbl = document.getElementById('ticket-sev-lbl');
    if (!ticketSevLbl) return;
    
    if (value === 'P1') {
        ticketSevLbl.textContent = 'P1 - Critical (Job Opportunity)';
        ticketSevLbl.style.color = 'var(--accent-red)';
    } else if (value === 'P2') {
        ticketSevLbl.textContent = 'P2 - Major (Freelance/Contract)';
        ticketSevLbl.style.color = '#f59e0b';
    } else if (value === 'P3') {
        ticketSevLbl.textContent = 'P3 - Routine (Consultation)';
        ticketSevLbl.style.color = 'var(--accent-purple)';
    } else {
        ticketSevLbl.textContent = 'P4 - Casual (Coffee Chat)';
        ticketSevLbl.style.color = 'var(--accent-green)';
    }
}

function resetTicketFormId() {
    const ticketIdVal = document.getElementById('ticket-id-val');
    const successTicketId = document.getElementById('success-ticket-id');
    const newId = 'INC-' + Math.floor(10000 + Math.random() * 90000);
    
    if (ticketIdVal) ticketIdVal.textContent = '#' + newId;
    if (successTicketId) successTicketId.textContent = '#' + newId;
}

function submitIncidentTicket(event) {
    event.preventDefault();
    
    const submitBtn = document.getElementById('ticket-submit-btn');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Initializing Gateway...';
    }

    setTimeout(() => {
        if (submitBtn) {
            submitBtn.innerHTML = '<i class="fa-solid fa-network-wired"></i> Writing Incident Logs...';
        }

        setTimeout(() => {
            const formWrapper = document.getElementById('ticket-form-wrapper');
            const successBox = document.getElementById('ticket-success');
            
            if (formWrapper) formWrapper.style.display = 'none';
            if (successBox) successBox.style.display = 'flex';
        }, 1000);

    }, 800);
}

function resetTicketForm() {
    // Clear form inputs
    const form = document.querySelector('.ticket-form');
    if (form) form.reset();
    
    // Show form wrapper, hide success box
    const formWrapper = document.getElementById('ticket-form-wrapper');
    const successBox = document.getElementById('ticket-success');
    const submitBtn = document.getElementById('ticket-submit-btn');
    
    if (formWrapper) formWrapper.style.display = 'block';
    if (successBox) successBox.style.display = 'none';
    if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fa-solid fa-circle-nodes"></i> Dispatch Ticket';
    }
    
    // Update severity labels and regenerate random ticket ID
    updateTicketSeverity('P3');
    resetTicketFormId();
}
