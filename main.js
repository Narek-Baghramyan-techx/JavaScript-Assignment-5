const DOG_FACTS_API = "https://dogapi.dog/api/v2/facts";
const output = document.getElementById("output");

/* Task 1 */
function fetchDogFacts() {
  return fetch(DOG_FACTS_API)
    .then(response => {
      if (!response.ok) {
        throw new Error(`Network error: ${response.status}`);
      }
      return response.json();
    })
    .then(data => {
      if (!Array.isArray(data.data)) {
        throw new Error("Invalid API response format");
      }
      return data.data.map(item => item.attributes.body);
    });
}

/* Task 1 call */
document.getElementById("task1").addEventListener("click", () => {
  fetchDogFacts()
    .then(facts => {
      console.log("Task 1:", facts);
      output.textContent = JSON.stringify(facts, null, 2);
    })
    .catch(err => {
      console.error(err.message);
      output.textContent = err.message;
    });
});

/* Task 2 */
function sortFactsByLength(facts) {
  return [...facts].sort((a, b) => a.length - b.length);
}

document.getElementById("task2").addEventListener("click", () => {
  const sampleFacts = [
    "Dogs bark",
    "Dogs can learn many words",
    "A dog’s sense of smell is thousands of times stronger than humans"
  ];

  const sorted = sortFactsByLength(sampleFacts);

  console.log("Task 2:", sorted);
  output.textContent = JSON.stringify(sorted, null, 2);
});

/* Task 3 (.then / .catch)*/
function fetchAndSortDogFacts() {
  return fetchDogFacts()
    .then(facts => sortFactsByLength(facts))
    .catch(err => {
      throw new Error("Fetch and sort failed: " + err.message);
    });
}

/* Task 3 call */
document.getElementById("task3").addEventListener("click", () => {
  fetchAndSortDogFacts()
    .then(sorted => {
      console.log("Task 3:", sorted);
      output.textContent = JSON.stringify(sorted, null, 2);
    })
    .catch(err => {
      output.textContent = err.message;
    });
});

/* Task 4 (Safe result shape) */
function getDogFactsSafe() {
  return fetchAndSortDogFacts()
    .then(data => ({
      ok: true,
      data
    }))
    .catch(error => ({
      ok: false,
      errorMessage: error.message
    }));
}

/* Task 4 call */
document.getElementById("task4").addEventListener("click", () => {
  getDogFactsSafe().then(result => {
    console.log("Task 4:", result);
    output.textContent = JSON.stringify(result, null, 2);
  });
});

/* Task 5 (async / await) */
async function fetchAndSortDogFactsAsync() {
  const results = await Promise.allSettled([
    fetchDogFacts(),  
    fetchDogFacts()
  ]);

  const facts = [];
  const errors = [];

  results.forEach(result => {
    if (result.status === "fulfilled") {
      facts.push(...result.value);
    } else {
      errors.push(result.reason.message);
    }
  });

  return {
    ok: errors.length === 0,
    data: sortFactsByLength(facts),
    errors
  };
}

/* Task 5 call */
document.getElementById("task5").addEventListener("click", async () => {
  const result = await fetchAndSortDogFactsAsync();
  console.log("Task 5:", result);
  output.textContent = JSON.stringify(result, null, 2);
});
