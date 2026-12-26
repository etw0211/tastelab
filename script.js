
const foods = [
    { id: 1, name: "마이쮸", taste: "단맛" },
    { id: 2, name: "연유", taste: "단맛" },
    { id: 3, name: "레모네이드", taste: "신맛" },
    { id: 4, name: "무가당 요거트", taste: "신맛" },
    { id: 5, name: "와사비맛 새우깡", taste: "매운맛" },
    { id: 6, name: "떡볶이", taste: "매운맛" }
];

const answers = {};

// 테스트 페이지에서 음식 카드 생성
const foodList = document.getElementById("food-list");

if (foodList) {
    foods.forEach(food => {
        const card = document.createElement("div");
        card.className = "food-card";

        card.innerHTML = `
            <p class="food-type">${food.taste}</p>
            <h2>${food.id}. ${food.name}</h2>
            <p>${food.taste}을 얼마나 강하게 느꼈나요?</p>

            <div class="score-buttons">
                ${Array.from({ length: 11 }, (_, i) => `
                    <button class="score-btn"
                        type="button"
                        onclick="selectScore(${food.id}, ${i}, this)">
                        ${i}
                    </button>
                `).join("")}
            </div>

            <div class="score-labels">
                <span>전혀 느껴지지 않음</span>
                <span>매우 강하게 느껴짐</span>
            </div>
        `;

        foodList.appendChild(card);
    });
}

// 점수 선택
function selectScore(foodId, score, button) {
    answers[foodId] = score;

    const buttons = button.parentElement.querySelectorAll(".score-btn");

    buttons.forEach(btn => btn.classList.remove("selected"));
    button.classList.add("selected");

    const count = Object.keys(answers).length;

    document.getElementById("progress").textContent =
        `${count} / 6 응답 완료`;

    document.getElementById("warning").textContent = "";
}

// 테스트 완료
function completeTest() {
    if (Object.keys(answers).length !== 6) {
        document.getElementById("warning").textContent =
            "6가지 음식의 점수를 모두 선택해 주세요.";
        return;
    }

    localStorage.setItem("tasteAnswers", JSON.stringify(answers));

    window.location.href = "result.html";
}

// 결과 페이지 출력
const resultArea = document.getElementById("results");

if (resultArea) {
    const savedAnswers = JSON.parse(
        localStorage.getItem("tasteAnswers") || "{}"
    );

    foods.forEach(food => {
        const score = savedAnswers[food.id];

        const card = document.createElement("div");
        card.className = "result-card";

        const name = document.createElement("span");
        name.textContent = `${food.name} (${food.taste})`;

        const value = document.createElement("span");
        value.className = "result-score";
        value.textContent = score === undefined ? "응답 없음" : `${score}점`;

        card.appendChild(name);
        card.appendChild(value);
        resultArea.appendChild(card);
    });

    // 맛별 평균 계산
    const summary = document.getElementById("taste-summary");

    ["단맛", "신맛", "매운맛"].forEach(taste => {
        const selectedFoods = foods.filter(food => food.taste === taste);

        const scores = selectedFoods
            .map(food => savedAnswers[food.id])
            .filter(score => score !== undefined);

        const average = scores.length
            ? (scores.reduce((sum, score) => sum + score, 0) / scores.length).toFixed(1)
            : "-";

        const p = document.createElement("p");
        p.textContent = `${taste}: ${average}점`;
        summary.appendChild(p);
    });
}
