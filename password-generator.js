const generator = require('generate-password');

function generateRandomPassword() {
    const password = generator.generate({
        length: 12,
        numbers: true,
        symbols: true,
        uppercase: true,
        lowercase: true,
        excludeSimilarCharacters: true,
        strict: true
    });
    
    console.log('Generated Password:', password);
    return password;
}

function generateMultiplePasswords(count) {
    console.log(`Generating ${count} random passwords:`);
    for (let i = 1; i <= count; i++) {
        const password = generator.generate({
            length: 10,
            numbers: true,
            symbols: true,
            uppercase: true
        });
        console.log(`Password ${i}: ${password}`);
    }
}

generateRandomPassword();
