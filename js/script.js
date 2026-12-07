
/* =====================================
   BROWSER MEMORY
   LocalStorage Discovery Lab
===================================== */

/* -------------------------------------
   1. SELECT HTML ELEMENTS
------------------------------------- */

const creatureInput = document.getElementById("creature-name");
const powerInput = document.getElementById("power-level");

const saveButton = document.getElementById("save-button");
const loadButton = document.getElementById("load-button");
const clearButton = document.getElementById("clear-button");

const message = document.getElementById("message");

const displayName = document.getElementById("display-name");
const displayPower = document.getElementById("display-power");


/* -------------------------------------
   2. CREATE A STORAGE KEY
------------------------------------- */

const STORAGE_KEY = "favoriteCreature";


/* -------------------------------------
   3. DISPLAY A MESSAGE
------------------------------------- */

function showMessage(text) {
    message.textContent = text;
}


/* -------------------------------------
   4. DISPLAY CREATURE INFORMATION
------------------------------------- */

function displayCreature(creature) {
    displayName.textContent = `Creature: ${creature.name}`;
    displayPower.textContent = `Power Level: ${creature.powerLevel}`;
}


/* -------------------------------------
   5. SAVE CREATURE TO LOCALSTORAGE
------------------------------------- */

function saveCreature() {

    const creatureName = creatureInput.value.trim();
    const powerLevel = Number(powerInput.value);

    if (creatureName === "" || powerInput.value === "") {
        showMessage("Please enter a creature name and power level.");
        return;
    }

    if (!Number.isInteger(powerLevel) || powerLevel < 1 || powerLevel > 100) {
        showMessage("Power level must be a whole number between 1 and 100.");
        return;
    }

    // Create a JavaScript object
    const creature = {
        name: creatureName,
        powerLevel: powerLevel
    };

    try {

        // Convert the object into a JSON string
        const creatureJSON = JSON.stringify(creature);

        // Save the JSON string in localStorage
        localStorage.setItem(STORAGE_KEY, creatureJSON);

        displayCreature(creature);

        showMessage(`${creatureName} has been saved to browser memory!`);

    } catch (error) {
        showMessage("Unable to save your creature.");
    }
}


/* -------------------------------------
   6. LOAD CREATURE FROM LOCALSTORAGE
------------------------------------- */

function loadCreature() {

    try {

        // Retrieve the saved JSON string
        const savedCreature = localStorage.getItem(STORAGE_KEY);

        // Check whether saved information exists
        if (savedCreature === null) {

            showMessage("No saved creature was found.");

            return;
        }

        // Convert the JSON string back into an object
        const creature = JSON.parse(savedCreature);

        // Check that the restored information is valid
        if (
            !creature ||
            typeof creature.name !== "string" ||
            !Number.isInteger(creature.powerLevel)
        ) {
            showMessage("The saved creature data is invalid.");
            return;
        }

        // Restore the information into the inputs
        creatureInput.value = creature.name;
        powerInput.value = creature.powerLevel;

        // Display the restored creature
        displayCreature(creature);

        showMessage(`${creature.name} was successfully restored!`);

    } catch (error) {
        showMessage("Unable to read saved creature data.");
    }
}


/* -------------------------------------
   7. CLEAR SAVED CREATURE
------------------------------------- */

function clearCreature() {

    try {

        // Remove the saved information from localStorage
        localStorage.removeItem(STORAGE_KEY);

        // Clear the input fields
        creatureInput.value = "";
        powerInput.value = "";

        // Reset the displayed information
        displayName.textContent = "Creature: None";
        displayPower.textContent = "Power Level: None";

        showMessage("Your saved creature has been cleared!");

    } catch (error) {
        showMessage("Unable to clear saved creature data.");
    }
}


/* -------------------------------------
   8. ATTACH EVENT LISTENERS
------------------------------------- */

saveButton.addEventListener("click", saveCreature);

loadButton.addEventListener("click", loadCreature);

clearButton.addEventListener("click", clearCreature);


/* -------------------------------------
   9. AUTOMATIC RESTORATION
------------------------------------- */

// Restore saved information as soon as the page initializes
loadCreature();
