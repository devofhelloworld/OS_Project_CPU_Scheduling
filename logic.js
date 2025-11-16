let currentAlgorithm = 'rr';
let lastSimulationResult = null;
let lastSimulationProcesses = null;
const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];


// Toast Notification System
function showToast(message, type = 'success', duration = 3000) {
    const toastContainer = document.getElementById('toastContainer');
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let iconSVG = '';
    
    if (type === 'success') {
        iconSVG = '<svg class="toast-icon" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>';
    } else if (type === 'info') {
        iconSVG = '<svg class="toast-icon" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/></svg>';
    } else if (type === 'error') {
        iconSVG = '<svg class="toast-icon" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/></svg>';
    } else if (type === 'warning') {
        iconSVG = '<svg class="toast-icon" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>';
    }
    
    toast.innerHTML = `
        ${iconSVG}
        <div class="toast-message">${message}</div>
        <div class="toast-close" onclick="this.parentElement.classList.add('hide'); setTimeout(() => this.parentElement.remove(), 400);">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        </div>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        if (toast.parentElement) {
            toast.classList.add('hide');
            setTimeout(() => toast.remove(), 400);
        }
    }, duration);
}


// Theme Toggle Function
function toggleTheme() {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    updateThemeIcon(newTheme);
    switchSyntaxHighlight(newTheme);
}


function updateThemeIcon(theme) {
    const themeIcon = document.getElementById('themeIcon');
    const themeLabel = document.getElementById('themeLabel');
    
    if (theme === 'light') {
        themeIcon.innerHTML = '<path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"/>';
        themeLabel.textContent = 'Light';
    } else {
        themeIcon.innerHTML = '<path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/>';
        themeLabel.textContent = 'Dark';
    }
}


function switchSyntaxHighlight(theme) {
    const darkTheme = document.getElementById('hljs-theme-dark');
    const lightTheme = document.getElementById('hljs-theme-light');
    
    if (theme === 'light') {
        darkTheme.disabled = true;
        lightTheme.disabled = false;
    } else {
        darkTheme.disabled = false;
        lightTheme.disabled = true;
    }
    
    document.querySelectorAll('pre code').forEach(block => {
        hljs.highlightElement(block);
    });
}


// Load saved theme on page load
window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    switchSyntaxHighlight(savedTheme);
});


// Generate C code from simulation data
function generateCCode(algo, processes, result) {
  const processDeclarations = processes.map((p) => {
      // FIXED: Correct initialization order for priority scheduling
      if (algo === 'priority') {
          return `    {${p.id}, ${p.arrival}, ${p.burst}, ${p.burst}, ${p.priority}, 0, 0, 0}`;
      } else if (algo === 'multilevel') {
          return `    {${p.id}, ${p.arrival}, ${p.burst}, ${p.burst}, ${p.queue === 'foreground' ? 0 : 1}, 0, 0, 0}`;
      } else {
          return `    {${p.id}, ${p.arrival}, ${p.burst}, ${p.burst}, 0, 0, 0}`;
      }
  }).join(',\n');

  let algoFunction = '';
  if (algo === 'rr') {
      const quantum = parseInt(document.getElementById('timeQuantum').value);
      algoFunction = `roundRobin(processes, n, ${quantum});`;
  } else if (algo === 'sjf') {
      algoFunction = `sjf(processes, n);`;
  } else if (algo === 'priority') {
      algoFunction = `priorityScheduling(processes, n);`;
  } else if (algo === 'multilevel') {
      const quantum = parseInt(document.getElementById('timeQuantum').value);
      const aging = parseInt(document.getElementById('agingThreshold').value);
      algoFunction = `multilevelQueue(processes, n, ${quantum}, ${aging});`;
  }

  const algoName = algo === 'rr' ? 'Round Robin' : 
                 algo === 'sjf' ? 'Shortest Job First' : 
                 algo === 'priority' ? 'Priority Scheduling' : 
                 'Multilevel Queue';

  const structDef = algo === 'priority' ? 
      `\n    int priority;       // Priority (lower = higher priority)` : 
      algo === 'multilevel' ? 
      `\n    int queueType;      // 0 = Foreground (RR), 1 = Background (FCFS)` : '';

  const inputPrintFormat = algo === 'priority' ? 
      'printf("PID\\tArrival\\tBurst\\tPriority\\n");' :
      'printf("PID\\tArrival\\tBurst\\n");';
  
  const inputPrintValues = algo === 'priority' ?
      `printf("%d\\t%d\\t%d\\t%d\\n",
             processes[i].pid,
             processes[i].arrival,
             processes[i].burst,
             processes[i].priority);` :
      `printf("%d\\t%d\\t%d\\n",
             processes[i].pid,
             processes[i].arrival,
             processes[i].burst);`;

  const outputPrintFormat = algo === 'priority' ?
      'printf("PID\\tArrival\\tBurst\\tPriority\\tCompletion\\tTurnaround\\tWaiting\\n");' :
      'printf("PID\\tArrival\\tBurst\\tCompletion\\tTurnaround\\tWaiting\\n");';
  
  const outputPrintValues = algo === 'priority' ?
      `printf("%d\\t%d\\t%d\\t%d\\t\\t%d\\t\\t%d\\t\\t%d\\n",
             processes[i].pid,
             processes[i].arrival,
             processes[i].burst,
             processes[i].priority,
             processes[i].completion,
             processes[i].turnaround,
             processes[i].waiting);` :
      `printf("%d\\t%d\\t%d\\t%d\\t\\t%d\\t\\t%d\\n",
             processes[i].pid,
             processes[i].arrival,
             processes[i].burst,
             processes[i].completion,
             processes[i].turnaround,
             processes[i].waiting);`;

  const code = `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <limits.h>

// Process structure for ${algoName} Scheduling
typedef struct {
  int pid;            // Process ID
  int arrival;        // Arrival time
  int burst;          // Burst time
  int remaining;      // Remaining time${structDef}
  int completion;     // Completion time
  int waiting;        // Waiting time
  int turnaround;     // Turnaround time
} Process;

${generateAlgorithmFunction(algo)}

// Main execution
int main() {
  int n = ${processes.length};
  
  Process processes[${processes.length}] = {
${processDeclarations}
  };
  
  printf("\\n=== Input Processes ===\\n");
  ${inputPrintFormat}
  printf("${'-'.repeat(60)}\\n");
  for (int i = 0; i < n; i++) {
      ${inputPrintValues}
  }
  
  // Execute scheduling
  ${algoFunction}
  
  // Print results
  printf("\\n=== ${algoName} Scheduling Results ===\\n");
  ${outputPrintFormat}
  printf("${'-'.repeat(85)}\\n");
  
  float totalWaiting = 0, totalTurnaround = 0;
  for (int i = 0; i < n; i++) {
      ${outputPrintValues}
      totalWaiting += processes[i].waiting;
      totalTurnaround += processes[i].turnaround;
  }
  
  printf("\\n=== Performance Metrics ===\\n");
  printf("Average Waiting Time: %.2f units\\n", totalWaiting / n);
  printf("Average Turnaround Time: %.2f units\\n", totalTurnaround / n);
  printf("CPU Utilization: %.2f%%\\n", (float)${result.processes.reduce((sum, p) => sum + p.burst, 0)} / ${result.totalTime} * 100);
  printf("Total Execution Time: %d units\\n", ${result.totalTime});
  
  printf("\\n=== Expected Results (from simulation) ===\\n");
  printf("Expected Average Waiting Time: %.2f units\\n", ${(result.processes.reduce((sum, p) => sum + p.waiting, 0) / result.processes.length).toFixed(2)});
  printf("Expected Average Turnaround Time: %.2f units\\n", ${(result.processes.reduce((sum, p) => sum + p.turnaround, 0) / result.processes.length).toFixed(2)});
  
  return 0;
}
`;

  return code;
}


function generateAlgorithmFunction(algo) {
    const algoImpl = {
        rr: `// Round Robin Scheduling Implementation
void roundRobin(Process p[], int n, int quantum) {
    int time = 0, completed = 0;
    int queue[100], front = 0, rear = 0;
    int inQueue[100] = {0};
    
    // Sort by arrival time (bubble sort)
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (p[j].arrival > p[j + 1].arrival) {
                Process temp = p[j];
                p[j] = p[j + 1];
                p[j + 1] = temp;
            }
        }
    }
    
    int processIndex = 0;
    
    // Add processes arriving at time 0
    while (processIndex < n && p[processIndex].arrival == 0) {
        queue[rear++] = processIndex;
        inQueue[processIndex] = 1;
        processIndex++;
    }
    
    while (completed < n) {
        if (front == rear) {
            // No process in queue, jump to next arrival
            if (processIndex < n) {
                time = p[processIndex].arrival;
                while (processIndex < n && p[processIndex].arrival <= time) {
                    queue[rear++] = processIndex;
                    inQueue[processIndex] = 1;
                    processIndex++;
                }
            }
            continue;
        }
        
        int idx = queue[front++];
        inQueue[idx] = 0;
        
        int exec = (p[idx].remaining < quantum) ? p[idx].remaining : quantum;
        time += exec;
        p[idx].remaining -= exec;
        
        // Add newly arrived processes
        while (processIndex < n && p[processIndex].arrival <= time) {
            queue[rear++] = processIndex;
            inQueue[processIndex] = 1;
            processIndex++;
        }
        
        // If current process still has remaining time, add back to queue
        if (p[idx].remaining > 0) {
            queue[rear++] = idx;
            inQueue[idx] = 1;
        } else {
            p[idx].completion = time;
            p[idx].turnaround = p[idx].completion - p[idx].arrival;
            p[idx].waiting = p[idx].turnaround - p[idx].burst;
            completed++;
        }
    }
}`,
        sjf: `// Shortest Job First Scheduling Implementation
void sjf(Process p[], int n) {
    int time = 0, completed = 0;
    
    while (completed < n) {
        int shortest = -1;
        int minBurst = INT_MAX;
        
        for (int i = 0; i < n; i++) {
            if (p[i].arrival <= time && p[i].remaining > 0 && p[i].remaining < minBurst) {
                shortest = i;
                minBurst = p[i].remaining;
            }
        }
        
        if (shortest == -1) {
            time++;
            continue;
        }
        
        time += p[shortest].remaining;
        p[shortest].remaining = 0;
        p[shortest].completion = time;
        p[shortest].turnaround = p[shortest].completion - p[shortest].arrival;
        p[shortest].waiting = p[shortest].turnaround - p[shortest].burst;
        completed++;
    }
}`,
        priority: `// Priority Scheduling Implementation
void priorityScheduling(Process p[], int n) {
    int time = 0, completed = 0;
    
    while (completed < n) {
        int highest = -1;
        int highestPriority = INT_MAX;
        
        for (int i = 0; i < n; i++) {
            if (p[i].arrival <= time && p[i].remaining > 0 && p[i].priority < highestPriority) {
                highest = i;
                highestPriority = p[i].priority;
            }
        }
        
        if (highest == -1) {
            time++;
            continue;
        }
        
        time += p[highest].remaining;
        p[highest].remaining = 0;
        p[highest].completion = time;
        p[highest].turnaround = p[highest].completion - p[highest].arrival;
        p[highest].waiting = p[highest].turnaround - p[highest].burst;
        completed++;
    }
}`,
        multilevel: `// Multilevel Queue Scheduling Implementation
void multilevelQueue(Process p[], int n, int quantum, int aging) {
    int time = 0, completed = 0;
    int fgQueue[100], bgQueue[100];
    int fgFront = 0, fgRear = 0, bgFront = 0, bgRear = 0;
    int inQueue[100] = {0};
    int lastExecuted[100] = {0};
    
    // Sort by arrival
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (p[j].arrival > p[j + 1].arrival) {
                Process temp = p[j];
                p[j] = p[j + 1];
                p[j + 1] = temp;
            }
        }
    }
    
    int processIndex = 0;
    
    while (processIndex < n && p[processIndex].arrival == 0) {
        if (p[processIndex].queueType == 0) {
            fgQueue[fgRear++] = processIndex;
        } else {
            bgQueue[bgRear++] = processIndex;
        }
        inQueue[processIndex] = 1;
        lastExecuted[processIndex] = 0;
        processIndex++;
    }
    
    while (completed < n) {
        // Add newly arrived processes
        while (processIndex < n && p[processIndex].arrival <= time) {
            if (p[processIndex].queueType == 0) {
                fgQueue[fgRear++] = processIndex;
            } else {
                bgQueue[bgRear++] = processIndex;
            }
            inQueue[processIndex] = 1;
            lastExecuted[processIndex] = time;
            processIndex++;
        }
        
        // Check aging in background queue
        int tempBg[100], tempBgSize = 0;
        for (int i = bgFront; i < bgRear; i++) {
            int idx = bgQueue[i];
            if (p[idx].remaining > 0) {
                if (time - lastExecuted[idx] >= aging) {
                    fgQueue[fgRear++] = idx;
                } else {
                    tempBg[tempBgSize++] = idx;
                }
            }
        }
        bgFront = 0;
        bgRear = tempBgSize;
        for (int i = 0; i < tempBgSize; i++) {
            bgQueue[i] = tempBg[i];
        }
        
        if (fgFront < fgRear) {
            int idx = fgQueue[fgFront++];
            if (p[idx].remaining == 0) continue;
            
            int exec = (p[idx].remaining < quantum) ? p[idx].remaining : quantum;
            time += exec;
            p[idx].remaining -= exec;
            lastExecuted[idx] = time;
            
            if (p[idx].remaining > 0) {
                fgQueue[fgRear++] = idx;
            } else {
                p[idx].completion = time;
                p[idx].turnaround = p[idx].completion - p[idx].arrival;
                p[idx].waiting = p[idx].turnaround - p[idx].burst;
                completed++;
            }
        } else if (bgFront < bgRear) {
            int idx = bgQueue[bgFront++];
            if (p[idx].remaining == 0) continue;
            
            time += p[idx].remaining;
            p[idx].remaining = 0;
            p[idx].completion = time;
            p[idx].turnaround = p[idx].completion - p[idx].arrival;
            p[idx].waiting = p[idx].turnaround - p[idx].burst;
            lastExecuted[idx] = time;
            completed++;
        } else {
            time++;
        }
    }
}`
    };
    return algoImpl[algo] || '';
}


// Copy code to clipboard
function copyCode() {
    const codeElement = document.getElementById('generatedCode');
    const text = codeElement.textContent;
    const btn = document.getElementById('copyCodeBtn');
    const btnText = document.getElementById('copyBtnText');
    
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            btn.classList.add('copied');
            btnText.textContent = '✓ Copied!';
            showToast('✓ Code copied to clipboard!', 'success', 3000);
            
            setTimeout(() => {
                btn.classList.remove('copied');
                btnText.textContent = 'Copy Code';
            }, 2000);
        }).catch(() => {
            fallbackCopyCode(text);
        });
    } else {
        fallbackCopyCode(text);
    }
}


// Fallback copy method for older browsers
function fallbackCopyCode(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
        document.execCommand('copy');
        const btn = document.getElementById('copyCodeBtn');
        const btnText = document.getElementById('copyBtnText');
        
        btn.classList.add('copied');
        btnText.textContent = '✓ Copied!';
        showToast('✓ Code copied to clipboard!', 'success', 3000);
        
        setTimeout(() => {
            btn.classList.remove('copied');
            btnText.textContent = 'Copy Code';
        }, 2000);
    } catch (err) {
        showToast('✗ Failed to copy code', 'error', 3000);
    } finally {
        document.body.removeChild(textarea);
    }
}


// Download code as file
function downloadCode() {
    const codeElement = document.getElementById('generatedCode');
    const text = codeElement.textContent;
    const algoName = currentAlgorithm === 'rr' ? 'RoundRobin' : 
                   currentAlgorithm === 'sjf' ? 'SJF' : 
                   currentAlgorithm === 'priority' ? 'Priority' : 
                   'MultilevelQueue';
    
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
    element.setAttribute('download', `cpu_scheduler_${algoName}.c`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    
    showToast(`📥 Downloaded cpu_scheduler_${algoName}.c`, 'success', 3000);
}


function selectAlgorithm(algo) {
    currentAlgorithm = algo;
    ['rr', 'sjf', 'priority', 'multilevel'].forEach(a => {
        const btn = document.getElementById(`btn-${a}`);
        if (a === algo) {
            btn.className = 'btn-modern bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-2xl transition transform hover:scale-105';
        } else {
            btn.className = 'btn-modern bg-gray-700 text-white px-6 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-2xl transition border-2 border-gray-600 hover:border-blue-400 transform hover:scale-105';
        }
    });

    document.getElementById('timeQuantumInput').style.display = algo === 'rr' || algo === 'multilevel' ? 'block' : 'none';
    document.getElementById('agingThresholdInput').style.display = algo === 'multilevel' ? 'block' : 'none';
    
    generateInputFields();
}


function generateInputFields() {
    const num = parseInt(document.getElementById('numProcesses').value);
    const container = document.getElementById('processInputs');
    container.innerHTML = '';

    for (let i = 0; i < num; i++) {
        const card = document.createElement('div');
        card.className = 'process-input-card bg-gradient-to-br from-gray-800 to-gray-900 p-5 rounded-2xl border-2 shadow-lg';
        card.innerHTML = `
            <div class="flex items-center justify-between mb-3">
                <h3 class="font-bold text-lg" style="color: ${colors[i % colors.length]}">Process P${i + 1}</h3>
                <div class="w-4 h-4 rounded-full" style="background: ${colors[i % colors.length]}"></div>
            </div>
            <div class="space-y-3">
                <div>
                    <label class="text-xs text-gray-300 font-semibold uppercase tracking-wide">Arrival Time</label>
                    <input type="number" id="arrival-${i}" value="${i}" min="0" class="w-full px-3 py-2 border-2 rounded-lg focus:outline-none transition mt-1">
                </div>
                <div>
                    <label class="text-xs text-gray-300 font-semibold uppercase tracking-wide">Burst Time</label>
                    <input type="number" id="burst-${i}" value="${Math.floor(Math.random() * 8) + 2}" min="1" class="w-full px-3 py-2 border-2 rounded-lg focus:outline-none transition mt-1">
                </div>
                ${currentAlgorithm === 'priority' ? `
                <div>
                    <label class="text-xs text-gray-300 font-semibold uppercase tracking-wide">Priority (lower = higher)</label>
                    <input type="number" id="priority-${i}" value="${i + 1}" min="1" class="w-full px-3 py-2 border-2 rounded-lg focus:outline-none transition mt-1">
                </div>` : ''}
                ${currentAlgorithm === 'multilevel' ? `
                <div>
                    <label class="text-xs text-gray-300 font-semibold uppercase tracking-wide">Queue Type</label>
                    <select id="queue-${i}" class="w-full px-3 py-2 border-2 rounded-lg focus:outline-none transition mt-1">
                        <option value="foreground">Foreground (RR)</option>
                        <option value="background">Background (FCFS)</option>
                    </select>
                </div>` : ''}
            </div>
        `;
        container.appendChild(card);
    }
}


function simulate() {
    const num = parseInt(document.getElementById('numProcesses').value);
    const processes = [];

    for (let i = 0; i < num; i++) {
        const process = {
            id: i + 1,
            name: `P${i + 1}`,
            arrival: parseInt(document.getElementById(`arrival-${i}`).value),
            burst: parseInt(document.getElementById(`burst-${i}`).value),
            remaining: parseInt(document.getElementById(`burst-${i}`).value),
            color: colors[i % colors.length]
        };

        if (currentAlgorithm === 'priority') {
            process.priority = parseInt(document.getElementById(`priority-${i}`).value);
        }
        if (currentAlgorithm === 'multilevel') {
            process.queue = document.getElementById(`queue-${i}`).value;
        }
        processes.push(process);
    }

    let result;
    if (currentAlgorithm === 'rr') {
        const quantum = parseInt(document.getElementById('timeQuantum').value);
        result = roundRobin(processes, quantum);
    } else if (currentAlgorithm === 'sjf') {
        result = sjf(processes);
    } else if (currentAlgorithm === 'priority') {
        result = priorityScheduling(processes);
    } else if (currentAlgorithm === 'multilevel') {
        const quantum = parseInt(document.getElementById('timeQuantum').value);
        const agingThreshold = parseInt(document.getElementById('agingThreshold').value);
        result = multilevelQueue(processes, quantum, agingThreshold);
    }

    lastSimulationResult = result;
    lastSimulationProcesses = processes;

    const generatedCode = generateCCode(currentAlgorithm, processes, result);
    document.getElementById('generatedCode').textContent = generatedCode;
    
    hljs.highlightElement(document.getElementById('generatedCode'));

    displayResults(result);
    
    showToast('⚡ Simulation completed successfully!', 'success', 3000);
}


// FIXED Round Robin - matches C implementation
function roundRobin(processes, quantum) {
    const gantt = [];
    const queue = [];
    let time = 0;
    const completed = [];
    const processMap = {};
    const inQueue = new Set();

    processes.forEach(p => {
        processMap[p.id] = {...p, waiting: 0, turnaround: 0, completion: 0};
    });

    processes.sort((a, b) => a.arrival - b.arrival);

    let i = 0;
    
    // Add processes arriving at time 0
    while (i < processes.length && processes[i].arrival === 0) {
        queue.push({...processes[i]});
        inQueue.add(processes[i].id);
        i++;
    }

    while (completed.length < processes.length || queue.length > 0) {
        if (queue.length === 0) {
            // Jump to next arrival
            if (i < processes.length) {
                time = processes[i].arrival;
                while (i < processes.length && processes[i].arrival <= time) {
                    queue.push({...processes[i]});
                    inQueue.add(processes[i].id);
                    i++;
                }
            }
            continue;
        }

        const current = queue.shift();
        inQueue.delete(current.id);
        
        const execTime = Math.min(quantum, current.remaining);
        
        gantt.push({
            process: current.name,
            start: time,
            end: time + execTime,
            color: current.color
        });

        time += execTime;
        current.remaining -= execTime;

        // Add newly arrived processes
        while (i < processes.length && processes[i].arrival <= time) {
            if (!inQueue.has(processes[i].id)) {
                queue.push({...processes[i]});
                inQueue.add(processes[i].id);
                i++;
            }
        }

        if (current.remaining > 0) {
            queue.push(current);
            inQueue.add(current.id);
        } else {
            processMap[current.id].completion = time;
            processMap[current.id].turnaround = time - current.arrival;
            processMap[current.id].waiting = processMap[current.id].turnaround - current.burst;
            completed.push(processMap[current.id]);
        }
    }

    return {gantt, processes: completed, totalTime: time};
}


// FIXED SJF
function sjf(processes) {
    const gantt = [];
    let time = 0;
    const completed = [];
    const remaining = processes.map(p => ({...p}));

    while (completed.length < processes.length) {
        const available = remaining.filter(p => p.arrival <= time && p.remaining > 0);
        
        if (available.length === 0) {
            time++;
            continue;
        }

        available.sort((a, b) => a.remaining - b.remaining);
        const current = available[0];

        gantt.push({
            process: current.name,
            start: time,
            end: time + current.remaining,
            color: current.color
        });

        time += current.remaining;
        current.remaining = 0;
        current.completion = time;
        current.turnaround = time - current.arrival;
        current.waiting = current.turnaround - current.burst;
        completed.push(current);
    }

    return {gantt, processes: completed, totalTime: time};
}


// FIXED Priority Scheduling
function priorityScheduling(processes) {
    const gantt = [];
    let time = 0;
    const completed = [];
    const remaining = processes.map(p => ({...p}));

    while (completed.length < processes.length) {
        const available = remaining.filter(p => p.arrival <= time && p.remaining > 0);
        
        if (available.length === 0) {
            time++;
            continue;
        }

        available.sort((a, b) => a.priority - b.priority);
        const current = available[0];

        gantt.push({
            process: current.name,
            start: time,
            end: time + current.remaining,
            color: current.color
        });

        time += current.remaining;
        current.remaining = 0;
        current.completion = time;
        current.turnaround = time - current.arrival;
        current.waiting = current.turnaround - current.burst;
        completed.push(current);
    }

    return {gantt, processes: completed, totalTime: time};
}


// FIXED Multilevel Queue
function multilevelQueue(processes, quantum, agingThreshold) {
    const gantt = [];
    const foregroundQueue = [];
    const backgroundQueue = [];
    let time = 0;
    const completed = [];
    const processMap = {};
    const starvationEvents = [];

    processes.forEach(p => {
        processMap[p.id] = {...p, waiting: 0, turnaround: 0, completion: 0, lastExecuted: 0};
    });

    processes.sort((a, b) => a.arrival - b.arrival);
    let i = 0;

    while (completed.length < processes.length || foregroundQueue.length > 0 || backgroundQueue.length > 0) {
        while (i < processes.length && processes[i].arrival <= time) {
            const p = {...processes[i], lastExecuted: time};
            if (p.queue === 'foreground') {
                foregroundQueue.push(p);
            } else {
                backgroundQueue.push(p);
            }
            i++;
        }

        const toPromote = [];
        backgroundQueue.forEach((p, idx) => {
            const waitingTime = time - p.lastExecuted;
            if (waitingTime >= agingThreshold && p.queue === 'background') {
                starvationEvents.push(`${p.name} promoted from background to foreground at time ${time} (waited ${waitingTime} units)`);
                p.queue = 'foreground';
                toPromote.push({process: p, index: idx});
            }
        });

        toPromote.reverse().forEach(item => {
            backgroundQueue.splice(item.index, 1);
            foregroundQueue.push(item.process);
        });

        if (foregroundQueue.length === 0 && backgroundQueue.length === 0) {
            time = processes[i]?.arrival || time + 1;
            continue;
        }

        let current;

        if (foregroundQueue.length > 0) {
            current = foregroundQueue.shift();
            const execTime = Math.min(quantum, current.remaining);
            
            gantt.push({
                process: current.name,
                start: time,
                end: time + execTime,
                color: current.color
            });

            time += execTime;
            current.remaining -= execTime;
            current.lastExecuted = time;

            while (i < processes.length && processes[i].arrival <= time) {
                const p = {...processes[i], lastExecuted: time};
                if (p.queue === 'foreground') {
                    foregroundQueue.push(p);
                } else {
                    backgroundQueue.push(p);
                }
                i++;
            }

            if (current.remaining > 0) {
                foregroundQueue.push(current);
            } else {
                processMap[current.id].completion = time;
                processMap[current.id].turnaround = time - current.arrival;
                processMap[current.id].waiting = processMap[current.id].turnaround - current.burst;
                completed.push(processMap[current.id]);
            }
        } else {
            current = backgroundQueue.shift();
            
            gantt.push({
                process: current.name,
                start: time,
                end: time + current.remaining,
                color: current.color
            });

            time += current.remaining;
            current.remaining = 0;
            current.lastExecuted = time;
            processMap[current.id].completion = time;
            processMap[current.id].turnaround = time - current.arrival;
            processMap[current.id].waiting = processMap[current.id].turnaround - current.burst;
            completed.push(processMap[current.id]);
        }
    }

    return {gantt, processes: completed, totalTime: time, starvationEvents};
}


function displayResults(result) {
    document.getElementById('results').classList.remove('hidden');

    const ganttDiv = document.getElementById('ganttChart');
    const maxTime = result.totalTime;
    const pixelsPerUnit = Math.min(50, 800 / maxTime);
    
    let ganttHTML = '<div class="gantt-container">';
    
    const processesList = [...new Set(result.gantt.map(s => s.process))];
    
    processesList.forEach(processName => {
        const segments = result.gantt.filter(s => s.process === processName);
        const processColor = segments[0].color;
        
        ganttHTML += `
            <div class="gantt-row">
                <div class="w-16 font-bold text-sm flex items-center" style="color: ${processColor}">
                    ${processName}
                </div>
                <div class="gantt-timeline" style="width: ${maxTime * pixelsPerUnit}px;">
        `;
        
        segments.forEach(segment => {
            const left = segment.start * pixelsPerUnit;
            const width = (segment.end - segment.start) * pixelsPerUnit;
            
            ganttHTML += `
                <div class="gantt-bar absolute rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-lg" 
                     style="left: ${left}px; width: ${width}px; height: 50px; background: ${segment.color};">
                    ${segment.start}-${segment.end}
                </div>
            `;
        });
        
        ganttHTML += `
                </div>
            </div>
        `;
    });
    
    ganttHTML += `
        <div class="gantt-row mt-4">
            <div class="w-16"></div>
            <div class="time-axis" style="width: ${maxTime * pixelsPerUnit}px;">
    `;
    
    for (let t = 0; t <= maxTime; t += Math.max(1, Math.floor(maxTime / 15))) {
        ganttHTML += `
            <div class="time-marker" style="left: ${t * pixelsPerUnit}px;">
                ${t}
            </div>
        `;
    }
    
    ganttHTML += `
            </div>
        </div>
    `;
    
    ganttHTML += '</div>';
    ganttDiv.innerHTML = ganttHTML;

    const avgWaiting = result.processes.reduce((sum, p) => sum + p.waiting, 0) / result.processes.length;
    const avgTurnaround = result.processes.reduce((sum, p) => sum + p.turnaround, 0) / result.processes.length;
    const totalBurst = result.processes.reduce((sum, p) => sum + p.burst, 0);
    const cpuUtil = ((totalBurst / result.totalTime) * 100).toFixed(2);

    document.getElementById('avgWaitingTime').textContent = avgWaiting.toFixed(2);
    document.getElementById('avgTurnaroundTime').textContent = avgTurnaround.toFixed(2);
    document.getElementById('cpuUtilization').textContent = cpuUtil + '%';
    document.getElementById('totalTime').textContent = result.totalTime;

    const tbody = document.getElementById('processTable');
    tbody.innerHTML = '';
    
    document.getElementById('priorityHeader').classList.toggle('hidden', currentAlgorithm !== 'priority');
    document.getElementById('queueHeader').classList.toggle('hidden', currentAlgorithm !== 'multilevel');

    result.processes.forEach((p, idx) => {
        const row = document.createElement('tr');
        row.className = 'table-row-hover border-b transition';
        row.style.animation = `slideUp 0.3s ease-out ${idx * 0.05}s backwards`;
        row.innerHTML = `
            <td class="px-6 py-4 font-bold text-lg" style="color: ${p.color}">${p.name}</td>
            <td class="px-6 py-4">${p.arrival}</td>
            <td class="px-6 py-4">${p.burst}</td>
            ${currentAlgorithm === 'priority' ? `<td class="px-6 py-4">${p.priority}</td>` : ''}
            ${currentAlgorithm === 'multilevel' ? `<td class="px-6 py-4 capitalize">${p.queue}</td>` : ''}
            <td class="px-6 py-4 font-semibold">${p.completion}</td>
            <td class="px-6 py-4 text-blue-400 font-semibold">${p.waiting}</td>
            <td class="px-6 py-4 text-green-400 font-semibold">${p.turnaround}</td>
        `;
        tbody.appendChild(row);
    });

    if (result.starvationEvents && result.starvationEvents.length > 0) {
        document.getElementById('starvationAlert').classList.remove('hidden');
        const details = document.getElementById('starvationDetails');
        details.innerHTML = '<ul class="space-y-2">';
        result.starvationEvents.forEach(event => {
            details.innerHTML += `<li class="flex items-start"><svg class="w-5 h-5 text-yellow-400 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg><span class="text-sm">${event}</span></li>`;
        });
        details.innerHTML += '</ul>';
    } else {
        document.getElementById('starvationAlert').classList.add('hidden');
    }

    document.getElementById('results').scrollIntoView({behavior: 'smooth', block: 'start'});
}


// Initialize
generateInputFields();
