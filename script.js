function calculate() {
    let coeffs = document.getElementById("coeffs").value
        .split(",")
        .map(Number);

    let a = Number(document.getElementById("divisor").value);

    if (coeffs.some(isNaN) || isNaN(a)) {
        document.getElementById("result").textContent = "숫자를 제대로 입력하세요!";
        return;
    }

    let result = [];
    let middle = [];

    // 첫 값
    result[0] = coeffs[0];

    // 계산
    for (let i = 1; i < coeffs.length; i++) {
        let multiply = result[i - 1] * a;
        middle.push(multiply);

        result[i] = coeffs[i] + multiply;
    }

    // 문자열 만들기 (표처럼)
    let topRow = coeffs.map(n => n.toString().padStart(4)).join("");
    let midRow = ["   "].concat(middle.map(n => n.toString().padStart(4))).join("");
    let bottomRow = result.map(n => n.toString().padStart(4)).join("");

    let line = "-".repeat(topRow.length);

    let output =
        ` ${a} |${topRow}\n` +
        `   |${midRow}\n` +
        `   ${line}\n` +
        `    ${bottomRow}`;

    document.getElementById("result").textContent = output;
}