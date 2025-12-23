const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const MultivariateLinearRegression = require('ml-regression-multivariate-linear');

let regressionModel = null;
let isReady = false;
const DATA_FILE_PATH = path.join(__dirname, '../data/phone_dataset.csv');

// Brand Encoding Map
const getBrandScore = (brand) => {
    if (!brand) return 1.0;
    const b = brand.toLowerCase();
    if (b.includes('apple') || b.includes('iphone')) return 3.0; // High Premium
    if (b.includes('samsung') && (b.includes('s') || b.includes('note') || b.includes('fold'))) return 2.8; // Samsung Flagship
    if (b.includes('samsung')) return 2.2; // Samsung Mid-range
    if (b.includes('google') || b.includes('pixel')) return 2.5;
    if (b.includes('oneplus')) return 2.4;
    if (b.includes('xiaomi') || b.includes('redmi') || b.includes('poco')) return 1.5;
    if (b.includes('oppo') || b.includes('vivo') || b.includes('realme')) return 1.6;
    return 1.0; // Others
};

// Load and train the model
const trainModel = () => {
    return new Promise((resolve, reject) => {
        const data = [];

        fs.createReadStream(DATA_FILE_PATH)
            .pipe(csv())
            .on('data', (row) => {
                // Parse numeric values
                const ram = parseFloat(row.ram);
                const storage = parseFloat(row.storage);
                const cameraMP = parseFloat(row.cameraMP);
                const batteryMAH = parseFloat(row.batteryMAH);
                const yearOfBuy = parseFloat(row.yearOfBuy);
                const buyPrice = parseFloat(row.buyPrice);
                const conditionScore = parseFloat(row.conditionScore); // 0.0 to 1.0
                const resalePrice = parseFloat(row.resalePrice);

                const currentYear = new Date().getFullYear();
                const age = currentYear - yearOfBuy;

                if (!isNaN(resalePrice)) {
                    // REMOVED brandScore from training features to avoid noise
                    data.push({
                        input: [ram, storage, cameraMP, batteryMAH, age, buyPrice, conditionScore],
                        output: [resalePrice]
                    });
                }
            })
            .on('end', () => {
                if (data.length === 0) {
                    console.error('No training data found.');
                    resolve(false);
                    return;
                }

                const inputs = data.map(d => d.input);
                const outputs = data.map(d => d.output);

                regressionModel = new MultivariateLinearRegression(inputs, outputs);
                isReady = true;
                console.log('Model trained successfully on', data.length, 'samples');
                resolve(true);
            })
            .on('error', (err) => {
                console.error('Error reading CSV:', err);
                reject(err);
            });
    });
};

// Predict price
const predictPrice = async (specs, imageUrl = "") => {
    if (!isReady) {
        await trainModel();
    }

    if (!regressionModel) {
        throw new Error("Model failed to initialize");
    }

    const { brand, model, ram, storage, cameraMP, batteryMAH, yearOfBuy, buyPrice, conditionScore } = specs;
    const currentYear = new Date().getFullYear();
    const age = currentYear - Number(yearOfBuy);
    const brandScore = getBrandScore(brand);

    const input = [
        Number(ram),
        Number(storage),
        Number(cameraMP),
        Number(batteryMAH),
        age,
        Number(buyPrice),
        Number(conditionScore)
        // REMOVED brandScore
    ];

    const prediction = regressionModel.predict(input);
    let price = Math.round(prediction[0]);

    // Heuristic Adjustment: Brand Premium
    if (brandScore > 2.5) price = price * 1.15; // +15% for super premium
    else if (brandScore > 1.5) price = price * 1.05; // +5% for mid-premium

    price = Math.round(price);
    price = Math.max(price, 3000);

    // Log the data (Active Learning)
    if (imageUrl) {
        console.log("Logging prediction data for model:", model);
        logPrediction({
            brand,
            model,
            ram,
            storage,
            cameraMP,
            batteryMAH,
            yearOfBuy,
            buyPrice,
            conditionScore,
            resalePrice: price,
            imageUrl
        });
    }

    return price;
};

// Log prediction to CSV
const logPrediction = (data) => {
    const csvLine = `\n${data.brand},${data.model},${data.ram},${data.storage},${data.cameraMP},${data.batteryMAH},${data.yearOfBuy},${data.buyPrice},${data.conditionScore},${data.resalePrice},${data.imageUrl}`;

    try {
        fs.appendFileSync(DATA_FILE_PATH, csvLine);
        console.log('New training data logged: ' + data.model);
    } catch (err) {
        console.error('Error logging data:', err);
    }
};

// Initialize training on start
trainModel();

module.exports = { predictPrice };
