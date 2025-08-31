/* 

  CA02
  STUDENT: Rhuan Mendanha Eli Raimundo
  STUDENT NUMBER: 2023186

*/

// Get the grid container element
const gridContainer = document.getElementById('grid-container');
// Array to store monster characters
const characters = [
  { id: 'monster1', currentPosition: null, targetPosition: null }, // Define first monster character
  { id: 'monster2', currentPosition: null, targetPosition: null } // Define second monster character
];
// Arrays to store obstacles, power-ups, and goals
const obstacles = [];
const powerUps = [];
const goals = [];

// Function to create a hexagon element
function createHexagon(id) {
  const hexagon = document.createElement('div'); // Create a div element
  hexagon.className = 'hexagon'; // Set class name
  hexagon.id = id; // Set ID

  // Event listeners for mouseenter, mouseleave, and click events
  hexagon.addEventListener('mouseenter', function() { // Add event listener for mouse enter
    this.classList.add('highlighted'); // Add 'highlighted' class on mouse enter
  });

  hexagon.addEventListener('mouseleave', function() { // Add event listener for mouse leave
    this.classList.remove('highlighted'); // Remove 'highlighted' class on mouse leave
  });

  hexagon.addEventListener('click', function() { // Add event listener for click
    const isSelected = this.classList.contains('selected'); // Check if hexagon is selected
    if (isSelected) { // If hexagon is selected
      this.classList.remove('selected'); // Remove 'selected' class
    } else { // If hexagon is not selected
      const selectedHexagon = document.querySelector('.selected'); // Find selected hexagon
      if (selectedHexagon) { // If selected hexagon exists
        selectedHexagon.classList.remove('selected'); // Remove 'selected' class from previously selected hexagon
      }
      this.classList.add('selected'); // Add 'selected' class to current hexagon
    }
  });

  gridContainer.appendChild(hexagon); // Append hexagon to the grid container
}

// Function to create the grid of hexagons
function createGrid() {
  // Loop to create hexagons and populate the grid
  for (let i = 0; i < 10; i++) { // Iterate over rows
    for (let j = 0; j < 10; j++) { // Iterate over columns
      let id = `hex_${i}_${j}`; // Generate unique ID for hexagon
      createHexagon(id); // Create hexagon element
      // Randomly add obstacles
      if (Math.random() < 0.1) { // Random chance for adding obstacle
        document.getElementById(id).classList.add('obstacle'); // Add 'obstacle' class to hexagon
        obstacles.push(id); // Add hexagon ID to obstacles array
      }
      // Randomly add power-ups
      if (Math.random() < 0.05) { // Random chance for adding power-up
        document.getElementById(id).classList.add('power-up'); // Add 'power-up' class to hexagon
        powerUps.push(id); // Add hexagon ID to power-ups array
      }
      // Randomly add goals
      if (Math.random() < 0.05) { // Random chance for adding goal
        document.getElementById(id).classList.add('goal'); // Add 'goal' class to hexagon
        goals.push(id); // Add hexagon ID to goals array
      }
    }
  }
}

// Function to move a character to a target position
function moveCharacter(character) {
  const currentHex = document.getElementById(character.currentPosition); // Get current hexagon
  const targetHex = document.getElementById(character.targetPosition); // Get target hexagon

  // Check if both current and target hexagons exist
  if (currentHex && targetHex) {
    // Check if the target hexagon contains an obstacle
    if (targetHex.classList.contains('obstacle')) { // Check if target hexagon is an obstacle
      alert('Cannot move through obstacles!'); // Alert message if obstacle is present
    } else {
      // Move the character to the target position
      currentHex.classList.remove('monster'); // Remove monster class from current hexagon
      targetHex.classList.add('monster'); // Add monster class to target hexagon
      character.currentPosition = character.targetPosition; // Update character's current position
      character.targetPosition = null; // Reset character's target position
      // Check if the monster reached a goal
      if (goals.includes(character.currentPosition)) { // Check if character reached a goal
        console.log(`${character.id} reached a goal!`); // Log message to console
        // Add scoring logic here
      }
      // Check if the monster collected a power-up
      if (powerUps.includes(character.currentPosition)) { // Check if character collected a power-up
        console.log(`${character.id} collected a power-up!`); // Log message to console
        // Add power-up logic here
      }
    }
  }
}

// Function to highlight the path from current position to target position
function highlightPath(character) {
  const currentHex = document.getElementById(character.currentPosition); // Get current hexagon
  const targetHex = document.getElementById(character.targetPosition); // Get target hexagon

  if (currentHex && targetHex) {
    const path = findPath(currentHex, targetHex); // Find path from current to target hexagon
    path.forEach(hex => hex.classList.add('highlighted-path')); // Add 'highlighted-path' class to each hexagon in the path
  }
}

// Function to find the path from startHex to endHex (placeholder function)
function findPath(startHex, endHex) {
  return [startHex, endHex]; // Placeholder implementation
}

// Function to handle movement of a character
function handleCharacterMovement(character) {
  if (character.targetPosition) { // Check if character has a target position
    moveCharacter(character); // Move character to target position
  }
  highlightPath(character); // Highlight path for character
}

// Function to handle the game loop
function handleGameLoop() {
  characters.forEach(character => handleCharacterMovement(character)); // Iterate over characters and handle movement
  requestAnimationFrame(handleGameLoop); // Continuously call handleGameLoop using requestAnimationFrame
}

createGrid(); // Create the grid of hexagons
handleGameLoop(); // Start the game loop
