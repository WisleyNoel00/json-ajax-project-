document.getElementById("submitBtn").addEventListener("click", checkAnswers);

function checkAnswers() {
    const correctAnswers = ['a', 'b', 'b']; // correct options
    let score = 0;

    for (let i = 1; i <= correctAnswers.length; i++) {
        const selected = document.querySelector(`input[name="q${i}"]:checked`);

        if (!selected) {
            continue; // skip unanswered
        }

        if (i === 2 && selected.value === "c") {
            alert("Nope! That tag doesn't exist in HTML buddy!");
            break; 
        }

        if (selected.value === correctAnswers[i - 1]) {
            score++;
        }
    }

    const message = score >= 2 ? "Pass 🎉 Great job!" : "Try Again 😅";

    const resultsDiv = document.getElementById('results');
    resultsDiv.style.display = 'block';
    resultsDiv.innerHTML = `
    <p>You scored ${score} out of ${correctAnswers.length}.</p>
    <p>${message}</p>
  `;

    resultsDiv.scrollIntoView({ behavior: 'smooth' });
}
