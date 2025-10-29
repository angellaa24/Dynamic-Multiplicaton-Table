document.getElementById("tableForm").addEventListener("submit", handleSubmit);

function handleSubmit(event) {
  event.preventDefault();

  //Read numeric iputs
  const hStart = parseInt(document.getElementById("hStart").value);
  const hEnd = parseInt(document.getElementById("hEnd").value);
  const vStart = parseInt(document.getElementById("vStart").value);
  const vEnd = parseInt(document.getElementById("vEnd").value);

  const inputs = [hStart, hEnd, vStart, vEnd];
  const fields = [
    document.getElementById("hStart"),
    document.getElementById("hEnd"),
    document.getElementById("vStart"),
    document.getElementById("vEnd"),
  ];
  // validate inputs
  clearHighlights(fields);
  const validationError = validateInputs(inputs, fields);

  const errorDiv = document.getElementById("error-message");
  const tableContainer = document.getElementById("table-container");
  errorDiv.textContent = "";
  tableContainer.innerHTML = "";

  if (validationError) {
    errorDiv.textContent = validationError;
    return;
  }

  const table = generateTable(hStart, hEnd, vStart, vEnd);
  tableContainer.appendChild(table);
}

function validateInputs(inputs, fields) {
  const [hStart, hEnd, vStart, vEnd] = inputs;
  let error = "";

  // empty or non-numeric
  for (let i = 0; i < inputs.length; i++) {
    if (isNaN(inputs[i])) {
      fields[i].classList.add("invalid");
      error = "Please enter valid numbers in all fields.";
    }
  }

  if (error) return error;

  // Range check
  if (hStart < -50 || hEnd > 50 || vStart < -50 || vEnd > 50) {
    fields.forEach(f => f.classList.add("invalid"));
    return "Numbers must be between -50 and 50.";
  }

  // Start ≤ End
  if (hStart > hEnd || vStart > vEnd) {
    fields.forEach(f => f.classList.add("invalid"));
    return "Start values must be less than or equal to end values.";
  }

  return "";
}

function clearHighlights(fields) {
  fields.forEach(f => f.classList.remove("invalid"));
}

function generateTable(hStart, hEnd, vStart, vEnd) {
  const table = document.createElement("table");

  for (let i = vStart - 1; i <= vEnd; i++) {
    const row = document.createElement("tr");

    for (let j = hStart - 1; j <= hEnd; j++) {
      const cell = document.createElement(i === vStart - 1 || j === hStart - 1 ? "th" : "td");

      if (i === vStart - 1 && j === hStart - 1) {
        cell.textContent = "×";
      } else if (i === vStart - 1) {
        cell.textContent = j;
      } else if (j === hStart - 1) {
        cell.textContent = i;
      } else {
        cell.textContent = i * j;
      }

      row.appendChild(cell);
    }
    table.appendChild(row);
  }
  return table;
}
