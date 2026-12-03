export const lessons = [
  {
    "id": "00-01",
    "title": {
      "cs": "Mysli jako programátor",
      "en": "Think like a programmer"
    },
    "desc": {
      "cs": "Co je program, algoritmus a vstup či výstup?",
      "en": "What are programs, algorithms, inputs and outputs?"
    },
    "questions": [
      {
        "id": "00-01-a",
        "type": "choice",
        "prompt": {
          "cs": "Co je počítačový program?",
          "en": "What is a computer program?"
        },
        "answer": 0,
        "options": [
          {
            "cs": "Soubor instrukcí pro počítač",
            "en": "A set of instructions for a computer"
          },
          {
            "cs": "Fyzický procesor",
            "en": "A physical processor"
          },
          {
            "cs": "Pouze obrázek na monitoru",
            "en": "Only an image on a screen"
          }
        ],
        "hint": {
          "cs": "Program popisuje, co se má provést.",
          "en": "A program describes what to execute."
        },
        "why": {
          "cs": "Program obsahuje instrukce. Procesor je hardware, který je vykonává.",
          "en": "A program contains instructions. A processor is hardware that executes them."
        }
      },
      {
        "id": "00-01-b",
        "type": "choice",
        "prompt": {
          "cs": "Kalkulačka dostane čísla 7 a 5. Co je její vstup?",
          "en": "A calculator receives 7 and 5. What is its input?"
        },
        "answer": 1,
        "options": [
          {
            "cs": "Výsledek 12",
            "en": "The result 12"
          },
          {
            "cs": "Čísla 7 a 5",
            "en": "The numbers 7 and 5"
          },
          {
            "cs": "Sčítání",
            "en": "Addition"
          }
        ],
        "hint": {
          "cs": "Vstup je to, co systém dostane před zpracováním.",
          "en": "Input is what a system receives before processing."
        },
        "why": {
          "cs": "Čísla jsou vstup, sčítání je zpracování a výsledek je výstup.",
          "en": "The numbers are input, addition is processing, and the result is output."
        }
      },
      {
        "id": "00-01-c",
        "type": "predict",
        "prompt": {
          "cs": "Sleduj tento pseudokód. Jaké číslo se zobrazí?",
          "en": "Trace this pseudocode. Which number is displayed?"
        },
        "answer": "12",
        "code": "a = 7\nb = 5\nOUTPUT a + b",
        "hint": {
          "cs": "Sečti 7 a 5.",
          "en": "Add 7 and 5."
        },
        "why": {
          "cs": "Pseudokód popisuje logiku bez nutnosti dodržet syntaxi konkrétního jazyka.",
          "en": "Pseudocode describes logic without requiring a specific language's syntax."
        }
      },
      {
        "id": "00-01-d",
        "type": "choice",
        "prompt": {
          "cs": "Který postup je algoritmus pro výpočet ceny tří stejných položek?",
          "en": "Which procedure is an algorithm for the price of three identical items?"
        },
        "answer": 2,
        "options": [
          {
            "cs": "Zobraz cenu jedné položky.",
            "en": "Display the price of one item."
          },
          {
            "cs": "Vždy vypiš 100.",
            "en": "Always output 100."
          },
          {
            "cs": "Přečti jednotkovou cenu, vynásob ji třemi a zobraz výsledek.",
            "en": "Read the unit price, multiply it by three and display the result."
          }
        ],
        "hint": {
          "cs": "Postup musí fungovat i pro jiné jednotkové ceny.",
          "en": "The procedure must work for different unit prices."
        },
        "why": {
          "cs": "Algoritmus má přesně popsané kroky a řeší zadaný problém pro přípustné vstupy.",
          "en": "An algorithm specifies precise steps and solves a problem for valid inputs."
        }
      },
      {
        "id": "00-01-e",
        "type": "predict",
        "prompt": {
          "cs": "Cena jedné položky je 20. Jaký je výsledek algoritmu?",
          "en": "One item costs 20. What is the algorithm's output?"
        },
        "answer": "60",
        "code": "price = 20\nOUTPUT price * 3",
        "hint": {
          "cs": "Hvězdička znamená násobení.",
          "en": "The asterisk means multiplication."
        },
        "why": {
          "cs": "20 × 3 = 60. Právě jsi ručně otestoval algoritmus.",
          "en": "20 × 3 = 60. You just tested an algorithm by hand."
        }
      }
    ]
  },
  {
    "id": "01-01",
    "title": {
      "cs": "První Python program",
      "en": "Your first Python program"
    },
    "desc": {
      "cs": "Nauč se print(), řetězce a jednoduché výrazy.",
      "en": "Learn print(), strings and simple expressions."
    },
    "questions": [
      {
        "id": "01-01-a",
        "type": "choice",
        "prompt": {
          "cs": "Který příkaz v Pythonu vypíše text Ahoj?",
          "en": "Which Python statement displays Hello?"
        },
        "answer": 0,
        "options": [
          {
            "cs": "print(\"Ahoj\")",
            "en": "print(\"Hello\")"
          },
          {
            "cs": "show(Ahoj)",
            "en": "show(Hello)"
          },
          {
            "cs": "write = Ahoj",
            "en": "write = Hello"
          }
        ],
        "hint": {
          "cs": "Použij vestavěnou funkci print a uvozovky.",
          "en": "Use the built-in print function and quotation marks."
        },
        "why": {
          "cs": "print() vypíše hodnotu. Textový řetězec zapíšeme do uvozovek.",
          "en": "print() displays a value. A string is written inside quotation marks."
        }
      },
      {
        "id": "01-01-b",
        "type": "fill",
        "prompt": {
          "cs": "Doplň chybějící název funkce.",
          "en": "Fill in the missing function name."
        },
        "answer": "print",
        "code": "____(\"Python\")",
        "hint": {
          "cs": "Začíná na p.",
          "en": "It begins with p."
        },
        "why": {
          "cs": "print je vestavěná funkce pro výpis hodnot.",
          "en": "print is a built-in function for displaying values."
        }
      },
      {
        "id": "01-01-c",
        "type": "predict",
        "prompt": {
          "cs": "Co program vypíše?",
          "en": "What does the program print?"
        },
        "answer": "8",
        "code": "print(3 + 5)",
        "hint": {
          "cs": "Python nejprve vypočítá výraz uvnitř závorek.",
          "en": "Python first evaluates the expression inside the parentheses."
        },
        "why": {
          "cs": "Bez uvozovek se 3 + 5 vyhodnotí jako součet čísel.",
          "en": "Without quotes, 3 + 5 evaluates as a sum."
        }
      },
      {
        "id": "01-01-d",
        "type": "predict",
        "prompt": {
          "cs": "Co program vypíše tentokrát?",
          "en": "What does the program print this time?"
        },
        "answer": "3 + 5",
        "code": "print(\"3 + 5\")",
        "hint": {
          "cs": "Uvozovky označují text, nikoli výpočet.",
          "en": "Quotes mark text, not a calculation."
        },
        "why": {
          "cs": "Řetězec 3 + 5 se vypíše doslova.",
          "en": "The string 3 + 5 is printed literally."
        }
      },
      {
        "id": "01-01-e",
        "type": "code",
        "prompt": {
          "cs": "Pomocí print() vypiš přesně text: Python",
          "en": "Use print() to display exactly: Python"
        },
        "answer": "Python",
        "starter": "",
        "hint": {
          "cs": "Zkus print(\"Python\").",
          "en": "Try print(\"Python\")."
        },
        "why": {
          "cs": "Použil jsi print() a program vypsal přesně požadovaný text.",
          "en": "You used print() and the program displayed exactly the requested text."
        },
        "grade": {
          "kind": "text",
          "cases": [
            {
              "expected": "Python"
            }
          ]
        }
      },
      {
        "id": "01-01-f",
        "type": "code",
        "prompt": {
          "cs": "Pomocí operátoru * vypočítej 6 × 7 a výsledek vypiš funkcí print().",
          "en": "Use the * operator to calculate 6 × 7 and display the result with print()."
        },
        "answer": "42",
        "starter": "print(",
        "hint": {
          "cs": "V Pythonu znamená * násobení. Nezapomeň zavřít závorku.",
          "en": "In Python, * means multiplication. Remember to close the parenthesis."
        },
        "why": {
          "cs": "Použil jsi násobení a výpočet funguje i po změně obou čísel.",
          "en": "You used multiplication, and the calculation also works when both numbers change."
        },
        "grade": {
          "kind": "multiply",
          "cases": [
            {
              "a": 6,
              "b": 7,
              "expected": "42"
            },
            {
              "a": 8,
              "b": 9,
              "expected": "72"
            },
            {
              "a": 4,
              "b": 11,
              "expected": "44"
            }
          ]
        }
      }
    ]
  },
  {
    "id": "01-02",
    "title": {
      "cs": "Proměnné a hodnoty",
      "en": "Variables and values"
    },
    "desc": {
      "cs": "Ulož hodnotu, použij ji a změň ji.",
      "en": "Store, use and change a value."
    },
    "questions": [
      {
        "id": "01-02-a",
        "type": "choice",
        "prompt": {
          "cs": "Co dělá zápis score = 10?",
          "en": "What does score = 10 do?"
        },
        "answer": 1,
        "options": [
          {
            "cs": "Porovnává dvě hodnoty.",
            "en": "Compares two values."
          },
          {
            "cs": "Přiřadí jménu score hodnotu 10.",
            "en": "Assigns the value 10 to the name score."
          },
          {
            "cs": "Vypíše automaticky číslo 10.",
            "en": "Automatically prints 10."
          }
        ],
        "hint": {
          "cs": "Jedno = je přiřazení.",
          "en": "A single = is assignment."
        },
        "why": {
          "cs": "V Pythonu jméno proměnné odkazuje na hodnotu. = provádí přiřazení.",
          "en": "In Python a variable name refers to a value. = performs assignment."
        }
      },
      {
        "id": "01-02-b",
        "type": "fill",
        "prompt": {
          "cs": "Doplň operátor přiřazení.",
          "en": "Fill in the assignment operator."
        },
        "answer": "=",
        "code": "score ____ 10",
        "hint": {
          "cs": "Použij jedno rovnítko.",
          "en": "Use a single equals sign."
        },
        "why": {
          "cs": "= přiřazuje hodnotu, zatímco == testuje rovnost.",
          "en": "= assigns a value, while == tests equality."
        }
      },
      {
        "id": "01-02-c",
        "type": "predict",
        "prompt": {
          "cs": "Co program vypíše?",
          "en": "What does the program print?"
        },
        "answer": "15",
        "code": "score = 10\nscore = score + 5\nprint(score)",
        "hint": {
          "cs": "Přečti aktuální score, přičti 5 a výsledek znovu přiřaď.",
          "en": "Read the current score, add 5 and assign the result again."
        },
        "why": {
          "cs": "Proměnná nejprve odkazuje na 10, poté na 15.",
          "en": "The variable first refers to 10, then to 15."
        }
      },
      {
        "id": "01-02-d",
        "type": "predict",
        "prompt": {
          "cs": "Co program vypíše?",
          "en": "What does the program print?"
        },
        "answer": "Python",
        "code": "language = \"Python\"\nprint(language)",
        "hint": {
          "cs": "print(language) vypíše hodnotu, ne jméno proměnné.",
          "en": "print(language) displays the value, not the variable name."
        },
        "why": {
          "cs": "Bez uvozovek Python vyhledá hodnotu přiřazenou jménu language.",
          "en": "Without quotes, Python looks up the value assigned to language."
        }
      },
      {
        "id": "01-02-e",
        "type": "code",
        "prompt": {
          "cs": "Vynásob připravenou proměnnou price třemi a výsledek vypiš funkcí print(). Neměň počáteční hodnotu price = 20; kontrola vyzkouší i jiné ceny.",
          "en": "Multiply the provided price variable by three and display the result with print(). Keep the initial price = 20; the grader will also test other prices."
        },
        "answer": "60",
        "starter": "price = 20\n# Your code here\n",
        "hint": {
          "cs": "print(price * 3)",
          "en": "print(price * 3)"
        },
        "why": {
          "cs": "Použil jsi proměnnou a násobení. Výpočet funguje pro všechny čtyři testované ceny, nejen pro 20.",
          "en": "You used the variable and multiplication. Your calculation works for all four tested prices, not just 20."
        },
        "grade": {
          "kind": "price",
          "cases": [
            {
              "price": 20,
              "expected": "60"
            },
            {
              "price": 7,
              "expected": "21"
            },
            {
              "price": 125,
              "expected": "375"
            },
            {
              "price": 0,
              "expected": "0"
            }
          ]
        }
      }
    ]
  }
];
export const roadmap = [
  [
    "00",
    "Základy informatiky",
    "Computing foundations",
    "Algoritmy, hardware, software, binární čísla a terminál.",
    "Algorithms, hardware, software, binary numbers and the terminal."
  ],
  [
    "01",
    "Python od nuly",
    "Python from zero",
    "Typy, podmínky, cykly, funkce, kolekce, soubory a výjimky.",
    "Types, conditions, loops, functions, collections, files and exceptions."
  ],
  [
    "02",
    "Algoritmy a datové struktury",
    "Algorithms and data structures",
    "Složitost, rekurze, třídění, stromy, grafy a matematika.",
    "Complexity, recursion, sorting, trees, graphs and mathematics."
  ],
  [
    "03",
    "Profesionální vývoj",
    "Professional development",
    "Git, GitHub, testy, ladění, refaktoring a dokumentace.",
    "Git, GitHub, testing, debugging, refactoring and documentation."
  ],
  [
    "04",
    "Databáze, API a backend",
    "Databases, APIs and backend",
    "SQL, transakce, HTTP, REST, autentizace a validace.",
    "SQL, transactions, HTTP, REST, authentication and validation."
  ],
  [
    "05",
    "Vývoj webu",
    "Web development",
    "HTML, CSS, JavaScript, TypeScript, přístupnost a full-stack.",
    "HTML, CSS, JavaScript, TypeScript, accessibility and full-stack."
  ],
  [
    "06",
    "C#, C++ a Rust",
    "C#, C++ and Rust",
    "Typy, OOP, generika, RAII, vlastnictví paměti a souběžnost.",
    "Types, OOP, generics, RAII, ownership and concurrency."
  ],
  [
    "07",
    "Systémy, sítě a bezpečnost",
    "Systems, networking and security",
    "Procesy, vlákna, paměť, Linux, TCP/IP a obranná bezpečnost.",
    "Processes, threads, memory, Linux, TCP/IP and defensive security."
  ],
  [
    "08",
    "Cloud, DevOps a architektura",
    "Cloud, DevOps and architecture",
    "Kontejnery, CI/CD, infrastruktura jako kód, observabilita a spolehlivost.",
    "Containers, CI/CD, infrastructure as code, observability and reliability."
  ],
  [
    "09",
    "AI a strojové učení",
    "AI and machine learning",
    "Statistika, lineární algebra, modely, evaluace, neuronové sítě a LLM.",
    "Statistics, linear algebra, models, evaluation, neural networks and LLMs."
  ],
  [
    "10",
    "Pokročilé počítačové vědy",
    "Advanced computer science",
    "Kompilátory, paralelní výpočty, GPU, distribuované systémy a výkonnost.",
    "Compilers, parallel computing, GPUs, distributed systems and performance."
  ]
];
