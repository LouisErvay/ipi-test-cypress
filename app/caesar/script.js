function caesar(text, shift) {
    let result = '';
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        if (/[a-z]/i.test(char)) {
            const base = char === char.toUpperCase() ? 65 : 97;
            const code = char.charCodeAt(0) - base;
            char = String.fromCharCode((((code + shift) % 26) + 26) % 26 + base);
        }
        result += char;
    }
    return result;
}

function encrypt() {
    const shift = Number(document.getElementById('shift').value) || 0;
    const text = document.getElementById('input').value;
    document.getElementById('output').textContent = caesar(text, shift);
}

function decrypt() {
    const shift = Number(document.getElementById('shift').value) || 0;
    const text = document.getElementById('input').value;
    document.getElementById('output').textContent = caesar(text, -shift);
}
