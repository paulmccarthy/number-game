const prompts = require('@inquirer/prompts');
const input = prompts.input;
const confirm = prompts.confirm;

let number;
let lower = +Infinity;
let upper = -Infinity;
const guesses = [];

const pickNumber = (min = 1, max = 100) => Math.floor(Math.random() * (max - min + 1)) + min;

const askQuestion = async () => {
    try {
        const rawAnswer = await input({
            message: `Guess a number between ${lower} and ${upper}`,
            required: true
        });

        const answer = Number(rawAnswer);
        guesses.push(answer);

        if (answer === number) {
            console.log(`Well done! You guessed the correct number in ${guesses.length} tries. It was ${number}!`);

            const again = await confirm({
                message: 'Do you want to play again',
                default: true
            });

            if (again) {
                guesses.length = 0;

                return setLimits().then(() => {
                    askQuestion();
                });
            } else {
                console.log('Thanks for playing. Bye bye.');
                process.exit();
            }
        } else {
            if (answer < number) {
                console.log(`Incorrect. Higher.`);
                if (answer > lower) {
                    lower = answer;
                }
            } else {
                console.log(`Incorrect. Lower.`);
                if (answer < upper) {
                    upper = answer;
                }
            }

            askQuestion();
        }
    } catch (e) {
        console.log('Thanks for playing. Bye bye.');
        process.exit();
    }
};

const setLimits = async () => {
    try {
        const min = await input({
            message: 'Pick lowest number',
            default: 1
        });

        const max = await input({
            message: 'Pick highest number',
            default: 100
        });

        number = pickNumber(Number(min), Number(max));

        lower = min;
        upper = max;
    } catch (e) {
        console.log('Thanks for playing. Bye bye.');
        process.exit();
    }
};

setLimits().then(() => {
    askQuestion();
});
