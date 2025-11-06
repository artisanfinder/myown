import { QuizQuestion } from '../types';

const SAMPLE_QUESTIONS: Record<string, QuizQuestion[]> = {
  algebra: [
    {
      question: 'Kana 3x + 7 = 19, x akaenzana nei?',
      options: ['A. 3', 'B. 4', 'C. 5', 'D. 6'],
      correct_answer: 'B. 4',
      explanation: 'Kuti uwane x, unotanga wabvisa 7 kumativi ese ari maviri: 3x = 19 - 7, zvinova 3x = 12. Wobva wagovanisa divi rega rega ne 3: x = 12 / 3. Saka, x = 4.',
    },
    {
      question: 'Fadza (expand) (x + 2)(x - 3).',
      options: ['A. x² - x - 6', 'B. x² + x - 6', 'C. x² - 5x - 6', 'D. x² + x + 6'],
      correct_answer: 'A. x² - x - 6',
      explanation: 'Tinoshandisa nzira ye FOIL (First, Outer, Inner, Last). (x*x) + (x*-3) + (2*x) + (2*-3) = x² - 3x + 2x - 6. Kana tapedza, tinowana x² - x - 6.',
    },
  ],
  trigonometry: [
    {
      question: 'Mu right-angled triangle, divi rakatarisana ne 30 degree angle i 5 cm. Divi refu (hypotenuse) rakareba zvakadii? (Shandisa Sine 30° = 0.5)',
      options: ['A. 5 cm', 'B. 7.5 cm', 'C. 10 cm', 'D. 2.5 cm'],
      correct_answer: 'C. 10 cm',
      explanation: 'Tinoshandisa sine rule: sin(angle) = opposite / hypotenuse. Saka, sin(30°) = 5 / hypotenuse. Tinoziva kuti sin(30°) = 0.5. Saka, 0.5 = 5 / hypotenuse. Tikachinja, hypotenuse = 5 / 0.5. Saka, hypotenuse i 10 cm.',
    },
    {
        question: 'Mu right-angled triangle, mativi maviri mapfupi akareba 6 cm ne 8 cm. Divi refu (hypotenuse) rakareba zvakadii?',
        options: ['A. 14 cm', 'B. 100 cm', 'C. 10 cm', 'D. 48 cm'],
        correct_answer: 'C. 10 cm',
        explanation: "Tinoshandisa Pythagorean theorem: a² + b² = c². Pano, a=6 uye b=8. Saka, 6² + 8² = c². Zvinoreva 36 + 64 = c². Saka, 100 = c². Tsvaga square root ye 100, tinowana c = 10 cm.",
    }
  ],
  statistics_and_probability: [
    {
      question: 'Kana ukakanda dhayisi rine mativi matanhatu, mukana wekuburitsa nhamba isingasviki 3 ndewupi?',
      options: ['A. 1/6', 'B. 1/3', 'C. 1/2', 'D. 2/3'],
      correct_answer: 'B. 1/3',
      explanation: 'Nhamba dziri pa dhayisi idzi: 1, 2, 3, 4, 5, 6. Nhamba dzisingasviki 3 ndedzi: 1 na 2. Saka pane mikana miviri yakanaka kubva pamikana mitanhatu yese. Probability i 2/6, iyo inorerutswa kuita 1/3.',
    },
    {
      question: 'Tsvaga mean ye nhamba dzinotevera: 2, 5, 5, 8, 10.',
      options: ['A. 5', 'B. 6', 'C. 7', 'D. 8'],
      correct_answer: 'B. 6',
      explanation: 'Kuti uwane mean, unowedzera nhamba dzese wobva wagovanisa nehuwandu hwenhamba dzacho. (2 + 5 + 5 + 8 + 10) / 5 = 30 / 5 = 6.',
    },
  ],
  calculus: [
    {
      question: 'Tsvaga derivative ye f(x) = 4x³.',
      options: ['A. 12x²', 'B. 4x²', 'C. 12x', 'D. 3x²'],
      correct_answer: 'A. 12x²',
      explanation: 'Tinoshandisa power rule ye differentiation: d/dx(x^n) = nx^(n-1). Panyaya iyi, n=3. Saka, derivative ye 4x³ i 4 * 3x^(3-1), zvinova 12x².',
    },
    {
      question: 'Tsvaga integral ye 2x dx.',
      options: ['A. 2x² + C', 'B. x² + C', 'C. 2 + C', 'D. x + C'],
      correct_answer: 'B. x² + C',
      explanation: "Tinoshandisa power rule ye integration: ∫x^n dx = (x^(n+1))/(n+1) + C. Pano, n=1. Saka, integral ye 2x i 2 * (x^(1+1))/(1+1) + C, zvinova 2 * (x²/2) + C. Izvi zvinorerutswa kuita x² + C.",
    },
  ],
  vectors_and_matrices: [
    {
      question: 'Kana vector A = (3, 4) uye vector B = (1, 2), tsvaga A + B.',
      options: ['A. (3, 6)', 'B. (4, 6)', 'C. (2, 2)', 'D. (4, 5)'],
      correct_answer: 'B. (4, 6)',
      explanation: 'Kuti uwedzere ma vectors, unowedzera macomponents anoenderana. X component: 3 + 1 = 4. Y component: 4 + 2 = 6. Saka, A + B = (4, 6).',
    },
    {
      question: 'Kana vector P = (5, 8), tsvaga 2P.',
      options: ['A. (7, 10)', 'B. (10, 16)', 'C. (5, 16)', 'D. (10, 8)'],
      correct_answer: 'B. (10, 16)',
      explanation: 'Kuti uwandeze vector ne scalar, unowanza component yega yega ne scalar iyoyo. Saka, 2 * 5 = 10, uye 2 * 8 = 16. Mhinduro i (10, 16).',
    }
  ],
  geometry: [
    {
      question: 'Tsvaga area ye denderedzwa (circle) rine radius ye 7 cm. (Shandisa π ≈ 22/7)',
      options: ['A. 44 cm²', 'B. 154 cm²', 'C. 49 cm²', 'D. 308 cm²'],
      correct_answer: 'B. 154 cm²',
      explanation: 'Formula ye area ye denderedzwa ndi A = πr². Pano, r = 7 cm. Saka A = (22/7) * 7 * 7. Tinobvisa 7 imwe, zvosara A = 22 * 7, zvinova 154 cm².',
    },
    {
      question: 'Tsvaga vhoriyamu ye cylinder rine radius ye 5 cm uye hurefu hwe 10 cm. (Shandisa π ≈ 3.14)',
      options: ['A. 157 cm³', 'B. 314 cm³', 'C. 785 cm³', 'D. 500 cm³'],
      correct_answer: 'C. 785 cm³',
      explanation: 'Formula ye vhoriyamu ye cylinder ndi V = πr²h. Pano, r=5 uye h=10. Saka V = 3.14 * 5² * 10 = 3.14 * 25 * 10 = 3.14 * 250 = 785 cm³.',
    },
  ]
};

export async function generateMathQuestion(topic: string): Promise<QuizQuestion> {
  return new Promise((resolve, reject) => {
    // Simulate a network delay to mimic an API call
    setTimeout(() => {
      const questionsForTopic = SAMPLE_QUESTIONS[topic];
      if (!questionsForTopic || questionsForTopic.length === 0) {
        reject(new Error(`Handina mibvunzo yemusoro unonzi "${topic}" panguva ino.`));
        return;
      }
      
      const randomIndex = Math.floor(Math.random() * questionsForTopic.length);
      const question = questionsForTopic[randomIndex];
      resolve(question);
    }, 500); // 500ms delay
  });
}
