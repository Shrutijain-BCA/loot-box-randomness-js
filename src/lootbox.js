/**
 * Loot Box System with Fair Randomness
 * JavaScript Implementation
 */

const rewards = [
  { name: "Common Item", probability: 50 },
  { name: "Rare Item", probability: 30 },
  { name: "Epic Item", probability: 15 },
  { name: "Legendary Item", probability: 5 }
];

function openLootBox() {
  const randomNumber = Math.floor(Math.random() * 100) + 1;
  let cumulativeProbability = 0;

  for (const reward of rewards) {
    cumulativeProbability += reward.probability;
    if (randomNumber <= cumulativeProbability) {
      return reward.name;
    }
  }
}

// Output
console.log("Reward received:", openLootBox());
