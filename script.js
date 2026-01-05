document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const startScreen = document.getElementById('startScreen');
    const questionScreen = document.getElementById('questionScreen');
    const resultModal = document.getElementById('resultModal');

    const startBtn = document.getElementById('startBtn');
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const prevBtn = document.getElementById('prevBtn');
    const restartBtn = document.getElementById('restartBtn');

    const questionText = document.getElementById('questionText');
    const questionCounter = document.getElementById('questionCounter');
    const progressBar = document.getElementById('progressBar');

    // State
    let currentQuestionIndex = 0;
    let userAnswers = {}; // { symptomId: boolean }
    const totalQuestions = symptoms.length;

    // Event Listeners
    startBtn.addEventListener('click', startDiagnosis);
    yesBtn.addEventListener('click', () => handleAnswer(true));
    noBtn.addEventListener('click', () => handleAnswer(false));
    prevBtn.addEventListener('click', goToPreviousQuestion);
    restartBtn.addEventListener('click', resetDiagnosis);

    // Functions
    function startDiagnosis() {
        startScreen.classList.add('hidden');
        questionScreen.classList.remove('hidden');
        currentQuestionIndex = 0;
        userAnswers = {};
        showQuestion();
    }

    function showQuestion() {
        const symptom = symptoms[currentQuestionIndex];

        // Update UI
        questionText.style.opacity = 0;
        setTimeout(() => {
            questionText.textContent = `Apakah Anda mengalami ${symptom.name.toLowerCase()}?`;
            questionText.style.opacity = 1;
        }, 200);

        questionCounter.textContent = `Pertanyaan ${currentQuestionIndex + 1} dari ${totalQuestions}`;

        const progress = ((currentQuestionIndex) / totalQuestions) * 100;
        progressBar.style.width = `${progress}%`;

        // Show/Hide Prev Button
        prevBtn.style.visibility = currentQuestionIndex > 0 ? 'visible' : 'hidden';
    }

    function handleAnswer(answer) {
        const symptomId = symptoms[currentQuestionIndex].id;
        userAnswers[symptomId] = answer;

        if (currentQuestionIndex < totalQuestions - 1) {
            currentQuestionIndex++;
            showQuestion();
        } else {
            finishDiagnosis();
        }
    }

    function goToPreviousQuestion() {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            showQuestion();
        }
    }

    function finishDiagnosis() {
        const results = calculateDiagnosis();
        showResult(results);
    }

    function calculateDiagnosis() {
        let results = [];

        // Get IDs of symptoms that were answered YES
        const selectedSymptomIds = Object.keys(userAnswers).filter(id => userAnswers[id]);

        diseases.forEach(disease => {
            // Count matches
            const matchCount = disease.symptoms.filter(s => selectedSymptomIds.includes(s)).length;

            // Calculate confidence
            const confidence = (matchCount / disease.symptoms.length) * 100;

            results.push({
                disease: disease,
                confidence: Math.round(confidence)
            });
        });

        // Sort by confidence descending
        results.sort((a, b) => b.confidence - a.confidence);

        return results;
    }

    function showResult(results) {
        const title = document.getElementById('resultTitle');
        const desc = document.getElementById('resultDescription');
        const solution = document.getElementById('resultSolution');
        const confidenceVal = document.getElementById('confidenceValue');
        const confidenceRing = document.getElementById('confidenceRing');
        const breakdownContainer = document.getElementById('breakdownContainer');

        const topResult = results[0];

        if (topResult.confidence > 0) {
            title.textContent = topResult.disease.name;
            desc.textContent = topResult.disease.description;
            solution.textContent = topResult.disease.solution;
            confidenceVal.textContent = `${topResult.confidence}%`;

            // Color coding
            let color = '#10b981'; // Green
            if (topResult.confidence < 50) color = '#ef4444'; // Red
            else if (topResult.confidence < 80) color = '#f59e0b'; // Orange

            confidenceRing.style.borderTopColor = color;
            confidenceRing.style.color = color;
        } else {
            title.textContent = 'Tidak Teridentifikasi';
            desc.textContent = 'Gejala yang Anda masukkan tidak cocok dengan pola penyakit dalam database kami.';
            solution.innerHTML = `
                <ul style="text-align: left; margin-left: 1rem; color: #d1fae5;">
                    <li>Pantau perkembangan gejala Anda dalam 24 jam ke depan.</li>
                    <li>Istirahat yang cukup dan perbanyak minum air putih.</li>
                    <li>Jika demam berlanjut lebih dari 3 hari, segera periksa ke dokter.</li>
                    <li>Waspadai tanda bahaya seperti sesak napas, kejang, atau penurunan kesadaran.</li>
                </ul>
            `;
            confidenceVal.textContent = '0%';
            confidenceRing.style.borderTopColor = '#94a3b8';
            confidenceRing.style.color = '#94a3b8';
        }

        // Render Breakdown
        if (breakdownContainer) {
            breakdownContainer.innerHTML = '';
            results.slice(0, 5).forEach(item => { // Show top 5
                if (item.confidence > 0) {
                    const itemDiv = document.createElement('div');
                    itemDiv.className = 'result-item';
                    itemDiv.innerHTML = `
                        <div class="result-info">
                            <span class="result-name">${item.disease.name}</span>
                            <span class="result-percentage">${item.confidence}%</span>
                        </div>
                        <div class="result-bar-bg">
                            <div class="result-bar-fill" style="width: ${item.confidence}%"></div>
                        </div>
                    `;
                    breakdownContainer.appendChild(itemDiv);
                }
            });
        }

        resultModal.classList.remove('hidden');
    }

    function resetDiagnosis() {
        resultModal.classList.add('hidden');
        startScreen.classList.remove('hidden');
        questionScreen.classList.add('hidden');
        currentQuestionIndex = 0;
        userAnswers = {};
    }
});
