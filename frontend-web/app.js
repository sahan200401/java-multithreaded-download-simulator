const API_BASE = 'http://localhost:8080/api';

const downloadsContainer = document.getElementById('downloads');
const pauseBtn = document.getElementById('pauseBtn');
const resumeBtn = document.getElementById('resumeBtn');
const addBtn = document.getElementById('addBtn');
const modal = document.getElementById('modal');
const confirmAdd = document.getElementById('confirmAdd');
const cancelAdd = document.getElementById('cancelAdd');
const fileNameInput = document.getElementById('fileNameInput');
const fileSizeInput = document.getElementById('fileSizeInput');

let downloads = [];

function init() {
    pauseBtn.onclick = pauseAll;
    resumeBtn.onclick = resumeAll;
    addBtn.onclick = () => modal.classList.remove('hidden');
    cancelAdd.onclick = () => modal.classList.add('hidden');
    confirmAdd.onclick = addDownload;

    fetchDownloads();
    setInterval(fetchDownloads, 1000);

    console.log("✅ JS working");
}

async function fetchDownloads() {
    try {
        const res = await fetch(`${API_BASE}/downloads`);
        downloads = await res.json();
        render();
    } catch {
        downloadsContainer.innerHTML = "⚠️ Backend not running";
    }
}

function render() {
    downloadsContainer.innerHTML = downloads.map(d => {
        const speed = (Math.random() * 5 + 1).toFixed(2); // fake speed

        return `
        <div class="download-item">
            <p><strong>${d.fileName}</strong></p>
            <small>Speed: ${speed} MB/s</small>

            <div class="progress-bar">
                <div class="progress-fill" style="width:${d.progress}%">
                    ${d.progress}%
                </div>
            </div>
        </div>
        `;
    }).join('');
}

async function pauseAll() {
    await fetch(`${API_BASE}/pause`, { method: 'POST' });
}

async function resumeAll() {
    await fetch(`${API_BASE}/resume`, { method: 'POST' });
}

async function addDownload() {
    const name = fileNameInput.value;
    const size = fileSizeInput.value;

    await fetch(`${API_BASE}/downloads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileName: name, fileSize: size })
    });

    modal.classList.add('hidden');
}

document.addEventListener('DOMContentLoaded', init);