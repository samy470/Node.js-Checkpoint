const fs = require('fs');

fs.writeFile('welcome.txt', 'Hello Node', (err) => {
    if (err) {
        console.error('Error creating file:', err);
        return;
    }
    console.log('welcome.txt created successfully');

    fs.readFile('hello.txt', 'utf8', (err, data) => {
        if (err) {
            console.error('Error reading hello.txt:', err);
            return;
        }
        console.log('Content of hello.txt:', data);
    });
});