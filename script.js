function showMeaning() {

    const meaning = document.getElementById("meaning");

    meaning.innerHTML = `
        <p>
        Формула означает:
        </p>

        <p>
        "Множество всех значений f(x),
        где x принадлежит множеству A."
        </p>
    `;
}

function calculateSet() {

    const result = document.getElementById("calcResult");

    const A = [1, 2, 3];

    const newSet = A.map(x => x * 2);

    result.innerHTML = `
        <p>
        f(A) = {${newSet.join(", ")}}
        </p>
    `;
}

function check(answer) {

    const result = document.getElementById("result");

    if(answer === "Подмножества") {
        result.innerHTML = "Правильно! ✔️";
        result.style.color = "green";
    } else {
        result.innerHTML = "Неправильно ❌";
        result.style.color = "red";
    }
}