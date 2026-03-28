document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const form = document.getElementById('emergency-form');
    const btnGps = document.getElementById('btn-gps');
    const locationInput = document.getElementById('location');
    const photoInput = document.getElementById('photo');
    const uploadUi = document.getElementById('upload-ui');
    const btnRecord = document.getElementById('btn-record');
    const recordText = document.getElementById('record-text');
    
    const resultsPlaceholder = document.getElementById('results-placeholder');
    const loadingState = document.getElementById('loading-state');
    const resultsContent = document.getElementById('results-content');
    
    const sheltersList = document.getElementById('shelters-list');
    const contactsList = document.getElementById('contacts-list');
    const campsList = document.getElementById('camps-list');

    // UI Interactions
    
    // 1. Mock GPS Detection
    btnGps.addEventListener('click', () => {
        locationInput.value = 'Locating...';
        btnGps.style.opacity = '0.5';
        
        setTimeout(() => {
            locationInput.value = '14.5995° N, 120.9842° E (Simulated)';
            btnGps.style.opacity = '1';
        }, 1000);
    });

    // 2. File Upload UI update
    photoInput.addEventListener('change', (e) => {
        if(e.target.files.length > 0) {
            const fileName = e.target.files[0].name;
            uploadUi.innerHTML = `<i class="ph-fill ph-check-circle" style="color: var(--safe-color)"></i> <span>${fileName} uploaded</span>`;
        } else {
            uploadUi.innerHTML = `<i class="ph ph-upload-simple"></i> <span>Click to upload or drag photo</span>`;
        }
    });

    // 3. Voice Record Mock
    let isRecording = false;
    let recordTimer;
    
    btnRecord.addEventListener('mousedown', startRecording);
    btnRecord.addEventListener('mouseup', stopRecording);
    btnRecord.addEventListener('mouseleave', stopRecording);
    
    // For mobile
    btnRecord.addEventListener('touchstart', startRecording);
    btnRecord.addEventListener('touchend', stopRecording);

    function startRecording(e) {
        e.preventDefault();
        if(isRecording) return;
        
        isRecording = true;
        btnRecord.classList.remove('recorded');
        btnRecord.classList.add('recording');
        btnRecord.querySelector('i').className = 'ph-fill ph-microphone';
        recordText.innerText = "Recording... Release to save";
    }

    function stopRecording(e) {
        e.preventDefault();
        if(!isRecording) return;
        
        isRecording = false;
        btnRecord.classList.remove('recording');
        btnRecord.classList.add('recorded');
        btnRecord.querySelector('i').className = 'ph-bold ph-check';
        recordText.innerText = "Audio Attached (Hold to replace)";
    }

    // 4. Form Submission and AI Simulation
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const loc = locationInput.value;
        if(!loc) return;

        // Transition UI to loading state
        resultsPlaceholder.classList.add('hidden');
        resultsContent.classList.add('hidden');
        loadingState.classList.remove('hidden');

        // Scroll to results panel on mobile
        if(window.innerWidth <= 860) {
            loadingState.scrollIntoView({ behavior: 'smooth' });
        }

        // Simulate Network Request / AI Processing Delay
        setTimeout(() => {
            populateMockData();
            loadingState.classList.add('hidden');
            resultsContent.classList.remove('hidden');
        }, 3000); // 3 seconds analysis time
    });

    function populateMockData() {
        // Shelters
        sheltersList.innerHTML = `
            <li><i class="ph ph-map-pin"></i> <span><strong>Central High School Gym</strong><br>0.8 miles away • Very Secure</span></li>
            <li><i class="ph ph-map-pin"></i> <span><strong>Community Rec Center</strong><br>1.5 miles away • Has Power</span></li>
        `;

        // Emergency Numbers
        contactsList.innerHTML = `
            <li><i class="ph ph-phone"></i> <span><strong>National Emergency Response:</strong> 911</span></li>
            <li><i class="ph ph-phone"></i> <span><strong>Regional Disaster Cmd:</strong> (555) 019-8231</span></li>
            <li><i class="ph ph-ambulance"></i> <span><strong>Medical Dispatch:</strong> (555) 102-3944</span></li>
        `;

        // Relief Camps
        campsList.innerHTML = `
            <li><i class="ph ph-first-aid-kit"></i> <span><strong>Camp Alpha (South District)</strong><br>Capacity: 150/500 • Supplies: Food, Water, Basic Meds</span></li>
            <li><i class="ph ph-package"></i> <span><strong>Red Cross Station B</strong><br>Capacity: 300/400 • Supplies: Blankets, Water</span></li>
        `;
    }
});
