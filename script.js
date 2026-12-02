
async function createHash(text, algorithm) {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);

    const hashBuffer = await crypto.subtle.digest(
        algorithm, data
    );

    const hashArray = Array.from(new Uint8Array(hashBuffer));

    return hashArray
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}


async function generateHash() {
    const input = document.getElementById("inputText");
    const output = document.getElementById("hashOutput");

    const text = input.value;
    const algorithm = document.getElementById("algorithm").value;

    if (!text.trim()) {
        alert("Please enter some text");
        return;
    }

    try {
        const hash = await createHash(text, algorithm);

        output.value = hash;

        // Clear input after successful generation
        input.value = "";

    } catch (error) {
        alert("Hash generation failed. Use localhost or HTTPS.");
    }
}


async function verifyHash() {
    const text = document.getElementById("verifyText").value;
    const expected = document.getElementById("expectedHash")
        .value.trim().toLowerCase();

    const algorithm = document.getElementById("verifyAlgorithm").value;
    const result = document.getElementById("verifyResult");

    if (!text || !expected) {
        alert("Enter both text and expected hash");
        return;
    }

    try {
        const actual = await createHash(text, algorithm);

        if (actual === expected) {
            result.textContent = "✓ Hash Verified Successfully!";
            result.style.color = "#4ade80";
        } else {
            result.textContent = "✗ Hash Verification Failed!";
            result.style.color = "#fb7185";
        }
    } catch (error) {
        result.textContent = "Verification error";
    }
}

async function copyHash() {
    const hash = document.getElementById("hashOutput").value;

    if (!hash) {
        alert("Generate a hash first");
        return;
    }

    await navigator.clipboard.writeText(hash);
    alert("Hash copied successfully!");
}
