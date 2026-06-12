// The loot array stores all loot objects and stays available after each button click.
const lootItems = [];

const partySizeInput = document.getElementById("partySize");
const lootNameInput = document.getElementById("lootName");
const lootValueInput = document.getElementById("lootValue");
const addLootButton = document.getElementById("addLootButton");
const splitLootButton = document.getElementById("splitLootButton");

const message = document.getElementById("message");
const lootList = document.getElementById("lootList");
const runningTotal = document.getElementById("runningTotal");
const finalTotal = document.getElementById("finalTotal");
const lootPerMember = document.getElementById("lootPerMember");

// This function checks the loot form before adding new data to the array.
function addLoot() {
  const lootName = lootNameInput.value.trim();
  const lootValue = Number(lootValueInput.value);

  if (lootName === "") {
    message.textContent = "Please enter a loot name.";
    return;
  }

  if (isNaN(lootValue) || lootValue < 0) {
    message.textContent = "Please enter a valid loot value that is not negative.";
    return;
  }

  const lootObject = {
    name: lootName,
    value: lootValue
  };

  lootItems.push(lootObject);

  lootNameInput.value = "";
  lootValueInput.value = "";
  message.textContent = "Loot added successfully.";

  renderLoot();
}

// This function uses a loop to display all loot items and calculate the running total.
function renderLoot() {
  let lootOutput = "";
  let totalLoot = 0;

  if (lootItems.length === 0) {
    lootList.innerHTML = "<li>No loot entered yet.</li>";
    runningTotal.textContent = "Total Loot: $0.00";
    return;
  }

  for (let i = 0; i < lootItems.length; i++) {
    lootOutput += "<li>" + lootItems[i].name + " - $" + lootItems[i].value.toFixed(2) + "</li>";
    totalLoot += lootItems[i].value;
  }

  lootList.innerHTML = lootOutput;
  runningTotal.textContent = "Total Loot: $" + totalLoot.toFixed(2);
}

// This function checks the party size and divides the total loot evenly.
function splitLoot() {
  const partySize = Number(partySizeInput.value);
  let totalLoot = 0;

  if (lootItems.length === 0) {
    message.textContent = "Please add at least one loot item before splitting.";
    return;
  }

  if (isNaN(partySize) || partySize < 1) {
    message.textContent = "Please enter a party size of 1 or greater.";
    return;
  }

  for (let i = 0; i < lootItems.length; i++) {
    totalLoot += lootItems[i].value;
  }

  const splitAmount = totalLoot / partySize;

  finalTotal.textContent = "Total Loot: $" + totalLoot.toFixed(2);
  lootPerMember.textContent = "Loot Per Party Member: $" + splitAmount.toFixed(2);
  message.textContent = "Loot split successfully.";
}

addLootButton.addEventListener("click", addLoot);
splitLootButton.addEventListener("click", splitLoot);