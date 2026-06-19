// The loot array is the main application state.
// All loot data is stored here, so the screen should always reflect this array.
let loot = [];

// DOM references use getElementById as required by the assignment.
let partySizeInput = document.getElementById("partySize");
let lootNameInput = document.getElementById("lootName");
let lootValueInput = document.getElementById("lootValue");
let lootQuantityInput = document.getElementById("lootQuantity");

let addLootButton = document.getElementById("addLootButton");
let splitLootButton = document.getElementById("splitLootButton");

let message = document.getElementById("message");
let lootRows = document.getElementById("lootRows");
let noLootMessage = document.getElementById("noLootMessage");

let totalSection = document.getElementById("totalSection");
let totalLoot = document.getElementById("totalLoot");

let resultSection = document.getElementById("resultSection");
let lootPerMember = document.getElementById("lootPerMember");

// This function validates input before changing the loot array.
// Invalid data is blocked so the application state stays reliable.
function addLoot() {
    let name = lootNameInput.value.trim();
    let value = Number(lootValueInput.value);
    let quantity = Number(lootQuantityInput.value);

    if (name === "") {
        message.innerText = "Please enter a loot name.";
        return;
    }

    if (isNaN(value) || value < 0) {
        message.innerText = "Please enter a valid loot value.";
        return;
    }

    if (isNaN(quantity) || quantity < 1) {
        message.innerText = "Please enter a valid quantity.";
        return;
    }

    // Each loot item is stored as a plain object literal.
    // Quantity is included so total value can be calculated as value times quantity.
    let lootItem = {
        name: name,
        value: value,
        quantity: quantity
    };

    loot.push(lootItem);

    lootNameInput.value = "";
    lootValueInput.value = "";
    lootQuantityInput.value = "";

    message.innerText = "Loot added successfully.";

    // After state changes, updateUI refreshes calculations and the interface.
    updateUI();
}

// This function removes the selected loot item from the array.
// splice() changes the state, then updateUI() makes the screen match the new state.
function removeLoot(index) {
    loot.splice(index, 1);
    message.innerText = "Loot removed.";
    updateUI();
}

// This function is the central update function.
// It performs rendering, total calculations, split calculations, and visibility control.
function updateUI() {
    let partySize = Number(partySizeInput.value);
    let validPartySize = !isNaN(partySize) && partySize >= 1;

    let total = 0;

    lootRows.innerHTML = "";

    // This traditional for loop calculates total loot and renders each loot row.
    for (let i = 0; i < loot.length; i++) {
        total += loot[i].value * loot[i].quantity;

        let row = document.createElement("div");
        row.className = "loot-row";

        let nameCell = document.createElement("div");
        nameCell.className = "loot-cell";
        nameCell.innerText = loot[i].name;

        let valueCell = document.createElement("div");
        valueCell.className = "loot-cell";
        valueCell.innerText = "$" + loot[i].value.toFixed(2);

        let quantityCell = document.createElement("div");
        quantityCell.className = "loot-cell";
        quantityCell.innerText = loot[i].quantity;

        let actionCell = document.createElement("div");
        actionCell.className = "loot-cell loot-actions";

        let removeBtn = document.createElement("button");
        removeBtn.innerText = "Remove";

        removeBtn.addEventListener("click", function () {
            removeLoot(i);
        });

        actionCell.appendChild(removeBtn);

        row.appendChild(nameCell);
        row.appendChild(valueCell);
        row.appendChild(quantityCell);
        row.appendChild(actionCell);

        lootRows.appendChild(row);
    }

    totalLoot.innerText = total.toFixed(2);

    // Empty state behavior keeps the interface from showing stale totals.
    if (loot.length === 0) {
        noLootMessage.classList.remove("hidden");
        totalSection.classList.add("hidden");
    } else {
        noLootMessage.classList.add("hidden");
        totalSection.classList.remove("hidden");
    }

    // Action gating: the Split Loot button is only enabled when state is valid.
    if (loot.length > 0 && validPartySize) {
        splitLootButton.disabled = false;
        resultSection.classList.remove("hidden");
        lootPerMember.innerText = (total / partySize).toFixed(2);
    } else {
        splitLootButton.disabled = true;
        resultSection.classList.add("hidden");
        lootPerMember.innerText = "0.00";
    }

    if (!validPartySize && loot.length > 0) {
        message.innerText = "Please enter a valid party size.";
    }
}

// The Split Loot button remains, but it does not contain separate calculation logic.
// It simply calls updateUI(), where all calculations already happen.
function splitLoot() {
    updateUI();
}

// Event listeners are registered in JavaScript.
// No inline event handlers are used in the HTML.
addLootButton.addEventListener("click", addLoot);
splitLootButton.addEventListener("click", splitLoot);
partySizeInput.addEventListener("input", updateUI);

// Initial UI setup when the page loads.
updateUI();