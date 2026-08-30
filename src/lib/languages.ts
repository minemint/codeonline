export type Category = 'frontend' | 'backend'

export interface WebFiles {
  html: string
  css: string
  js: string
}

export interface LanguageDef {
  /** Unique id used for storage keys and routing. */
  id: string
  /** Display name shown in the picker and header. */
  name: string
  category: Category
  /** Monaco language id for syntax highlighting. */
  monaco: string
  /** File extension used when downloading code. */
  ext: string
  /** Accent color dot in the language picker. */
  color: string
  /** Wandbox compiler for executable languages; absent for the web mode. */
  compiler?: string
  /** Version label shown in the status bar. */
  version?: string
  /** Default starter code. For the web mode this holds all three files. */
  template: string | WebFiles
}

export const WEB_ID = 'web'

const templates = {
  python: `def greet(name: str) -> str:
    return f"Hello, {name}!"


for name in ["World", "Python"]:
    print(greet(name))

print("Sum of squares:", sum(x * x for x in range(1, 6)))
`,
  javascript: `const greet = (name) => \`Hello, \${name}!\`;

["World", "JavaScript"].forEach((name) => console.log(greet(name)));

const squares = [1, 2, 3, 4, 5].map((x) => x * x);
console.log("Sum of squares:", squares.reduce((a, b) => a + b, 0));
`,
  typescript: `interface User {
  name: string;
  age: number;
}

const greet = (user: User): string => \`Hello, \${user.name}!\`;

const users: User[] = [
  { name: "Alice", age: 30 },
  { name: "Bob", age: 25 },
];

users.forEach((user) => console.log(greet(user)));
`,
  java: `import java.util.stream.IntStream;
import java.util.stream.Stream;

class Main {

    static String greet(String name) {
        return "Hello, " + name + "!";
    }

    public static void main(String[] args) {
        Stream.of("World", "Java").forEach(name -> System.out.println(greet(name)));
        System.out.println("Sum of squares: " + IntStream.rangeClosed(1, 5).map(x -> x * x).sum());
    }
}
`,
  c: `#include <stdio.h>

int main(void) {
    const char *names[] = {"World", "C"};
    for (int i = 0; i < 2; i++) {
        printf("Hello, %s!\\n", names[i]);
    }

    int sum = 0;
    for (int x = 1; x <= 5; x++) {
        sum += x * x;
    }
    printf("Sum of squares: %d\\n", sum);
    return 0;
}
`,
  cpp: `#include <iostream>
#include <numeric>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> names{"World", "C++"};
    for (const auto &name : names) {
        std::cout << "Hello, " << name << "!\\n";
    }

    std::vector<int> squares;
    for (int x = 1; x <= 5; ++x) {
        squares.push_back(x * x);
    }
    std::cout << "Sum of squares: " << std::accumulate(squares.begin(), squares.end(), 0) << '\\n';
    return 0;
}
`,
  csharp: `using System;
using System.Linq;

class Program
{
    static string Greet(string name) => $"Hello, {name}!";

    static void Main()
    {
        foreach (var name in new[] { "World", "C#" })
        {
            Console.WriteLine(Greet(name));
        }

        Console.WriteLine("Sum of squares: " + Enumerable.Range(1, 5).Sum(x => x * x));
    }
}
`,
  go: `package main

import "fmt"

func greet(name string) string {
	return fmt.Sprintf("Hello, %s!", name)
}

func main() {
	for _, name := range []string{"World", "Go"} {
		fmt.Println(greet(name))
	}

	sum := 0
	for x := 1; x <= 5; x++ {
		sum += x * x
	}
	fmt.Println("Sum of squares:", sum)
}
`,
  rust: `fn greet(name: &str) -> String {
    format!("Hello, {name}!")
}

fn main() {
    for name in ["World", "Rust"] {
        println!("{}", greet(name));
    }

    let sum: i32 = (1..=5).map(|x| x * x).sum();
    println!("Sum of squares: {sum}");
}
`,
  php: `<?php

function greet(string $name): string
{
    return "Hello, $name!";
}

foreach (['World', 'PHP'] as $name) {
    echo greet($name), PHP_EOL;
}

$squares = array_map(fn($x) => $x * $x, range(1, 5));
echo 'Sum of squares: ' . array_sum($squares) . PHP_EOL;
`,
  ruby: `def greet(name)
  "Hello, #{name}!"
end

%w[World Ruby].each { |name| puts greet(name) }

squares = (1..5).map { |x| x * x }
puts "Sum of squares: #{squares.sum}"
`,
  julia: `greet(name) = "Hello, " * name * "!"

for n in ["World", "Julia"]
    println(greet(n))
end

println("Sum of squares: ", sum(x -> x^2, 1:5))
`,
  sql: `CREATE TABLE greetings (name TEXT);

INSERT INTO greetings VALUES ('World'), ('SQLite');

SELECT 'Hello, ' || name || '!' FROM greetings;

SELECT SUM(x * x) AS sum_of_squares
FROM (SELECT 1 AS x UNION SELECT 2 UNION SELECT 3 UNION SELECT 4 UNION SELECT 5);
`,
  lua: `local function greet(name)
  return string.format("Hello, %s!", name)
end

for _, name in ipairs({ "World", "Lua" }) do
  print(greet(name))
end

local sum = 0
for x = 1, 5 do
  sum = sum + x * x
end
print("Sum of squares: " .. sum)
`,
  bash: `greet() {
  echo "Hello, $1!"
}

for name in World Bash; do
  greet "$name"
done

sum=0
for x in 1 2 3 4 5; do
  sum=$((sum + x * x))
done
echo "Sum of squares: $sum"
`,
  r: `greet <- function(name) {
  sprintf("Hello, %s!", name)
}

for (name in c("World", "R")) {
  cat(greet(name), "\\n")
}

cat("Sum of squares:", sum((1:5)^2), "\\n")
`,
  perl: `use strict;
use warnings;

sub greet {
    my ($name) = @_;
    return "Hello, $name!";
}

for my $name ('World', 'Perl') {
    print greet($name), "\\n";
}

my $sum = 0;
$sum += $_ * $_ for 1 .. 5;
print "Sum of squares: $sum\\n";
`,
  haskell: `greet :: String -> String
greet name = "Hello, " ++ name ++ "!"

main :: IO ()
main = do
  mapM_ (putStrLn . greet) ["World", "Haskell"]
  putStrLn $ "Sum of squares: " ++ show (sum [x * x | x <- [1 .. 5]])
`,
  scala: `object Main {
  def greet(name: String): String = s"Hello, $name!"

  def main(args: Array[String]): Unit = {
    Seq("World", "Scala").foreach(name => println(greet(name)))
    println(s"Sum of squares: \${(1 to 5).map(x => x * x).sum}")
  }
}
`,
  elixir: `greet = fn name -> "Hello, #{name}!" end

Enum.each(["World", "Elixir"], fn name -> IO.puts(greet.(name)) end)

sum =
  1..5
  |> Enum.map(&(&1 * &1))
  |> Enum.sum()

IO.puts("Sum of squares: #{sum}")
`,
  zig: `const std = @import("std");

pub fn main() !void {
    const stdout_file = std.io.getStdOut();
    var bw = std.io.bufferedWriter(stdout_file.writer());
    const stdout = bw.writer();

    for ([_][]const u8{ "World", "Zig" }) |name| {
        try stdout.print("Hello, {s}!\\n", .{name});
    }

    var sum: i32 = 0;
    var x: i32 = 1;
    while (x <= 5) : (x += 1) {
        sum += x * x;
    }
    try stdout.print("Sum of squares: {d}\\n", .{sum});

    try bw.flush();
}
`,
} as const

export const LANGUAGES: LanguageDef[] = [
  {
    id: WEB_ID,
    name: 'Web',
    category: 'frontend',
    monaco: 'html',
    ext: 'html',
    color: '#e34f26',
    template: {
      html: `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>Hello</title>
  </head>
  <body>
    <main class="card">
      <h1>Hello, World!</h1>
      <p>Edit HTML, CSS and JS — the preview updates live.</p>
      <button id="ping">Click me</button>
    </main>
  </body>
</html>
`,
      css: `* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  font-family: system-ui, sans-serif;
  background: #f4f5fa;
  color: #1f2330;
}

.card {
  padding: 2.5rem 3rem;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgb(99 102 241 / 0.18);
  text-align: center;
}

h1 {
  margin: 0 0 0.5rem;
  color: #4f46e5;
}

button {
  margin-top: 1rem;
  padding: 0.6rem 1.4rem;
  border: 0;
  border-radius: 999px;
  background: #6366f1;
  color: #fff;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.15s ease;
}

button:hover {
  background: #4f46e5;
}
`,
      js: `const button = document.querySelector("#ping");
let clicks = 0;

button.addEventListener("click", () => {
  clicks += 1;
  console.log(\`Clicked \${clicks} time\${clicks > 1 ? "s" : ""}\`);
  button.textContent = \`Clicked \${clicks}x\`;
});

console.log("Web mode ready — output appears in the console below.");
`,
    },
  },
  {
    id: 'python',
    name: 'Python',
    category: 'backend',
    monaco: 'python',
    ext: 'py',
    color: '#3776ab',
    compiler: 'cpython-3.13.8',
    version: '3.13.8',
    template: templates.python,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'backend',
    monaco: 'javascript',
    ext: 'js',
    color: '#f7df1e',
    compiler: 'nodejs-20.17.0',
    version: 'Node 20.17.0',
    template: templates.javascript,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'backend',
    monaco: 'typescript',
    ext: 'ts',
    color: '#3178c6',
    compiler: 'typescript-5.6.2',
    version: '5.6.2',
    template: templates.typescript,
  },
  {
    id: 'java',
    name: 'Java',
    category: 'backend',
    monaco: 'java',
    ext: 'java',
    color: '#f89820',
    compiler: 'openjdk-jdk-21+35',
    version: 'OpenJDK 21',
    template: templates.java,
  },
  {
    id: 'c',
    name: 'C',
    category: 'backend',
    monaco: 'c',
    ext: 'c',
    color: '#659ad2',
    compiler: 'gcc-13.2.0-c',
    version: 'GCC 13.2',
    template: templates.c,
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'backend',
    monaco: 'cpp',
    ext: 'cpp',
    color: '#00599c',
    compiler: 'gcc-13.2.0',
    version: 'GCC 13.2',
    template: templates.cpp,
  },
  {
    id: 'csharp',
    name: 'C#',
    category: 'backend',
    monaco: 'csharp',
    ext: 'cs',
    color: '#512bd8',
    compiler: 'mono-6.12.0.199',
    version: 'Mono 6.12',
    template: templates.csharp,
  },
  {
    id: 'go',
    name: 'Go',
    category: 'backend',
    monaco: 'go',
    ext: 'go',
    color: '#00add8',
    compiler: 'go-1.23.2',
    version: '1.23.2',
    template: templates.go,
  },
  {
    id: 'rust',
    name: 'Rust',
    category: 'backend',
    monaco: 'rust',
    ext: 'rs',
    color: '#dea584',
    compiler: 'rust-1.82.0',
    version: '1.82.0',
    template: templates.rust,
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'backend',
    monaco: 'php',
    ext: 'php',
    color: '#777bb4',
    compiler: 'php-8.3.12',
    version: '8.3.12',
    template: templates.php,
  },
  {
    id: 'ruby',
    name: 'Ruby',
    category: 'backend',
    monaco: 'ruby',
    ext: 'rb',
    color: '#cc342d',
    compiler: 'ruby-3.4.9',
    version: '3.4.9',
    template: templates.ruby,
  },
  {
    id: 'julia',
    name: 'Julia',
    category: 'backend',
    monaco: 'julia',
    ext: 'jl',
    color: '#9558b2',
    compiler: 'julia-1.10.5',
    version: '1.10.5',
    template: templates.julia,
  },
  {
    id: 'lua',
    name: 'Lua',
    category: 'backend',
    monaco: 'lua',
    ext: 'lua',
    color: '#2c2d72',
    compiler: 'lua-5.4.7',
    version: '5.4.7',
    template: templates.lua,
  },
  {
    id: 'bash',
    name: 'Bash',
    category: 'backend',
    monaco: 'shell',
    ext: 'sh',
    color: '#4eaa25',
    compiler: 'bash',
    version: '5.2',
    template: templates.bash,
  },
  {
    id: 'r',
    name: 'R',
    category: 'backend',
    monaco: 'r',
    ext: 'r',
    color: '#276dc3',
    compiler: 'r-4.4.1',
    version: '4.4.1',
    template: templates.r,
  },
  {
    id: 'perl',
    name: 'Perl',
    category: 'backend',
    monaco: 'perl',
    ext: 'pl',
    color: '#39457e',
    compiler: 'perl-5.42.0',
    version: '5.42.0',
    template: templates.perl,
  },
  {
    id: 'haskell',
    name: 'Haskell',
    category: 'backend',
    monaco: 'haskell',
    ext: 'hs',
    color: '#5e5086',
    compiler: 'ghc-9.10.1',
    version: 'GHC 9.10.1',
    template: templates.haskell,
  },
  {
    id: 'scala',
    name: 'Scala',
    category: 'backend',
    monaco: 'scala',
    ext: 'scala',
    color: '#dc322f',
    compiler: 'scala-3.3.4',
    version: '3.3.4',
    template: templates.scala,
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'backend',
    monaco: 'sql',
    ext: 'sql',
    color: '#336791',
    compiler: 'sqlite-3.46.1',
    version: 'SQLite 3.46',
    template: templates.sql,
  },
  {
    id: 'zig',
    name: 'Zig',
    category: 'backend',
    monaco: 'zig',
    ext: 'zig',
    color: '#f7a41d',
    compiler: 'zig-0.13.0',
    version: '0.13.0',
    template: templates.zig,
  },
]

export function getLanguage(id: string): LanguageDef {
  return LANGUAGES.find((lang) => lang.id === id) ?? LANGUAGES[0]
}

export function isWebMode(id: string): boolean {
  return id === WEB_ID
}

export function isWebFiles(template: string | WebFiles): template is WebFiles {
  return typeof template !== 'string'
}

/** Storage slot key: one per language, or one per file for the web mode. */
export function slotKey(id: string, file?: string): string {
  return file ? `${id}.${file}` : id
}
