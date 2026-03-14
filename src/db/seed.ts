import { db } from "./index";
import { submissions } from "./schema";

function getVerdict(score: number) {
	if (score <= 2) return "needs_serious_help" as const;
	if (score <= 4) return "bad" as const;
	if (score <= 6) return "mediocre" as const;
	if (score <= 8) return "decent" as const;
	return "good" as const;
}

const data = [
	{
		code: `eval(prompt("enter code"))\ndocument.write(response)\n// trust the user lol`,
		language: "javascript" as const,
		score: 1.2,
		roastQuote: '"this is not code, this is a security incident."',
		roastMode: true,
	},
	{
		code: `if (x == true) { return true; }\nelse if (x == false) { return false; }\nelse { return !false; }`,
		language: "typescript" as const,
		score: 1.8,
		roastQuote: '"you somehow made booleans confusing."',
		roastMode: false,
	},
	{
		code: `SELECT * FROM users WHERE 1=1\n-- TODO: add authentication`,
		language: "sql" as const,
		score: 2.1,
		roastQuote:
			'"congratulations, you just open-sourced your entire database."',
		roastMode: true,
	},
	{
		code: `catch (e) {\n  // ignore\n}`,
		language: "java" as const,
		score: 2.3,
		roastQuote: '"the code equivalent of putting your fingers in your ears."',
		roastMode: false,
	},
	{
		code: `const sleep = (ms) =>\n  new Date(Date.now() + ms)\n  while(new Date() < end) {}`,
		language: "javascript" as const,
		score: 2.5,
		roastQuote: '"you invented the cpu heater."',
		roastMode: true,
	},
	{
		code: `function calculateTotal(items) {\n  var total = 0;\n  for (var i = 0; i < items.length; i++) {\n    total = total + items[i].price;\n  }\n\n  if (total > 100) {\n    console.log("discount applied");\n    total = total * 0.9;\n  }\n\n  // TODO: handle tax calculation\n  // TODO: handle currency conversion\n\n  return total;\n}`,
		language: "javascript" as const,
		score: 3.5,
		roastQuote:
			'"this code looks like it was written during a power outage... in 2005."',
		roastMode: true,
	},
	{
		code: `def process(data):\n  result = []\n  for i in range(len(data)):\n    if data[i] != None:\n      result.append(data[i])\n  return result`,
		language: "python" as const,
		score: 4.2,
		roastQuote: '"list comprehension called, it wants its job back."',
		roastMode: false,
	},
	{
		code: `const fetchData = async () => {\n  try {\n    const res = await fetch("/api/data");\n    const json = await res.json();\n    return json;\n  } catch (err) {\n    console.log(err);\n    return null;\n  }\n}`,
		language: "javascript" as const,
		score: 5.8,
		roastQuote: '"not terrible, but console.log is not error handling."',
		roastMode: false,
	},
	{
		code: `function fibonacci(n: number): number {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}`,
		language: "typescript" as const,
		score: 6.5,
		roastQuote: '"technically correct, exponentially slow."',
		roastMode: true,
	},
	{
		code: `const sum = (arr: number[]): number =>\n  arr.reduce((acc, val) => acc + val, 0);`,
		language: "typescript" as const,
		score: 8.5,
		roastQuote: '"clean, concise... i almost have nothing to roast."',
		roastMode: false,
	},
];

async function seed() {
	await db.delete(submissions);

	const rows = data.map((entry) => ({
		...entry,
		lineCount: entry.code.split("\n").length,
		verdict: getVerdict(entry.score),
	}));

	await db.insert(submissions).values(rows);

	console.log(`Seeded ${rows.length} submissions`);
	process.exit(0);
}

seed();
