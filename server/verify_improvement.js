const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');

async function verifyImprovements() {
    try {
        console.log("Creating dummy image...");
        const pngBuffer = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+P+/HgAFhAJ/wlseKgAAAABJRU5ErkJggg==', 'base64');
        fs.writeFileSync('test_verif.png', pngBuffer);

        const specs = {
            ram: '8',
            storage: '128',
            cameraMP: '48',
            batteryMAH: '4500',
            yearOfBuy: '2021',
            buyPrice: '80000'
        };

        // 1. Predict Samsung
        console.log("Predicting Samsung...");
        const form1 = new FormData();
        form1.append('brand', 'Samsung');
        form1.append('model', 'Galaxy Test');
        Object.keys(specs).forEach(k => form1.append(k, specs[k]));
        form1.append('image', fs.createReadStream('test_verif.png'));

        const res1 = await axios.post('http://localhost:5000/api/phone/predict', form1, { headers: form1.getHeaders() });
        const price1 = res1.data.predictedPrice;
        console.log(`Samsung Price: ${price1}`);

        // 2. Predict Xiaomi
        console.log("Predicting Xiaomi...");
        const form2 = new FormData();
        form2.append('brand', 'Xiaomi');
        form2.append('model', 'Redmi Test');
        Object.keys(specs).forEach(k => form2.append(k, specs[k]));
        form2.append('image', fs.createReadStream('test_verif.png'));

        const res2 = await axios.post('http://localhost:5000/api/phone/predict', form2, { headers: form2.getHeaders() });
        const price2 = res2.data.predictedPrice;
        console.log(`Xiaomi Price: ${price2}`);

        // 3. Verify Logic
        if (price1 > price2) {
            console.log("✅ SUCCESS: Brand Encoding working (Samsung > Xiaomi)");
        } else {
            console.error("❌ FAILURE: Brand Encoding not effective");
        }

        console.log("Waiting for logs to flush...");
        await new Promise(resolve => setTimeout(resolve, 2000));

        // 4. Verify Logging
        const csvContent = fs.readFileSync('data/phone_dataset.csv', 'utf8');
        if (csvContent.includes('Galaxy Test') && csvContent.includes('Redmi Test')) {
            console.log("✅ SUCCESS: Data Logging working (New rows found in CSV)");
        } else {
            console.error("❌ FAILURE: Data Logging failed");
        }

    } catch (error) {
        console.error("Verification Error:", error.message);
        if (error.response) console.error(error.response.data);
    } finally {
        if (fs.existsSync('test_verif.png')) fs.unlinkSync('test_verif.png');
    }
}

verifyImprovements();
