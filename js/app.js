// DOM glue for the unit converter: builds each tab's form, handles tab
// switching, and runs conversions via createConverter() from converter.js.

// Round to at most 4 decimal places and drop trailing zeros.
const format = (n) => Number(n.toFixed(4)).toString();

// Parse a comma/newline-separated string into an array of valid numbers.
const parseList = (text) =>
  text
    .split(/[\n,]+/)
    .map((part) => part.trim())
    .filter((part) => part !== "")
    .map(Number)
    .filter((n) => !Number.isNaN(n));

// Build the form markup for a single panel.
function panelMarkup(metricLabel, imperialLabel) {
  return `
    <div class="rounded-lg bg-white p-6 shadow">
      <label class="mb-1 block text-sm font-medium text-slate-700">
        Conversion direction
      </label>
      <select
        class="direction mb-6 w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none"
      >
        <option value="m2i">${metricLabel} → ${imperialLabel}</option>
        <option value="i2m">${imperialLabel} → ${metricLabel}</option>
      </select>

      <div class="grid gap-6 sm:grid-cols-2">
        <!-- Single value -->
        <div>
          <h3 class="mb-2 text-sm font-semibold text-slate-900">Single value</h3>
          <input
            type="number"
            step="any"
            placeholder="Enter a value"
            class="single-input w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none"
          />
          <button
            class="single-btn mt-2 w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            Convert
          </button>
          <p class="single-result mt-2 min-h-5 text-sm font-medium text-emerald-700"></p>
        </div>

        <!-- List of values -->
        <div>
          <h3 class="mb-2 text-sm font-semibold text-slate-900">List of values</h3>
          <textarea
            rows="3"
            placeholder="Comma or line separated, e.g. 1, 5, 10"
            class="list-input w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-slate-500 focus:outline-none"
          ></textarea>
          <button
            class="list-btn mt-2 w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            Convert
          </button>
          <p class="list-result mt-2 min-h-5 text-sm font-medium text-emerald-700"></p>
        </div>
      </div>
    </div>
  `;
}

// Wire up a single panel's form behaviour.
function initPanel(panel) {
  const metric = panel.dataset.metric;
  const imperial = panel.dataset.imperial;

  panel.innerHTML = panelMarkup(
    panel.dataset.metricLabel,
    panel.dataset.imperialLabel,
  );

  const direction = panel.querySelector(".direction");
  const singleInput = panel.querySelector(".single-input");
  const singleBtn = panel.querySelector(".single-btn");
  const singleResult = panel.querySelector(".single-result");
  const listInput = panel.querySelector(".list-input");
  const listBtn = panel.querySelector(".list-btn");
  const listResult = panel.querySelector(".list-result");

  // Resolve the current [from, to] unit pair from the direction selector.
  const unitPair = () =>
    direction.value === "m2i" ? [metric, imperial] : [imperial, metric];

  singleBtn.addEventListener("click", () => {
    const value = Number(singleInput.value);
    if (singleInput.value.trim() === "" || Number.isNaN(value)) {
      singleResult.textContent = "Please enter a valid number.";
      return;
    }
    const [from, to] = unitPair();
    const convert = createConverter(from, to);
    singleResult.textContent = `${value} ${from} = ${format(convert(value))} ${to}`;
  });

  listBtn.addEventListener("click", () => {
    const values = parseList(listInput.value);
    if (values.length === 0) {
      listResult.textContent = "Please enter one or more numbers.";
      return;
    }
    const [from, to] = unitPair();
    const convert = createConverter(from, to);
    const converted = convert(values).map(format);
    listResult.textContent = `[${values.join(", ")}] ${from} = [${converted.join(", ")}] ${to}`;
  });
}

// Tab switching: show the selected panel, hide the rest.
function initTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".panel");

  const activate = (name) => {
    panels.forEach((p) => p.classList.toggle("hidden", p.id !== `panel-${name}`));
    buttons.forEach((b) =>
      b.classList.toggle("bg-slate-700", b.dataset.tab === name),
    );
  };

  buttons.forEach((b) =>
    b.addEventListener("click", () => activate(b.dataset.tab)),
  );

  activate("weight"); // default tab
}

document.querySelectorAll(".panel").forEach(initPanel);
initTabs();
