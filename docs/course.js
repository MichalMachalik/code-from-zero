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
      },
      {
        "id": "00-01-f",
        "type": "choice",
        "prompt": {
          "cs": "Co je příklad hardwaru?",
          "en": "Which is an example of hardware?"
        },
        "answer": 1,
        "hint": {
          "cs": "Hardware je fyzická součást.",
          "en": "Hardware is a physical component."
        },
        "why": {
          "cs": "Procesor vykonává instrukce.",
          "en": "The processor executes instructions."
        },
        "options": [
          {
            "cs": "Prohlížeč",
            "en": "Browser"
          },
          {
            "cs": "Procesor",
            "en": "Processor"
          },
          {
            "cs": "Textový soubor",
            "en": "Text file"
          }
        ]
      },
      {
        "id": "00-01-g",
        "type": "choice",
        "prompt": {
          "cs": "Co znamená rozložit problém?",
          "en": "What does decomposing a problem mean?"
        },
        "answer": 0,
        "hint": {
          "cs": "Představ si recept po jednotlivých krocích.",
          "en": "Think of a recipe in individual steps."
        },
        "why": {
          "cs": "Menší úkoly se snáze řeší a testují.",
          "en": "Smaller tasks are easier to solve and test."
        },
        "options": [
          {
            "cs": "Rozdělit jej na menší úkoly.",
            "en": "Divide it into smaller tasks."
          },
          {
            "cs": "Odstranit všechny vstupy.",
            "en": "Remove all inputs."
          },
          {
            "cs": "Napsat náhodné příkazy.",
            "en": "Write random instructions."
          }
        ]
      },
      {
        "id": "00-01-h",
        "type": "predict",
        "prompt": {
          "cs": "Proveď kroky shora dolů. Jaký je výstup?",
          "en": "Follow the steps from top to bottom. What is the output?"
        },
        "answer": "7",
        "hint": {
          "cs": "Přičti tři ke čtyřem.",
          "en": "Add three to four."
        },
        "why": {
          "cs": "points se změní na 7.",
          "en": "points becomes 7."
        },
        "code": "points = 4\npoints = points + 3\nOUTPUT points"
      },
      {
        "id": "00-01-i",
        "type": "choice",
        "prompt": {
          "cs": "Jaký algoritmus vypočítá zůstatek po výdaji?",
          "en": "Which algorithm calculates a balance after an expense?"
        },
        "answer": 2,
        "hint": {
          "cs": "Nejdřív potřebuješ vstupy.",
          "en": "You need the inputs first."
        },
        "why": {
          "cs": "Pořadí kroků je důležité.",
          "en": "The order of steps matters."
        },
        "options": [
          {
            "cs": "Nejprve odečti, potom načti vstupy.",
            "en": "Subtract first, then read the inputs."
          },
          {
            "cs": "Vždy vypiš nulu.",
            "en": "Always display zero."
          },
          {
            "cs": "Načti zůstatek a výdaj, odečti výdaj a vypiš zůstatek.",
            "en": "Read balance and expense, subtract expense, display balance."
          }
        ]
      },
      {
        "id": "00-01-j",
        "type": "predict",
        "prompt": {
          "cs": "Kolik zbývá?",
          "en": "How much remains?"
        },
        "answer": "65",
        "hint": {
          "cs": "Odečti 35 od 100.",
          "en": "Subtract 35 from 100."
        },
        "why": {
          "cs": "Výstup je 65.",
          "en": "The output is 65."
        },
        "code": "balance = 100\nexpense = 35\nOUTPUT balance - expense"
      },
      {
        "id": "00-01-k",
        "type": "choice",
        "prompt": {
          "cs": "Program počítá cenu tří kusů. Který test je správný?",
          "en": "A program calculates the price of three items. Which test is correct?"
        },
        "answer": 1,
        "hint": {
          "cs": "Vynásob cenu počtem kusů.",
          "en": "Multiply the price by the quantity."
        },
        "why": {
          "cs": "Známý vstup 10 má očekávaný výstup 30.",
          "en": "Known input 10 has expected output 30."
        },
        "options": [
          {
            "cs": "Cena 10 → výsledek 10",
            "en": "Price 10 → result 10"
          },
          {
            "cs": "Cena 10 → výsledek 30",
            "en": "Price 10 → result 30"
          },
          {
            "cs": "Cena 10 → výsledek 3",
            "en": "Price 10 → result 3"
          }
        ]
      },
      {
        "id": "00-01-l",
        "type": "choice",
        "prompt": {
          "cs": "Program má vypočítat 2 + 3, ale vrací 6. Co uděláš?",
          "en": "A program should calculate 2 + 3 but returns 6. What do you do?"
        },
        "answer": 0,
        "hint": {
          "cs": "Chybu neopravíš změnou správného očekávání.",
          "en": "Changing a correct expectation does not fix a bug."
        },
        "why": {
          "cs": "Ladění zahrnuje ověření opravy.",
          "en": "Debugging includes verifying the fix."
        },
        "options": [
          {
            "cs": "Najdu příčinu, opravím ji a otestuji.",
            "en": "Find the cause, fix it and test."
          },
          {
            "cs": "Změním očekávaný výsledek na 6.",
            "en": "Change the expected result to 6."
          },
          {
            "cs": "Přestanu testovat.",
            "en": "Stop testing."
          }
        ]
      }
    ],
    "notes": {
      "cs": [
        "Program je soubor instrukcí. Hardware je fyzická část počítače, například procesor; software tvoří programy a data.",
        "Algoritmus je přesný postup řešení problému. Pseudokód popisuje logiku bez syntaxe konkrétního jazyka. Příkazy se běžně vykonávají shora dolů.",
        "Kalkulačka přijme vstupy, zpracuje je a zobrazí výstup. Velký problém rozděl na menší kroky.",
        "Testovací případ má vstup a očekávaný výstup. Pokud program vrací něco jiného, hledej příčinu, oprav ji a znovu testuj."
      ],
      "en": [
        "A program is a set of instructions. Hardware is the physical part of a computer, such as a processor; software consists of programs and data.",
        "An algorithm is a precise procedure for solving a problem. Pseudocode describes logic without language-specific syntax. Statements normally execute from top to bottom.",
        "A calculator takes inputs, processes them and displays an output. Break large problems into smaller steps.",
        "A test case has an input and expected output. If a program returns something else, find the cause, fix it and test again."
      ],
      "example": "a = 2\nb = 3\nOUTPUT a + b  → 5"
    }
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
        },
        "solution": "print(\"Python\")"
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
        },
        "solution": "print(6 * 7)"
      },
      {
        "id": "01-01-g",
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše pouze na druhém řádku výstupu?",
          "en": "What is printed on the second line of output only?"
        },
        "answer": "B",
        "hint": {
          "cs": "Každé běžné volání print() zakončí výstup novým řádkem. Otázka se ptá jen na druhý řádek.",
          "en": "Each ordinary print() call ends its output with a newline. The question asks only for the second line."
        },
        "why": {
          "cs": "První print() vypíše A na první řádek. Druhý print() vypíše B na druhý řádek.",
          "en": "The first print() displays A on line one. The second print() displays B on line two."
        },
        "code": "print(\"A\")\nprint(\"B\")"
      },
      {
        "id": "01-01-h",
        "type": "choice",
        "prompt": {
          "cs": "Který řádek je komentář?",
          "en": "Which line is a comment?"
        },
        "answer": 2,
        "hint": {
          "cs": "Komentář začíná #.",
          "en": "A comment begins with #."
        },
        "why": {
          "cs": "Python komentář ignoruje.",
          "en": "Python ignores comments."
        },
        "options": [
          {
            "cs": "print(5)",
            "en": "print(5)"
          },
          {
            "cs": "\"hello\"",
            "en": "\"hello\""
          },
          {
            "cs": "# hello",
            "en": "# hello"
          }
        ]
      },
      {
        "id": "01-01-i",
        "type": "fill",
        "prompt": {
          "cs": "Doplň chybějící závorku.",
          "en": "Fill in the missing parenthesis."
        },
        "answer": ")",
        "hint": {
          "cs": "Volání funkce má dvě závorky.",
          "en": "A function call has opening and closing parentheses."
        },
        "why": {
          "cs": "Závorka ) ukončí volání.",
          "en": "The ) closes the call."
        },
        "code": "print(\"Hello\"____"
      },
      {
        "id": "01-01-j",
        "type": "predict",
        "prompt": {
          "cs": "Co Python vypíše?",
          "en": "What does Python print?"
        },
        "answer": "42",
        "hint": {
          "cs": "Uvozovky znamenají text.",
          "en": "Quotes indicate text."
        },
        "why": {
          "cs": "+ spojí řetězce.",
          "en": "+ joins strings."
        },
        "code": "print(\"4\" + \"2\")"
      },
      {
        "id": "01-01-k",
        "type": "code",
        "prompt": {
          "cs": "Vypiš na dva samostatné řádky text Hello a číslo 10.",
          "en": "Print Hello and the number 10 on separate lines."
        },
        "answer": "Hello\n10",
        "hint": {
          "cs": "Použij dvě volání print().",
          "en": "Use two print() calls."
        },
        "why": {
          "cs": "Program vypíše řádky ve správném pořadí.",
          "en": "The program prints lines in the correct order."
        },
        "starter": "",
        "code": "",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {},
              "expected": "Hello\n10"
            }
          ]
        },
        "solution": "print(\"Hello\")\nprint(10)"
      },
      {
        "id": "01-01-l",
        "type": "code",
        "prompt": {
          "cs": "Oprav chybějící závorku, aby program vypsal Hello.",
          "en": "Fix the missing parenthesis so the program prints Hello."
        },
        "answer": "Hello",
        "hint": {
          "cs": "Uzavři volání print().",
          "en": "Close the print() call."
        },
        "why": {
          "cs": "Uzavřené závorky odstraní syntaktickou chybu.",
          "en": "Closing the parentheses fixes the syntax error."
        },
        "starter": "print(\"Hello\"",
        "code": "",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {},
              "expected": "Hello"
            }
          ]
        },
        "solution": "print(\"Hello\")"
      }
    ],
    "notes": {
      "cs": [
        "Python je programovací jazyk. Funkce print() vypisuje hodnoty. Uvozovky označují text; čísla bez uvozovek lze počítat.",
        "Příkazy na samostatných řádcích se vykonávají postupně. # zahajuje komentář, který Python ignoruje. Každé běžné volání print() zakončí výstup novým řádkem.",
        "+ sčítá čísla nebo spojuje text. * násobí čísla. Výrazy uvnitř print() se vyhodnotí před výpisem. Závorky a uvozovky musí být uzavřené."
      ],
      "en": [
        "Python is a programming language. The print() function displays values. Quotes delimit text; unquoted numbers can be calculated.",
        "Statements on separate lines execute in order. # begins a comment that Python ignores. By default, every print() call ends its output with a newline.",
        "+ adds numbers or joins text. * multiplies numbers. Expressions inside print() are evaluated before printing. Parentheses and quotes must be closed."
      ],
      "example": "print(\"A\")\nprint(\"B\")\n# Output:\n# A\n# B"
    }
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
        },
        "solution": "price = 20\nprint(price * 3)"
      },
      {
        "id": "01-02-f",
        "type": "choice",
        "prompt": {
          "cs": "Který název proměnné je platný?",
          "en": "Which variable name is valid?"
        },
        "answer": 1,
        "hint": {
          "cs": "Jméno nesmí začínat číslicí; pomlčka je operátor.",
          "en": "A name cannot begin with a digit; a hyphen is an operator."
        },
        "why": {
          "cs": "Podtržítko je povolené.",
          "en": "An underscore is allowed."
        },
        "options": [
          {
            "cs": "2price",
            "en": "2price"
          },
          {
            "cs": "item_price",
            "en": "item_price"
          },
          {
            "cs": "item-price",
            "en": "item-price"
          }
        ]
      },
      {
        "id": "01-02-g",
        "type": "predict",
        "prompt": {
          "cs": "Co program vypíše?",
          "en": "What does the program print?"
        },
        "answer": "3",
        "hint": {
          "cs": "b dostane původní hodnotu a.",
          "en": "b receives the original value of a."
        },
        "why": {
          "cs": "Pozdější přiřazení a nezmění b v tomto příkladu.",
          "en": "Later assignment to a does not change b in this example."
        },
        "code": "a = 3\nb = a\na = 8\nprint(b)"
      },
      {
        "id": "01-02-h",
        "type": "fill",
        "prompt": {
          "cs": "Doplň jméno proměnné pro výpis 12.",
          "en": "Fill in the variable name to print 12."
        },
        "answer": "total",
        "hint": {
          "cs": "Použij jméno bez uvozovek.",
          "en": "Use the name without quotes."
        },
        "why": {
          "cs": "print(total) vypíše hodnotu total.",
          "en": "print(total) displays the value of total."
        },
        "code": "total = 12\nprint(____)"
      },
      {
        "id": "01-02-i",
        "type": "predict",
        "prompt": {
          "cs": "Co program vypíše?",
          "en": "What does the program print?"
        },
        "answer": "12",
        "hint": {
          "cs": "Nejdřív přičti 1, potom násob.",
          "en": "Add 1 first, then multiply."
        },
        "why": {
          "cs": "Po zvýšení na 6 se x vynásobí dvěma.",
          "en": "After increasing to 6, x is doubled."
        },
        "code": "x = 5\nx = x + 1\nx = x * 2\nprint(x)"
      },
      {
        "id": "01-02-j",
        "type": "code",
        "prompt": {
          "cs": "Sečti připravené a a b pomocí + a vypiš výsledek.",
          "en": "Add the provided a and b using + and print the result."
        },
        "answer": "13",
        "hint": {
          "cs": "print(a + b)",
          "en": "print(a + b)"
        },
        "why": {
          "cs": "Výpočet funguje pro různé vstupy.",
          "en": "The calculation works for different inputs."
        },
        "starter": "",
        "code": "a = 4\nb = 9",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Add",
              "label": "+"
            },
            {
              "load": "a",
              "label": "a"
            },
            {
              "load": "b",
              "label": "b"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "a": 4,
                "b": 9
              },
              "expected": "13"
            },
            {
              "inputs": {
                "a": 11,
                "b": 3
              },
              "expected": "14"
            },
            {
              "inputs": {
                "a": -3,
                "b": 5
              },
              "expected": "2"
            }
          ]
        },
        "solution": "print(a + b)"
      },
      {
        "id": "01-02-k",
        "type": "code",
        "prompt": {
          "cs": "Zvyš připravené score o 5 pomocí +, ulož novou hodnotu do score a vypiš ji.",
          "en": "Increase score by 5 using +, assign the new value to score and print it."
        },
        "answer": "15",
        "hint": {
          "cs": "score = score + 5, potom print(score).",
          "en": "score = score + 5, then print(score)."
        },
        "why": {
          "cs": "Výpočet používá aktuální hodnotu score.",
          "en": "The calculation uses the current value of score."
        },
        "starter": "",
        "code": "score = 10",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Add",
              "label": "+"
            },
            {
              "load": "score",
              "label": "score"
            },
            {
              "store": "score",
              "label": "score = …"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "score": 10
              },
              "expected": "15",
              "state": {
                "score": 15
              }
            },
            {
              "inputs": {
                "score": 0
              },
              "expected": "5",
              "state": {
                "score": 5
              }
            },
            {
              "inputs": {
                "score": 32
              },
              "expected": "37",
              "state": {
                "score": 37
              }
            }
          ]
        },
        "solution": "score = score + 5\nprint(score)"
      },
      {
        "id": "01-02-l",
        "type": "code",
        "prompt": {
          "cs": "Vynásob price a quantity, ulož výsledek do total a vypiš total.",
          "en": "Multiply price and quantity, store the result in total and print total."
        },
        "answer": "80",
        "hint": {
          "cs": "total = price * quantity",
          "en": "total = price * quantity"
        },
        "why": {
          "cs": "total pojmenovává výsledek výpočtu.",
          "en": "total names the calculation result."
        },
        "starter": "",
        "code": "price = 20\nquantity = 4",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Mult",
              "label": "*"
            },
            {
              "load": "price",
              "label": "price"
            },
            {
              "load": "quantity",
              "label": "quantity"
            },
            {
              "store": "total",
              "label": "total = …"
            },
            {
              "load": "total",
              "label": "total"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "price": 20,
                "quantity": 4
              },
              "expected": "80",
              "state": {
                "total": 80
              }
            },
            {
              "inputs": {
                "price": 9,
                "quantity": 3
              },
              "expected": "27",
              "state": {
                "total": 27
              }
            },
            {
              "inputs": {
                "price": 2,
                "quantity": 0
              },
              "expected": "0",
              "state": {
                "total": 0
              }
            }
          ]
        },
        "solution": "total = price * quantity\nprint(total)"
      }
    ],
    "notes": {
      "cs": [
        "Přiřazení = spojí jméno proměnné s hodnotou. == testuje rovnost. Jména rozlišují malá a velká písmena.",
        "Python nejdříve vyhodnotí pravou stranu přiřazení a pak přiřadí výsledek jménu vlevo. Hodnotu můžeš později změnit.",
        "Používej výstižná jména: price, quantity, total. Výpočet s proměnnými může fungovat pro různé vstupy.",
        "Zkrácený zápis score += 5 je zde ekvivalentní score = score + 5."
      ],
      "en": [
        "Assignment = associates a variable name with a value. == tests equality. Names are case-sensitive.",
        "Python evaluates the right-hand side of an assignment first, then binds the result to the name on the left. You can change the value later.",
        "Use descriptive names: price, quantity, total. Calculations with variables can work for different inputs.",
        "For numbers, score += 5 is shorthand for score = score + 5."
      ],
      "example": "points = 4\npoints = points + 2\nprint(points)  # 6"
    }
  },
  {
    "id": "01-03",
    "title": {
      "cs": "Čísla a operátory",
      "en": "Numbers and operators"
    },
    "desc": {
      "cs": "Dělení, zbytek a pořadí operací.",
      "en": "Division, remainder and order of operations."
    },
    "notes": {
      "cs": [
        "Python používá +, -, *, / pro základní výpočty. / vrací float; // vrací podíl zaokrouhlený dolů, % zbytek a ** mocninu.",
        "Násobení a dělení mají přednost před sčítáním. Závorky mění pořadí."
      ],
      "en": [
        "Python uses +, -, *, / for basic calculations. / returns a float; // floors the quotient, % returns the remainder and ** exponentiates.",
        "Multiplication and division precede addition. Parentheses change the order."
      ],
      "example": "print(17 // 5)  # 3\nprint(17 % 5)   # 2\nprint((2 + 3) * 4)  # 20"
    },
    "questions": [
      {
        "id": "01-03-a",
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "answer": "14",
        "hint": {
          "cs": "Nejdřív násob.",
          "en": "Multiply first."
        },
        "why": {
          "cs": "12 + 2 = 14.",
          "en": "12 + 2 = 14."
        },
        "code": "print(2 + 3 * 4)"
      },
      {
        "id": "01-03-b",
        "type": "predict",
        "prompt": {
          "cs": "Co změní závorky? Napiš výstup.",
          "en": "What do parentheses change? Enter the output."
        },
        "answer": "20",
        "hint": {
          "cs": "Nejdřív závorky.",
          "en": "Evaluate parentheses first."
        },
        "why": {
          "cs": "5 * 4 = 20.",
          "en": "5 * 4 = 20."
        },
        "code": "print((2 + 3) * 4)"
      },
      {
        "id": "01-03-c",
        "type": "choice",
        "prompt": {
          "cs": "Který operátor vrací zbytek po dělení?",
          "en": "Which operator returns the remainder?"
        },
        "answer": 1,
        "hint": {
          "cs": "17 děleno 5 má zbytek 2.",
          "en": "17 divided by 5 has remainder 2."
        },
        "why": {
          "cs": "% se nazývá modulo.",
          "en": "% is called modulo."
        },
        "options": [
          {
            "cs": "/",
            "en": "/"
          },
          {
            "cs": "%",
            "en": "%"
          },
          {
            "cs": "**",
            "en": "**"
          }
        ]
      },
      {
        "id": "01-03-d",
        "type": "predict",
        "prompt": {
          "cs": "Jaký je výstup?",
          "en": "What is the output?"
        },
        "answer": "4",
        "hint": {
          "cs": "Zaokrouhli podíl dolů.",
          "en": "Round the quotient down."
        },
        "why": {
          "cs": "19 // 4 = 4.",
          "en": "19 // 4 = 4."
        },
        "code": "print(19 // 4)"
      },
      {
        "id": "01-03-e",
        "type": "fill",
        "prompt": {
          "cs": "Doplň operátor mocniny pro výsledek 25.",
          "en": "Fill in the exponentiation operator to obtain 25."
        },
        "answer": "**",
        "hint": {
          "cs": "Dvě hvězdičky.",
          "en": "Two asterisks."
        },
        "why": {
          "cs": "5 ** 2 je pět na druhou.",
          "en": "5 ** 2 means five squared."
        },
        "code": "print(5 ____ 2)"
      },
      {
        "id": "01-03-f",
        "type": "code",
        "prompt": {
          "cs": "Vypiš zbytek po dělení n číslem 3. Použij %.",
          "en": "Print the remainder of n divided by 3. Use %."
        },
        "answer": "2",
        "hint": {
          "cs": "print(n % 3)",
          "en": "print(n % 3)"
        },
        "why": {
          "cs": "Modulo vrací zbytek.",
          "en": "Modulo returns the remainder."
        },
        "starter": "",
        "code": "n = 17",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Mod",
              "label": "%"
            },
            {
              "load": "n",
              "label": "n"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "n": 17
              },
              "expected": "2"
            },
            {
              "inputs": {
                "n": 12
              },
              "expected": "0"
            },
            {
              "inputs": {
                "n": 25
              },
              "expected": "1"
            }
          ]
        },
        "solution": "print(n % 3)"
      },
      {
        "id": "01-03-g",
        "type": "code",
        "prompt": {
          "cs": "Vypiš počet celých skupin po size kusech z count. Použij //.",
          "en": "Print the number of complete groups of size items from count. Use //."
        },
        "answer": "3",
        "hint": {
          "cs": "count // size",
          "en": "count // size"
        },
        "why": {
          "cs": "Neúplné skupiny se nepočítají.",
          "en": "Incomplete groups are not counted."
        },
        "starter": "",
        "code": "count = 17\nsize = 5",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "FloorDiv",
              "label": "//"
            },
            {
              "load": "count",
              "label": "count"
            },
            {
              "load": "size",
              "label": "size"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "count": 17,
                "size": 5
              },
              "expected": "3"
            },
            {
              "inputs": {
                "count": 24,
                "size": 6
              },
              "expected": "4"
            },
            {
              "inputs": {
                "count": 2,
                "size": 5
              },
              "expected": "0"
            }
          ]
        },
        "solution": "print(count // size)"
      },
      {
        "id": "01-03-h",
        "type": "code",
        "prompt": {
          "cs": "Vypiš obsah čtverce ze strany side pomocí **.",
          "en": "Print the area of a square from side using **."
        },
        "answer": "25",
        "hint": {
          "cs": "side ** 2",
          "en": "side ** 2"
        },
        "why": {
          "cs": "Obsah je druhá mocnina strany.",
          "en": "The area is the square of the side."
        },
        "starter": "",
        "code": "side = 5",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Pow",
              "label": "**"
            },
            {
              "load": "side",
              "label": "side"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "side": 5
              },
              "expected": "25"
            },
            {
              "inputs": {
                "side": 8
              },
              "expected": "64"
            },
            {
              "inputs": {
                "side": 1
              },
              "expected": "1"
            }
          ]
        },
        "solution": "print(side ** 2)"
      }
    ]
  },
  {
    "id": "01-04",
    "title": {
      "cs": "Datové typy a převody",
      "en": "Data types and conversions"
    },
    "desc": {
      "cs": "Čísla, text a logické hodnoty.",
      "en": "Numbers, text and Boolean values."
    },
    "notes": {
      "cs": [
        "int je celé číslo, float desetinné číslo (s tečkou), str text a bool logická hodnota True nebo False.",
        "int(\"12\") převede text na celé číslo. float(\"2.5\") převede text na float; str(12) vytvoří text. Neplatný převod může vyvolat ValueError."
      ],
      "en": [
        "int is an integer, float a floating-point number (with a decimal point), str text and bool a Boolean True or False.",
        "int(\"12\") converts text to an integer. float(\"2.5\") converts text to a float; str(12) creates text. Invalid conversion may raise ValueError."
      ],
      "example": "print(int(\"12\") + 3)  # 15\nprint(float(\"2.5\") * 2)  # 5.0\nprint(str(7) + \" apples\")"
    },
    "questions": [
      {
        "id": "01-04-a",
        "type": "choice",
        "prompt": {
          "cs": "Jaký typ má 42?",
          "en": "What type is 42?"
        },
        "answer": 2,
        "hint": {
          "cs": "Číslo je celé.",
          "en": "It is a whole number."
        },
        "why": {
          "cs": "42 je int.",
          "en": "42 is an int."
        },
        "options": [
          {
            "cs": "str",
            "en": "str"
          },
          {
            "cs": "float",
            "en": "float"
          },
          {
            "cs": "int",
            "en": "int"
          }
        ]
      },
      {
        "id": "01-04-b",
        "type": "choice",
        "prompt": {
          "cs": "Jaký typ má \"42\"?",
          "en": "What type is \"42\"?"
        },
        "answer": 0,
        "hint": {
          "cs": "Uvozovky.",
          "en": "Look at the quotes."
        },
        "why": {
          "cs": "Jde o textový řetězec.",
          "en": "It is a string."
        },
        "options": [
          {
            "cs": "str",
            "en": "str"
          },
          {
            "cs": "int",
            "en": "int"
          },
          {
            "cs": "bool",
            "en": "bool"
          }
        ]
      },
      {
        "id": "01-04-c",
        "type": "predict",
        "prompt": {
          "cs": "Co program vypíše?",
          "en": "What does the program print?"
        },
        "answer": "10",
        "hint": {
          "cs": "Převeď text na číslo.",
          "en": "Convert text to a number."
        },
        "why": {
          "cs": "int(\"8\") vrátí číslo 8.",
          "en": "int(\"8\") returns the number 8."
        },
        "code": "print(int(\"8\") + 2)"
      },
      {
        "id": "01-04-d",
        "type": "predict",
        "prompt": {
          "cs": "Co program vypíše?",
          "en": "What does the program print?"
        },
        "answer": "2.5",
        "hint": {
          "cs": "Běžné dělení vrací float.",
          "en": "Regular division returns a float."
        },
        "why": {
          "cs": "5 / 2 = 2.5.",
          "en": "5 / 2 = 2.5."
        },
        "code": "print(5 / 2)"
      },
      {
        "id": "01-04-e",
        "type": "fill",
        "prompt": {
          "cs": "Doplň funkci převodu na celé číslo.",
          "en": "Fill in the integer conversion function."
        },
        "answer": "int",
        "hint": {
          "cs": "Funkce má tři písmena.",
          "en": "The function has three letters."
        },
        "why": {
          "cs": "int převádí vhodný text na celé číslo.",
          "en": "int converts suitable text to an integer."
        },
        "code": "print(____(\"12\") + 1)"
      },
      {
        "id": "01-04-f",
        "type": "code",
        "prompt": {
          "cs": "Převeď text age na celé číslo, přičti 1 a výsledek vypiš.",
          "en": "Convert string age to an integer, add 1 and print the result."
        },
        "answer": "19",
        "hint": {
          "cs": "Nejdřív int(age).",
          "en": "First use int(age)."
        },
        "why": {
          "cs": "Převod umožní sčítání čísel.",
          "en": "Conversion enables numeric addition."
        },
        "starter": "",
        "code": "age = \"18\"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "int",
              "label": "int()"
            },
            {
              "node": "Add",
              "label": "+"
            },
            {
              "load": "age",
              "label": "age"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "age": "18"
              },
              "expected": "19"
            },
            {
              "inputs": {
                "age": "7"
              },
              "expected": "8"
            },
            {
              "inputs": {
                "age": "42"
              },
              "expected": "43"
            }
          ]
        },
        "solution": "print(int(age) + 1)"
      },
      {
        "id": "01-04-g",
        "type": "code",
        "prompt": {
          "cs": "Převeď amount na float, vynásob dvěma a vypiš.",
          "en": "Convert amount to float, multiply by two and print."
        },
        "answer": "5.0",
        "hint": {
          "cs": "float(amount) * 2",
          "en": "float(amount) * 2"
        },
        "why": {
          "cs": "Text se převede na desetinné číslo.",
          "en": "Text becomes a floating-point number."
        },
        "starter": "",
        "code": "amount = \"2.5\"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "float",
              "label": "float()"
            },
            {
              "node": "Mult",
              "label": "*"
            },
            {
              "load": "amount",
              "label": "amount"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "amount": "2.5"
              },
              "expected": "5.0"
            },
            {
              "inputs": {
                "amount": "1.25"
              },
              "expected": "2.5"
            },
            {
              "inputs": {
                "amount": "4.0"
              },
              "expected": "8.0"
            }
          ]
        },
        "solution": "print(float(amount) * 2)"
      },
      {
        "id": "01-04-h",
        "type": "code",
        "prompt": {
          "cs": "Pomocí str() převeď count na text a připoj \" items\" pomocí +. Vypiš výsledek.",
          "en": "Use str() to convert count to text and append \" items\" using +. Print the result."
        },
        "answer": "3 items",
        "hint": {
          "cs": "str(count) + \" items\"",
          "en": "str(count) + \" items\""
        },
        "why": {
          "cs": "Textové hodnoty lze spojovat.",
          "en": "Text values can be concatenated."
        },
        "starter": "",
        "code": "count = 3",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "str",
              "label": "str()"
            },
            {
              "node": "Add",
              "label": "+"
            },
            {
              "load": "count",
              "label": "count"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "count": 3
              },
              "expected": "3 items"
            },
            {
              "inputs": {
                "count": 0
              },
              "expected": "0 items"
            },
            {
              "inputs": {
                "count": 12
              },
              "expected": "12 items"
            }
          ]
        },
        "solution": "print(str(count) + \" items\")"
      }
    ]
  },
  {
    "id": "01-05",
    "title": {
      "cs": "Textové řetězce",
      "en": "Strings"
    },
    "desc": {
      "cs": "Spojování, délka, indexy a úpravy textu.",
      "en": "Concatenation, length, indexing and text operations."
    },
    "notes": {
      "cs": [
        "Řetězec je posloupnost znaků. + spojuje řetězce; len(text) vrací délku. text[0] je první znak, text[-1] poslední (u neprázdného textu).",
        "text.upper(), text.lower() a text.strip() vracejí upravený text. Původní řetězec samy nezmění."
      ],
      "en": [
        "A string is a sequence of characters. + concatenates strings; len(text) returns the length. text[0] is the first character, text[-1] the last (for non-empty text).",
        "text.upper(), text.lower() and text.strip() return modified text. They do not change the original string."
      ],
      "example": "word = \"Python\"\nprint(len(word))  # 6\nprint(word[0])  # P\nprint(word.upper())"
    },
    "questions": [
      {
        "id": "01-05-a",
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "answer": "Hi!",
        "hint": {
          "cs": "Žádná mezera se automaticky nepřidá.",
          "en": "No space is added automatically."
        },
        "why": {
          "cs": "Řetězce se spojí.",
          "en": "The strings are joined."
        },
        "code": "print(\"Hi\" + \"!\")"
      },
      {
        "id": "01-05-b",
        "type": "predict",
        "prompt": {
          "cs": "Co tento program vypíše?",
          "en": "What does this program print?"
        },
        "answer": "4",
        "hint": {
          "cs": "Spočítej znaky.",
          "en": "Count the characters."
        },
        "why": {
          "cs": "code má čtyři znaky.",
          "en": "code has four characters."
        },
        "code": "print(len(\"code\"))"
      },
      {
        "id": "01-05-c",
        "type": "predict",
        "prompt": {
          "cs": "Jaký znak se vypíše?",
          "en": "Which character is printed?"
        },
        "answer": "P",
        "hint": {
          "cs": "Index začíná nulou.",
          "en": "Indexing starts at zero."
        },
        "why": {
          "cs": "První znak je P.",
          "en": "The first character is P."
        },
        "code": "print(\"Python\"[0])"
      },
      {
        "id": "01-05-d",
        "type": "choice",
        "prompt": {
          "cs": "Co vrací text.upper()?",
          "en": "What does text.upper() return?"
        },
        "answer": 0,
        "hint": {
          "cs": "Upper znamená velká písmena.",
          "en": "Upper means uppercase."
        },
        "why": {
          "cs": "Metoda vrací nový řetězec.",
          "en": "The method returns a new string."
        },
        "options": [
          {
            "cs": "Text s velkými písmeny.",
            "en": "Uppercase text."
          },
          {
            "cs": "Počet znaků.",
            "en": "Character count."
          },
          {
            "cs": "První znak.",
            "en": "First character."
          }
        ]
      },
      {
        "id": "01-05-e",
        "type": "fill",
        "prompt": {
          "cs": "Doplň index posledního znaku neprázdného textu.",
          "en": "Fill in the index of the last character of a non-empty string."
        },
        "answer": "-1",
        "hint": {
          "cs": "Počítej od konce.",
          "en": "Count from the end."
        },
        "why": {
          "cs": "Index -1 znamená poslední znak.",
          "en": "Index -1 selects the last character."
        },
        "code": "print(word[____])"
      },
      {
        "id": "01-05-f",
        "type": "code",
        "prompt": {
          "cs": "Vypiš délku word pomocí len().",
          "en": "Print the length of word using len()."
        },
        "answer": "6",
        "hint": {
          "cs": "print(len(word))",
          "en": "print(len(word))"
        },
        "why": {
          "cs": "Počítají se i mezery.",
          "en": "Spaces count too."
        },
        "starter": "",
        "code": "word = \"Python\"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "len",
              "label": "len()"
            },
            {
              "load": "word",
              "label": "word"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "word": "Python"
              },
              "expected": "6"
            },
            {
              "inputs": {
                "word": ""
              },
              "expected": "0"
            },
            {
              "inputs": {
                "word": "Hello world"
              },
              "expected": "11"
            }
          ]
        },
        "solution": "print(len(word))"
      },
      {
        "id": "01-05-g",
        "type": "code",
        "prompt": {
          "cs": "Vypiš první znak neprázdného word pomocí indexování.",
          "en": "Print the first character of non-empty word using indexing."
        },
        "answer": "P",
        "hint": {
          "cs": "word[0]",
          "en": "word[0]"
        },
        "why": {
          "cs": "Index 0 vybírá první znak.",
          "en": "Index 0 selects the first character."
        },
        "starter": "",
        "code": "word = \"Python\"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Subscript",
              "label": "[0]"
            },
            {
              "load": "word",
              "label": "word"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "word": "Python"
              },
              "expected": "P"
            },
            {
              "inputs": {
                "word": "code"
              },
              "expected": "c"
            },
            {
              "inputs": {
                "word": "A"
              },
              "expected": "A"
            }
          ]
        },
        "solution": "print(word[0])"
      },
      {
        "id": "01-05-h",
        "type": "code",
        "prompt": {
          "cs": "Odstraň krajní mezery z name pomocí strip() a vypiš.",
          "en": "Remove surrounding whitespace from name using strip() and print."
        },
        "answer": "Ada",
        "hint": {
          "cs": "print(name.strip())",
          "en": "print(name.strip())"
        },
        "why": {
          "cs": "strip() odstraní bílé znaky na okrajích.",
          "en": "strip() removes whitespace at both ends."
        },
        "starter": "",
        "code": "name = \"  Ada  \"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "method": "strip",
              "label": ".strip()"
            },
            {
              "load": "name",
              "label": "name"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "name": "  Ada  "
              },
              "expected": "Ada"
            },
            {
              "inputs": {
                "name": " Bob"
              },
              "expected": "Bob"
            },
            {
              "inputs": {
                "name": "Alice "
              },
              "expected": "Alice"
            }
          ]
        },
        "solution": "print(name.strip())"
      }
    ]
  },
  {
    "id": "01-06",
    "title": {
      "cs": "Porovnávání a logika",
      "en": "Comparisons and logic"
    },
    "desc": {
      "cs": "Pravda, nepravda a kombinace podmínek.",
      "en": "True, false and combining conditions."
    },
    "notes": {
      "cs": [
        "Porovnání ==, !=, <, >, <= a >= vracejí True nebo False. = přiřazuje, == porovnává.",
        "U logických podmínek and vyžaduje obě pravdivé, or alespoň jednu a not hodnotu obrací."
      ],
      "en": [
        "Comparisons ==, !=, <, >, <= and >= return True or False. = assigns; == compares.",
        "For Boolean conditions, and requires both to be true, or at least one, and not reverses the value."
      ],
      "example": "age = 20\nprint(age >= 18)  # True\nprint(age >= 18 and age <= 65)"
    },
    "questions": [
      {
        "id": "01-06-a",
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "answer": "True",
        "hint": {
          "cs": "Porovnej hodnoty.",
          "en": "Compare the values."
        },
        "why": {
          "cs": "Hodnoty jsou stejné.",
          "en": "The values are equal."
        },
        "code": "print(5 == 5)"
      },
      {
        "id": "01-06-b",
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "answer": "False",
        "hint": {
          "cs": "!= znamená není rovno.",
          "en": "!= means not equal."
        },
        "why": {
          "cs": "Pět se rovná pěti.",
          "en": "Five equals five."
        },
        "code": "print(5 != 5)"
      },
      {
        "id": "01-06-c",
        "type": "fill",
        "prompt": {
          "cs": "Doplň operátor: věk je alespoň 18.",
          "en": "Fill in the operator: age is at least 18."
        },
        "answer": ">=",
        "hint": {
          "cs": "Hranice 18 se započítává.",
          "en": "The boundary 18 is included."
        },
        "why": {
          "cs": ">= znamená větší nebo rovno.",
          "en": ">= means greater than or equal to."
        },
        "code": "age ____ 18"
      },
      {
        "id": "01-06-d",
        "type": "choice",
        "prompt": {
          "cs": "Kdy je A and B pravda?",
          "en": "When is A and B true?"
        },
        "answer": 1,
        "hint": {
          "cs": "and vyžaduje obě.",
          "en": "and requires both."
        },
        "why": {
          "cs": "Obě hodnoty musí být True.",
          "en": "Both values must be True."
        },
        "options": [
          {
            "cs": "Alespoň jedna podmínka platí.",
            "en": "At least one condition is true."
          },
          {
            "cs": "Obě podmínky platí.",
            "en": "Both conditions are true."
          },
          {
            "cs": "Ani jedna neplatí.",
            "en": "Neither is true."
          }
        ]
      },
      {
        "id": "01-06-e",
        "type": "predict",
        "prompt": {
          "cs": "Co program vypíše?",
          "en": "What does the program print?"
        },
        "answer": "True",
        "hint": {
          "cs": "not obrací hodnotu.",
          "en": "not reverses the value."
        },
        "why": {
          "cs": "Negace False je True.",
          "en": "Negating False gives True."
        },
        "code": "print(not False)"
      },
      {
        "id": "01-06-f",
        "type": "code",
        "prompt": {
          "cs": "Vypiš, zda je age alespoň 18. Použij >=.",
          "en": "Print whether age is at least 18. Use >=."
        },
        "answer": "True",
        "hint": {
          "cs": "print(age >= 18)",
          "en": "print(age >= 18)"
        },
        "why": {
          "cs": "Porovnání vrací bool.",
          "en": "A comparison returns a Boolean."
        },
        "starter": "",
        "code": "age = 18",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "GtE",
              "label": ">="
            },
            {
              "load": "age",
              "label": "age"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "age": 18
              },
              "expected": "True"
            },
            {
              "inputs": {
                "age": 17
              },
              "expected": "False"
            },
            {
              "inputs": {
                "age": 30
              },
              "expected": "True"
            }
          ]
        },
        "solution": "print(age >= 18)"
      },
      {
        "id": "01-06-g",
        "type": "code",
        "prompt": {
          "cs": "Vypiš, zda je n od 1 do 10 včetně. Použij and.",
          "en": "Print whether n is between 1 and 10 inclusive. Use and."
        },
        "answer": "True",
        "hint": {
          "cs": "n >= 1 and n <= 10",
          "en": "n >= 1 and n <= 10"
        },
        "why": {
          "cs": "Obě hranice musí platit současně.",
          "en": "Both bounds must hold."
        },
        "starter": "",
        "code": "n = 1",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "And",
              "label": "and"
            },
            {
              "load": "n",
              "label": "n"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "n": 1
              },
              "expected": "True"
            },
            {
              "inputs": {
                "n": 10
              },
              "expected": "True"
            },
            {
              "inputs": {
                "n": 0
              },
              "expected": "False"
            },
            {
              "inputs": {
                "n": 11
              },
              "expected": "False"
            }
          ]
        },
        "solution": "print(n >= 1 and n <= 10)"
      },
      {
        "id": "01-06-h",
        "type": "code",
        "prompt": {
          "cs": "Vypiš opak hodnoty active. Použij not.",
          "en": "Print the opposite of active. Use not."
        },
        "answer": "False",
        "hint": {
          "cs": "print(not active)",
          "en": "print(not active)"
        },
        "why": {
          "cs": "not převrací True a False.",
          "en": "not reverses True and False."
        },
        "starter": "",
        "code": "active = True",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Not",
              "label": "not"
            },
            {
              "load": "active",
              "label": "active"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "active": true
              },
              "expected": "False"
            },
            {
              "inputs": {
                "active": false
              },
              "expected": "True"
            }
          ]
        },
        "solution": "print(not active)"
      }
    ]
  },
  {
    "id": "01-07",
    "title": {
      "cs": "Podmínky if a else",
      "en": "If and else"
    },
    "desc": {
      "cs": "Rozhodování podle vstupů.",
      "en": "Making decisions based on inputs."
    },
    "notes": {
      "cs": [
        "if spustí odsazený blok jen tehdy, když podmínka platí. else se vykoná, pokud neplatí. Za hlavičkou bloku je dvojtečka.",
        "elif přidává další podmínku. Python testuje větve v pořadí a vykoná první vyhovující. Odsazení určuje příslušnost k bloku."
      ],
      "en": [
        "if runs an indented block when its condition is true. else runs when it is false. A block header ends with a colon.",
        "elif adds another condition. Python checks branches in order and runs the first matching branch. Indentation determines block membership."
      ],
      "example": "temperature = 5\nif temperature < 10:\n    print(\"Cold\")\nelse:\n    print(\"Warm\")"
    },
    "questions": [
      {
        "id": "01-07-a",
        "type": "choice",
        "prompt": {
          "cs": "Co určuje blok příkazů v Pythonu?",
          "en": "What determines a block of statements in Python?"
        },
        "answer": 0,
        "hint": {
          "cs": "Všimni si mezer před print().",
          "en": "Notice the spaces before print()."
        },
        "why": {
          "cs": "Odsazení určuje blok.",
          "en": "Indentation determines the block."
        },
        "options": [
          {
            "cs": "Odsazení.",
            "en": "Indentation."
          },
          {
            "cs": "Barva textu.",
            "en": "Text colour."
          },
          {
            "cs": "Délka názvu.",
            "en": "Name length."
          }
        ]
      },
      {
        "id": "01-07-b",
        "type": "fill",
        "prompt": {
          "cs": "Doplň klíčové slovo opačné větve.",
          "en": "Fill in the alternative branch keyword."
        },
        "answer": "else",
        "hint": {
          "cs": "Větev, když if neplatí.",
          "en": "The branch when if is false."
        },
        "why": {
          "cs": "else je alternativní větev.",
          "en": "else is the alternative branch."
        },
        "code": "if ready:\n    print(\"Go\")\n____:\n    print(\"Wait\")"
      },
      {
        "id": "01-07-c",
        "type": "predict",
        "prompt": {
          "cs": "Co program vypíše?",
          "en": "What does the program print?"
        },
        "answer": "B",
        "hint": {
          "cs": "2 > 3 je False.",
          "en": "2 > 3 is False."
        },
        "why": {
          "cs": "Vykoná se else.",
          "en": "The else branch runs."
        },
        "code": "n = 2\nif n > 3:\n    print(\"A\")\nelse:\n    print(\"B\")"
      },
      {
        "id": "01-07-d",
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "answer": "Zero",
        "hint": {
          "cs": "První podmínka neplatí, druhá ano.",
          "en": "The first condition is false, the second is true."
        },
        "why": {
          "cs": "Vykoná se vyhovující elif.",
          "en": "The matching elif branch runs."
        },
        "code": "n = 0\nif n > 0:\n    print(\"Positive\")\nelif n == 0:\n    print(\"Zero\")\nelse:\n    print(\"Negative\")"
      },
      {
        "id": "01-07-e",
        "type": "fill",
        "prompt": {
          "cs": "Doplň znak na konci podmínky.",
          "en": "Fill in the character at the end of the condition."
        },
        "answer": ":",
        "hint": {
          "cs": "Za hlavičkou je dvojtečka.",
          "en": "A header ends with a colon."
        },
        "why": {
          "cs": "Dvojtečka zahajuje blok.",
          "en": "A colon introduces a block."
        },
        "code": "if score > 10____\n    print(\"Win\")"
      },
      {
        "id": "01-07-f",
        "type": "code",
        "prompt": {
          "cs": "Použij if a else: pro age alespoň 18 vypiš Adult, jinak Minor.",
          "en": "Use if and else: print Adult when age is at least 18, otherwise Minor."
        },
        "answer": "Adult",
        "hint": {
          "cs": "Podmínka age >= 18 a dvě větve.",
          "en": "Condition age >= 18 and two branches."
        },
        "why": {
          "cs": "Hranice 18 patří do Adult.",
          "en": "The boundary 18 belongs to Adult."
        },
        "starter": "",
        "code": "age = 18",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "If",
              "label": "if"
            },
            {
              "else": true,
              "label": "else"
            },
            {
              "load": "age",
              "label": "age"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "age": 18
              },
              "expected": "Adult"
            },
            {
              "inputs": {
                "age": 17
              },
              "expected": "Minor"
            },
            {
              "inputs": {
                "age": 42
              },
              "expected": "Adult"
            }
          ]
        },
        "solution": "if age >= 18:\n    print(\"Adult\")\nelse:\n    print(\"Minor\")"
      },
      {
        "id": "01-07-g",
        "type": "code",
        "prompt": {
          "cs": "Použij if a %: pro sudé n vypiš Even, jinak Odd.",
          "en": "Use if and %: print Even when n is even, otherwise Odd."
        },
        "answer": "Even",
        "hint": {
          "cs": "Sudé číslo splňuje n % 2 == 0.",
          "en": "An even number satisfies n % 2 == 0."
        },
        "why": {
          "cs": "Modulo rozhodne o větvi.",
          "en": "Modulo determines the branch."
        },
        "starter": "",
        "code": "n = 4",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "If",
              "label": "if"
            },
            {
              "node": "Mod",
              "label": "%"
            },
            {
              "load": "n",
              "label": "n"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "n": 4
              },
              "expected": "Even"
            },
            {
              "inputs": {
                "n": 7
              },
              "expected": "Odd"
            },
            {
              "inputs": {
                "n": 0
              },
              "expected": "Even"
            },
            {
              "inputs": {
                "n": -3
              },
              "expected": "Odd"
            }
          ]
        },
        "solution": "if n % 2 == 0:\n    print(\"Even\")\nelse:\n    print(\"Odd\")"
      },
      {
        "id": "01-07-h",
        "type": "code",
        "prompt": {
          "cs": "Použij if a elif k určení znaménka n. Vypiš Positive, Zero nebo Negative.",
          "en": "Use if and elif to classify n. Print Positive, Zero or Negative."
        },
        "answer": "Positive",
        "hint": {
          "cs": "n > 0, potom n == 0, nakonec else.",
          "en": "n > 0, then n == 0, finally else."
        },
        "why": {
          "cs": "Tři větve pokrývají všechna znaménka.",
          "en": "Three branches cover all signs."
        },
        "starter": "",
        "code": "n = 9",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "If",
              "label": "if"
            },
            {
              "elif": true,
              "label": "elif"
            },
            {
              "load": "n",
              "label": "n"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "n": 9
              },
              "expected": "Positive"
            },
            {
              "inputs": {
                "n": 0
              },
              "expected": "Zero"
            },
            {
              "inputs": {
                "n": -4
              },
              "expected": "Negative"
            }
          ]
        },
        "solution": "if n > 0:\n    print(\"Positive\")\nelif n == 0:\n    print(\"Zero\")\nelse:\n    print(\"Negative\")"
      }
    ]
  },
  {
    "id": "01-08",
    "title": {
      "cs": "Cyklus for",
      "en": "For loops"
    },
    "desc": {
      "cs": "Opakování příkazů pomocí range().",
      "en": "Repeating statements with range()."
    },
    "notes": {
      "cs": [
        "for prochází hodnoty jednu po druhé. range(n) poskytuje čísla 0 až n-1; range(1, n+1) čísla 1 až n. Pravá hranice se nezapočítává.",
        "Proměnná cyklu se při každém průchodu mění. Součet počítej v total, které začíná na 0 a v každém průchodu se zvyšuje.",
        "total += i je zkrácený zápis total = total + i pro tento číselný součet."
      ],
      "en": [
        "for visits values one by one. range(n) gives 0 through n-1; range(1, n+1) gives 1 through n. The right boundary is excluded.",
        "The loop variable changes each iteration. Accumulate a sum in total, starting at 0 and increasing on each pass.",
        "For this numeric sum, total += i is shorthand for total = total + i."
      ],
      "example": "total = 0\nfor i in range(1, 4):\n    total = total + i\nprint(total)  # 6"
    },
    "questions": [
      {
        "id": "01-08-a",
        "type": "predict",
        "prompt": {
          "cs": "Jaké poslední číslo projde range(4)?",
          "en": "What is the last number visited by range(4)?"
        },
        "answer": "3",
        "hint": {
          "cs": "Začíná na 0, končí před 4.",
          "en": "Starts at 0, ends before 4."
        },
        "why": {
          "cs": "Poslední hodnota je 3.",
          "en": "The last value is 3."
        },
        "code": "for i in range(4):\n    print(i)"
      },
      {
        "id": "01-08-b",
        "type": "predict",
        "prompt": {
          "cs": "Kolikrát se vykoná print()?",
          "en": "How many times does print() execute?"
        },
        "answer": "5",
        "hint": {
          "cs": "range(5) obsahuje pět hodnot.",
          "en": "range(5) contains five values."
        },
        "why": {
          "cs": "Cyklus proběhne pětkrát.",
          "en": "The loop runs five times."
        },
        "code": "for i in range(5):\n    print(\"Hi\")"
      },
      {
        "id": "01-08-c",
        "type": "fill",
        "prompt": {
          "cs": "Doplň klíčové slovo.",
          "en": "Fill in the keyword."
        },
        "answer": "for",
        "hint": {
          "cs": "Cyklus přes posloupnost.",
          "en": "A loop over a sequence."
        },
        "why": {
          "cs": "for prochází hodnoty.",
          "en": "for visits values."
        },
        "code": "____ i in range(3):\n    print(i)"
      },
      {
        "id": "01-08-d",
        "type": "choice",
        "prompt": {
          "cs": "Který zápis projde 1, 2, 3?",
          "en": "Which expression visits 1, 2, 3?"
        },
        "answer": 2,
        "hint": {
          "cs": "Konec se nezapočítává.",
          "en": "The end is excluded."
        },
        "why": {
          "cs": "range(1, 4) zahrnuje 1 až 3.",
          "en": "range(1, 4) includes 1 through 3."
        },
        "options": [
          {
            "cs": "range(3)",
            "en": "range(3)"
          },
          {
            "cs": "range(1, 3)",
            "en": "range(1, 3)"
          },
          {
            "cs": "range(1, 4)",
            "en": "range(1, 4)"
          }
        ]
      },
      {
        "id": "01-08-e",
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše po cyklu?",
          "en": "What is printed after the loop?"
        },
        "answer": "6",
        "hint": {
          "cs": "Sečti 1 + 2 + 3.",
          "en": "Add 1 + 2 + 3."
        },
        "why": {
          "cs": "Součet je 6.",
          "en": "The sum is 6."
        },
        "code": "total = 0\nfor i in range(1, 4):\n    total = total + i\nprint(total)"
      },
      {
        "id": "01-08-f",
        "type": "code",
        "prompt": {
          "cs": "Pomocí for a range(n) vypiš čísla 0 až n-1, každé na vlastním řádku.",
          "en": "Use for and range(n) to print numbers 0 through n-1, one per line."
        },
        "answer": "0\n1\n2",
        "hint": {
          "cs": "for i in range(n): a odsazený print(i).",
          "en": "for i in range(n): followed by indented print(i)."
        },
        "why": {
          "cs": "Každý průchod vypíše aktuální i.",
          "en": "Each iteration prints the current i."
        },
        "starter": "",
        "code": "n = 3",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "For",
              "label": "for"
            },
            {
              "call": "range",
              "label": "range()"
            },
            {
              "load": "n",
              "label": "n"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "n": 3
              },
              "expected": "0\n1\n2"
            },
            {
              "inputs": {
                "n": 1
              },
              "expected": "0"
            },
            {
              "inputs": {
                "n": 5
              },
              "expected": "0\n1\n2\n3\n4"
            }
          ]
        },
        "solution": "for i in range(n):\n    print(i)"
      },
      {
        "id": "01-08-g",
        "type": "code",
        "prompt": {
          "cs": "Pomocí for, range() a + sečti celá čísla od 1 do n včetně. Vypiš jen součet.",
          "en": "Use for, range() and + to sum integers 1 through n. Print only the total."
        },
        "answer": "10",
        "hint": {
          "cs": "total = 0; použij range(1, n + 1).",
          "en": "total = 0; use range(1, n + 1)."
        },
        "why": {
          "cs": "Součet se hromadí v total.",
          "en": "The sum accumulates in total."
        },
        "starter": "",
        "code": "n = 4",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "For",
              "label": "for"
            },
            {
              "call": "range",
              "label": "range()"
            },
            {
              "node": "Add",
              "label": "+"
            },
            {
              "load": "n",
              "label": "n"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "n": 4
              },
              "expected": "10"
            },
            {
              "inputs": {
                "n": 1
              },
              "expected": "1"
            },
            {
              "inputs": {
                "n": 0
              },
              "expected": "0"
            },
            {
              "inputs": {
                "n": 6
              },
              "expected": "21"
            }
          ]
        },
        "solution": "total = 0\nfor i in range(1, n + 1):\n    total += i\nprint(total)"
      },
      {
        "id": "01-08-h",
        "type": "code",
        "prompt": {
          "cs": "Pomocí for a * vypiš dvojnásobky čísel 1 až n, každý na vlastním řádku.",
          "en": "Use for and * to print twice each number from 1 through n, one per line."
        },
        "answer": "2\n4\n6",
        "hint": {
          "cs": "Pro i v range(1, n+1) vypiš i * 2.",
          "en": "For i in range(1, n+1), print i * 2."
        },
        "why": {
          "cs": "Cyklus opakuje výpočet pro různé hodnoty.",
          "en": "The loop repeats a calculation for different values."
        },
        "starter": "",
        "code": "n = 3",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "For",
              "label": "for"
            },
            {
              "node": "Mult",
              "label": "*"
            },
            {
              "load": "n",
              "label": "n"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "n": 3
              },
              "expected": "2\n4\n6"
            },
            {
              "inputs": {
                "n": 1
              },
              "expected": "2"
            },
            {
              "inputs": {
                "n": 4
              },
              "expected": "2\n4\n6\n8"
            }
          ]
        },
        "solution": "for i in range(1, n + 1):\n    print(i * 2)"
      }
    ]
  },
  {
    "id": "01-09",
    "title": {
      "cs": "Cyklus while",
      "en": "While loops"
    },
    "desc": {
      "cs": "Opakování řízené podmínkou.",
      "en": "Condition-controlled repetition."
    },
    "notes": {
      "cs": [
        "while opakuje odsazený blok, dokud platí podmínka. Podmínku kontroluje před každým průchodem. Pokud je od začátku nepravdivá, blok neproběhne ani jednou.",
        "Měň hodnotu ovlivňující podmínku, jinak může vzniknout nekonečný cyklus. break ukončí nejbližší cyklus.",
        "U čísel lze použít také n -= 1 místo n = n - 1 a value *= 2 místo value = value * 2."
      ],
      "en": [
        "while repeats an indented block while a condition is true. The condition is checked before each iteration. If false initially, the block never runs.",
        "Change a value affecting the condition; otherwise an infinite loop may occur. break exits the nearest loop.",
        "For numbers, n -= 1 is shorthand for n = n - 1 and value *= 2 for value = value * 2."
      ],
      "example": "n = 3\nwhile n > 0:\n    print(n)\n    n = n - 1"
    },
    "questions": [
      {
        "id": "01-09-a",
        "type": "fill",
        "prompt": {
          "cs": "Doplň klíčové slovo cyklu s podmínkou.",
          "en": "Fill in the condition-controlled loop keyword."
        },
        "answer": "while",
        "hint": {
          "cs": "Dokud podmínka platí.",
          "en": "While the condition is true."
        },
        "why": {
          "cs": "while opakuje blok podle podmínky.",
          "en": "while repeats a block based on a condition."
        },
        "code": "____ n > 0:\n    n = n - 1"
      },
      {
        "id": "01-09-b",
        "type": "predict",
        "prompt": {
          "cs": "Kolikrát proběhne tělo cyklu?",
          "en": "How many times does the loop body execute?"
        },
        "answer": "3",
        "hint": {
          "cs": "Hodnoty jsou 3, 2, 1.",
          "en": "Values are 3, 2, 1."
        },
        "why": {
          "cs": "Při n = 0 se zastaví.",
          "en": "It stops at n = 0."
        },
        "code": "n = 3\nwhile n > 0:\n    n = n - 1"
      },
      {
        "id": "01-09-c",
        "type": "choice",
        "prompt": {
          "cs": "Co je problém while n > 0: print(n), pokud n = 3?",
          "en": "What is wrong with while n > 0: print(n), if n = 3?"
        },
        "answer": 0,
        "hint": {
          "cs": "Změní print(n) hodnotu n?",
          "en": "Does print(n) change n?"
        },
        "why": {
          "cs": "Podmínka zůstává pravdivá.",
          "en": "The condition stays true."
        },
        "options": [
          {
            "cs": "n se nemění, cyklus neskončí.",
            "en": "n never changes, so the loop does not stop."
          },
          {
            "cs": "print ukončí cyklus.",
            "en": "print ends the loop."
          },
          {
            "cs": "Cyklus proběhne jednou.",
            "en": "The loop runs once."
          }
        ]
      },
      {
        "id": "01-09-d",
        "type": "predict",
        "prompt": {
          "cs": "Co program vypíše?",
          "en": "What does the program print?"
        },
        "answer": "3",
        "hint": {
          "cs": "x roste až do 3.",
          "en": "x increases until 3."
        },
        "why": {
          "cs": "Po ukončení je x = 3.",
          "en": "After termination x = 3."
        },
        "code": "x = 0\nwhile x < 3:\n    x = x + 1\nprint(x)"
      },
      {
        "id": "01-09-e",
        "type": "fill",
        "prompt": {
          "cs": "Doplň příkaz pro okamžité ukončení cyklu.",
          "en": "Fill in the statement that exits the loop immediately."
        },
        "answer": "break",
        "hint": {
          "cs": "Začíná b.",
          "en": "Starts with b."
        },
        "why": {
          "cs": "break ukončí nejbližší cyklus.",
          "en": "break exits the nearest loop."
        },
        "code": "while True:\n    ____"
      },
      {
        "id": "01-09-f",
        "type": "code",
        "prompt": {
          "cs": "Použij while a vypiš odpočítávání od n do 1, každé číslo na novém řádku.",
          "en": "Use while to print a countdown from n to 1, one number per line."
        },
        "answer": "3\n2\n1",
        "hint": {
          "cs": "Dokud n > 0, vypiš n a sniž ho o 1.",
          "en": "While n > 0, print n and decrease it by 1."
        },
        "why": {
          "cs": "Změna n zajistí konec cyklu.",
          "en": "Changing n ensures termination."
        },
        "starter": "",
        "code": "n = 3",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "While",
              "label": "while"
            },
            {
              "load": "n",
              "label": "n"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "n": 3
              },
              "expected": "3\n2\n1"
            },
            {
              "inputs": {
                "n": 1
              },
              "expected": "1"
            },
            {
              "inputs": {
                "n": 5
              },
              "expected": "5\n4\n3\n2\n1"
            }
          ]
        },
        "solution": "while n > 0:\n    print(n)\n    n -= 1"
      },
      {
        "id": "01-09-g",
        "type": "code",
        "prompt": {
          "cs": "Použij while a * ke zdvojnásobování value, dokud není alespoň 100. Vypiš konečnou hodnotu. value je kladné celé číslo.",
          "en": "Use while and * to double value until it is at least 100. Print the final value. value is a positive integer."
        },
        "answer": "100",
        "hint": {
          "cs": "Podmínka value < 100; uvnitř value *= 2.",
          "en": "Condition value < 100; inside value *= 2."
        },
        "why": {
          "cs": "Cyklus skončí dosažením nebo překročením hranice.",
          "en": "The loop stops when the threshold is reached or exceeded."
        },
        "starter": "",
        "code": "value = 25",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "While",
              "label": "while"
            },
            {
              "node": "Mult",
              "label": "*"
            },
            {
              "load": "value",
              "label": "value"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "value": 25
              },
              "expected": "100"
            },
            {
              "inputs": {
                "value": 30
              },
              "expected": "120"
            },
            {
              "inputs": {
                "value": 100
              },
              "expected": "100"
            }
          ]
        },
        "solution": "while value < 100:\n    value *= 2\nprint(value)"
      },
      {
        "id": "01-09-h",
        "type": "code",
        "prompt": {
          "cs": "Oprav cyklus, aby vypsal čísla od 1 do připravené hodnoty limit včetně, každé na vlastním řádku, a skončil. Zachovej while.",
          "en": "Fix the loop so it prints 1 through the provided limit, one number per line, and terminates. Keep while."
        },
        "answer": "1\n2\n3",
        "hint": {
          "cs": "Uvnitř cyklu zvyš i o 1.",
          "en": "Inside the loop increase i by 1."
        },
        "why": {
          "cs": "Změna řídicí proměnné zabrání nekonečnému cyklu.",
          "en": "Updating the control variable prevents an infinite loop."
        },
        "starter": "i = 1\nwhile i <= limit:\n    print(i)\n",
        "code": "limit = 3",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "While",
              "label": "while"
            },
            {
              "load": "limit",
              "label": "limit"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "limit": 3
              },
              "expected": "1\n2\n3"
            },
            {
              "inputs": {
                "limit": 1
              },
              "expected": "1"
            },
            {
              "inputs": {
                "limit": 5
              },
              "expected": "1\n2\n3\n4\n5"
            }
          ]
        },
        "solution": "i = 1\nwhile i <= limit:\n    print(i)\n    i += 1"
      }
    ]
  },
  {
    "id": "01-10",
    "title": {
      "cs": "Seznamy",
      "en": "Lists"
    },
    "desc": {
      "cs": "Kolekce hodnot a procházení seznamů.",
      "en": "Collections and iterating over lists."
    },
    "notes": {
      "cs": [
        "Seznam zapisujeme hranatými závorkami, například [10, 20, 30]. Indexování začíná nulou. len(items) vrátí počet prvků.",
        "items.append(value) přidá prvek na konec a mění seznam. for item in items prochází všechny prvky."
      ],
      "en": [
        "A list uses square brackets, for example [10, 20, 30]. Indexing starts at zero. len(items) returns the number of elements.",
        "items.append(value) adds an element at the end and changes the list. for item in items visits every element."
      ],
      "example": "items = [10, 20]\nitems.append(30)\nfor item in items:\n    print(item)"
    },
    "questions": [
      {
        "id": "01-10-a",
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "answer": "8",
        "hint": {
          "cs": "Index 1 znamená druhý prvek.",
          "en": "Index 1 means the second element."
        },
        "why": {
          "cs": "Druhý prvek je 8.",
          "en": "The second element is 8."
        },
        "code": "items = [4, 8, 12]\nprint(items[1])"
      },
      {
        "id": "01-10-b",
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "answer": "3",
        "hint": {
          "cs": "Spočítej prvky.",
          "en": "Count the elements."
        },
        "why": {
          "cs": "Seznam má tři prvky.",
          "en": "The list has three elements."
        },
        "code": "print(len([4, 8, 12]))"
      },
      {
        "id": "01-10-c",
        "type": "fill",
        "prompt": {
          "cs": "Doplň metodu, která přidá prvek na konec.",
          "en": "Fill in the method that adds an item to the end."
        },
        "answer": "append",
        "hint": {
          "cs": "Název znamená připojit.",
          "en": "The name means append."
        },
        "why": {
          "cs": "append() mění seznam.",
          "en": "append() mutates the list."
        },
        "code": "items.____(5)"
      },
      {
        "id": "01-10-d",
        "type": "predict",
        "prompt": {
          "cs": "Jaká bude délka seznamu?",
          "en": "What will the list length be?"
        },
        "answer": "3",
        "hint": {
          "cs": "Přidal se jeden prvek.",
          "en": "One item was added."
        },
        "why": {
          "cs": "Nová délka je 3.",
          "en": "The new length is 3."
        },
        "code": "items = [1, 2]\nitems.append(3)\nprint(len(items))"
      },
      {
        "id": "01-10-e",
        "type": "choice",
        "prompt": {
          "cs": "Který zápis projde všechny prvky items?",
          "en": "Which statement iterates over all elements in items?"
        },
        "answer": 0,
        "hint": {
          "cs": "Použij for s kolekcí.",
          "en": "Use for with a collection."
        },
        "why": {
          "cs": "for navštěvuje jednotlivé prvky.",
          "en": "for visits each element."
        },
        "options": [
          {
            "cs": "for item in items:",
            "en": "for item in items:"
          },
          {
            "cs": "print(items[0])",
            "en": "print(items[0])"
          },
          {
            "cs": "items = []",
            "en": "items = []"
          }
        ]
      },
      {
        "id": "01-10-f",
        "type": "code",
        "prompt": {
          "cs": "Vypiš počet prvků items pomocí len().",
          "en": "Print the number of elements in items using len()."
        },
        "answer": "3",
        "hint": {
          "cs": "print(len(items))",
          "en": "print(len(items))"
        },
        "why": {
          "cs": "Délka funguje i u prázdného seznamu.",
          "en": "Length works for an empty list too."
        },
        "starter": "",
        "code": "items = [1, 2, 3]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "len",
              "label": "len()"
            },
            {
              "load": "items",
              "label": "items"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "items": [
                  1,
                  2,
                  3
                ]
              },
              "expected": "3"
            },
            {
              "inputs": {
                "items": []
              },
              "expected": "0"
            },
            {
              "inputs": {
                "items": [
                  9,
                  7
                ]
              },
              "expected": "2"
            }
          ]
        },
        "solution": "print(len(items))"
      },
      {
        "id": "01-10-g",
        "type": "code",
        "prompt": {
          "cs": "Pomocí append() přidej value do items a vypiš poslední prvek pomocí indexování.",
          "en": "Use append() to add value to items and print the last element using indexing."
        },
        "answer": "9",
        "hint": {
          "cs": "items.append(value), potom print(items[-1]).",
          "en": "items.append(value), then print(items[-1])."
        },
        "why": {
          "cs": "Přidaný prvek je na konci.",
          "en": "The added item is at the end."
        },
        "starter": "",
        "code": "items = [1, 2]\nvalue = 9",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "method": "append",
              "label": ".append()"
            },
            {
              "node": "Subscript",
              "label": "index"
            },
            {
              "load": "items",
              "label": "items"
            },
            {
              "load": "value",
              "label": "value"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "items": [
                  1,
                  2
                ],
                "value": 9
              },
              "expected": "9",
              "state": {
                "items": [
                  1,
                  2,
                  9
                ]
              }
            },
            {
              "inputs": {
                "items": [],
                "value": 5
              },
              "expected": "5",
              "state": {
                "items": [
                  5
                ]
              }
            },
            {
              "inputs": {
                "items": [
                  8
                ],
                "value": 0
              },
              "expected": "0",
              "state": {
                "items": [
                  8,
                  0
                ]
              }
            }
          ]
        },
        "solution": "items.append(value)\nprint(items[-1])"
      },
      {
        "id": "01-10-h",
        "type": "code",
        "prompt": {
          "cs": "Sečti všechny prvky items pomocí for a +. Vypiš jen součet.",
          "en": "Sum all elements in items using for and +. Print only the total."
        },
        "answer": "15",
        "hint": {
          "cs": "Začni total = 0, potom přičti každý item.",
          "en": "Start with total = 0, then add each item."
        },
        "why": {
          "cs": "Cyklus funguje pro různé délky seznamu.",
          "en": "The loop works for lists of different lengths."
        },
        "starter": "",
        "code": "items = [3, 5, 7]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "For",
              "label": "for"
            },
            {
              "node": "Add",
              "label": "+"
            },
            {
              "load": "items",
              "label": "items"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "items": [
                  3,
                  5,
                  7
                ]
              },
              "expected": "15"
            },
            {
              "inputs": {
                "items": []
              },
              "expected": "0"
            },
            {
              "inputs": {
                "items": [
                  -2,
                  4
                ]
              },
              "expected": "2"
            }
          ]
        },
        "solution": "total = 0\nfor item in items:\n    total += item\nprint(total)"
      }
    ]
  },
  {
    "id": "01-11",
    "title": {
      "cs": "Funkce",
      "en": "Functions"
    },
    "desc": {
      "cs": "Parametry a návratové hodnoty.",
      "en": "Parameters and return values."
    },
    "notes": {
      "cs": [
        "def vytváří funkci. Parametry jsou jména vstupních hodnot, argumenty jsou hodnoty předané při volání. Tělo je odsazené.",
        "return ukončí funkci a vrátí hodnotu volajícímu. print pouze zobrazí hodnotu; není totéž jako return. Funkci lze volat opakovaně."
      ],
      "en": [
        "def defines a function. Parameters are names for input values, arguments are values passed when calling it. The body is indented.",
        "return exits a function and gives a value back to the caller. print displays a value; it is not the same as return. A function can be called repeatedly."
      ],
      "example": "def double(x):\n    return x * 2\n\nprint(double(4))  # 8"
    },
    "questions": [
      {
        "id": "01-11-a",
        "type": "fill",
        "prompt": {
          "cs": "Doplň klíčové slovo pro definici funkce.",
          "en": "Fill in the function definition keyword."
        },
        "answer": "def",
        "hint": {
          "cs": "Začíná d.",
          "en": "Starts with d."
        },
        "why": {
          "cs": "def zahajuje definici.",
          "en": "def starts a definition."
        },
        "code": "____ greet():\n    print(\"Hello\")"
      },
      {
        "id": "01-11-b",
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "answer": "10",
        "hint": {
          "cs": "x je 5.",
          "en": "x is 5."
        },
        "why": {
          "cs": "Funkce vrátí 10 a print ho zobrazí.",
          "en": "The function returns 10 and print displays it."
        },
        "code": "def double(x):\n    return x * 2\nprint(double(5))"
      },
      {
        "id": "01-11-c",
        "type": "choice",
        "prompt": {
          "cs": "Který příkaz vrátí hodnotu z funkce?",
          "en": "Which statement returns a value from a function?"
        },
        "answer": 1,
        "hint": {
          "cs": "Volající potřebuje hodnotu získat.",
          "en": "The caller needs to receive the value."
        },
        "why": {
          "cs": "return předá hodnotu volajícímu.",
          "en": "return passes the value to the caller."
        },
        "options": [
          {
            "cs": "print",
            "en": "print"
          },
          {
            "cs": "return",
            "en": "return"
          },
          {
            "cs": "for",
            "en": "for"
          }
        ]
      },
      {
        "id": "01-11-d",
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "answer": "8",
        "hint": {
          "cs": "Parametry mají hodnoty 2 a 6.",
          "en": "Parameters have values 2 and 6."
        },
        "why": {
          "cs": "Funkce vrátí součet.",
          "en": "The function returns the sum."
        },
        "code": "def add(a, b):\n    return a + b\nprint(add(2, 6))"
      },
      {
        "id": "01-11-e",
        "type": "fill",
        "prompt": {
          "cs": "Doplň příkaz, který vrátí výsledek volajícímu.",
          "en": "Fill in the statement returning a result to the caller."
        },
        "answer": "return",
        "hint": {
          "cs": "Nejde o výpis.",
          "en": "This is not printing."
        },
        "why": {
          "cs": "return poskytne výsledek dalšímu kódu.",
          "en": "return makes the result available to other code."
        },
        "code": "def triple(x):\n    ____ x * 3"
      },
      {
        "id": "01-11-f",
        "type": "code",
        "prompt": {
          "cs": "Definuj double(x), která pomocí return a * vrátí dvojnásobek. Vypiš double(n).",
          "en": "Define double(x) that returns twice its argument using return and *. Print double(n)."
        },
        "answer": "8",
        "hint": {
          "cs": "Uvnitř funkce return x * 2.",
          "en": "Inside the function return x * 2."
        },
        "why": {
          "cs": "Funkce vrátí výpočet pro různé argumenty.",
          "en": "The function returns a calculation for different arguments."
        },
        "starter": "",
        "code": "n = 4",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "function": "double",
              "label": "def double"
            },
            {
              "call": "double",
              "label": "double()"
            },
            {
              "node": "Return",
              "label": "return"
            },
            {
              "node": "Mult",
              "label": "*"
            },
            {
              "load": "n",
              "label": "n"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "n": 4
              },
              "expected": "8",
              "functionCheck": {
                "name": "double",
                "args": [
                  -8
                ],
                "expected": -16
              }
            },
            {
              "inputs": {
                "n": 0
              },
              "expected": "0",
              "functionCheck": {
                "name": "double",
                "args": [
                  13
                ],
                "expected": 26
              }
            },
            {
              "inputs": {
                "n": -3
              },
              "expected": "-6",
              "functionCheck": {
                "name": "double",
                "args": [
                  2
                ],
                "expected": 4
              }
            }
          ]
        },
        "solution": "def double(x):\n    return x * 2\nprint(double(n))"
      },
      {
        "id": "01-11-g",
        "type": "code",
        "prompt": {
          "cs": "Definuj add(a, b), která vrátí součet argumentů. Vypiš add(x, y). Použij return a +.",
          "en": "Define add(a, b) that returns the sum of its arguments. Print add(x, y). Use return and +."
        },
        "answer": "9",
        "hint": {
          "cs": "Uvnitř funkce return a + b.",
          "en": "Inside the function return a + b."
        },
        "why": {
          "cs": "Parametry umožňují opakované použití.",
          "en": "Parameters enable reuse."
        },
        "starter": "",
        "code": "x = 2\ny = 7",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "function": "add",
              "label": "def add"
            },
            {
              "call": "add",
              "label": "add()"
            },
            {
              "node": "Return",
              "label": "return"
            },
            {
              "node": "Add",
              "label": "+"
            },
            {
              "load": "x",
              "label": "x"
            },
            {
              "load": "y",
              "label": "y"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "x": 2,
                "y": 7
              },
              "expected": "9",
              "functionCheck": {
                "name": "add",
                "args": [
                  6,
                  9
                ],
                "expected": 15
              }
            },
            {
              "inputs": {
                "x": -3,
                "y": 2
              },
              "expected": "-1",
              "functionCheck": {
                "name": "add",
                "args": [
                  3,
                  -5
                ],
                "expected": -2
              }
            },
            {
              "inputs": {
                "x": 0,
                "y": 0
              },
              "expected": "0",
              "functionCheck": {
                "name": "add",
                "args": [
                  -10,
                  4
                ],
                "expected": -6
              }
            }
          ]
        },
        "solution": "def add(a, b):\n    return a + b\nprint(add(x, y))"
      },
      {
        "id": "01-11-h",
        "type": "code",
        "prompt": {
          "cs": "Definuj is_even(x), která vrátí True pro sudé číslo, jinak False. Vypiš is_even(n). Použij % a return.",
          "en": "Define is_even(x) returning True for even numbers, otherwise False. Print is_even(n). Use % and return."
        },
        "answer": "True",
        "hint": {
          "cs": "return x % 2 == 0",
          "en": "return x % 2 == 0"
        },
        "why": {
          "cs": "Funkce může vrátit i bool.",
          "en": "A function can return a Boolean too."
        },
        "starter": "",
        "code": "n = 6",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "function": "is_even",
              "label": "def is_even"
            },
            {
              "call": "is_even",
              "label": "is_even()"
            },
            {
              "node": "Return",
              "label": "return"
            },
            {
              "node": "Mod",
              "label": "%"
            },
            {
              "load": "n",
              "label": "n"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "n": 6
              },
              "expected": "True",
              "functionCheck": {
                "name": "is_even",
                "args": [
                  3
                ],
                "expected": false
              }
            },
            {
              "inputs": {
                "n": 7
              },
              "expected": "False",
              "functionCheck": {
                "name": "is_even",
                "args": [
                  12
                ],
                "expected": true
              }
            },
            {
              "inputs": {
                "n": 0
              },
              "expected": "True",
              "functionCheck": {
                "name": "is_even",
                "args": [
                  -7
                ],
                "expected": false
              }
            },
            {
              "inputs": {
                "n": -3
              },
              "expected": "False",
              "functionCheck": {
                "name": "is_even",
                "args": [
                  8
                ],
                "expected": true
              }
            }
          ]
        },
        "solution": "def is_even(x):\n    return x % 2 == 0\nprint(is_even(n))"
      }
    ]
  },
  {
    "id": "01-12",
    "title": {
      "cs": "Ladění a závěrečná výzva",
      "en": "Debugging and final challenge"
    },
    "desc": {
      "cs": "Oprav chyby a spoj dosavadní znalosti.",
      "en": "Fix bugs and combine your knowledge."
    },
    "notes": {
      "cs": [
        "SyntaxError znamená neplatný zápis, NameError neznámé jméno a TypeError nepodporovanou operaci s daným typem. Logická chyba znamená chybný výsledek i při běžícím programu.",
        "Při ladění čti chybu, sleduj hodnoty, oprav příčinu a znovu testuj. Zkoušej běžné vstupy, hranice i prázdné kolekce.",
        "Závěrečná výzva spojuje proměnné, podmínky, cykly a funkce. Nejprve si popiš algoritmus, potom jej převeď do kódu."
      ],
      "en": [
        "SyntaxError means invalid syntax, NameError an unknown name and TypeError an unsupported operation for a type. A logic bug produces the wrong result even when a program runs.",
        "When debugging, read the error, trace values, fix the cause and retest. Try normal inputs, boundaries and empty collections.",
        "The final challenge combines variables, conditions, loops and functions. Describe the algorithm before translating it into code."
      ],
      "example": "# Bug: wrong operator\nprice = 8\nquantity = 3\n# print(price + quantity)\nprint(price * quantity)  # 24"
    },
    "questions": [
      {
        "id": "01-12-a",
        "type": "choice",
        "prompt": {
          "cs": "Kterou chybu způsobí chybějící závorka?",
          "en": "Which error does a missing parenthesis cause?"
        },
        "answer": 1,
        "hint": {
          "cs": "Zápis není platný.",
          "en": "The syntax is invalid."
        },
        "why": {
          "cs": "SyntaxError označuje neplatný zápis.",
          "en": "SyntaxError identifies invalid syntax."
        },
        "options": [
          {
            "cs": "NameError",
            "en": "NameError"
          },
          {
            "cs": "SyntaxError",
            "en": "SyntaxError"
          },
          {
            "cs": "Správný výstup",
            "en": "Correct output"
          }
        ]
      },
      {
        "id": "01-12-b",
        "type": "choice",
        "prompt": {
          "cs": "Co způsobí print(total), pokud total neexistuje?",
          "en": "What does print(total) cause when total is undefined?"
        },
        "answer": 0,
        "hint": {
          "cs": "Python nezná použité jméno.",
          "en": "Python does not know the name."
        },
        "why": {
          "cs": "NameError nastává při použití neznámého jména.",
          "en": "NameError occurs when an undefined name is used."
        },
        "options": [
          {
            "cs": "NameError",
            "en": "NameError"
          },
          {
            "cs": "Automatické vytvoření total.",
            "en": "Automatic creation of total."
          },
          {
            "cs": "Vždy výpis 0.",
            "en": "Always prints 0."
          }
        ]
      },
      {
        "id": "01-12-c",
        "type": "choice",
        "prompt": {
          "cs": "Program vrací 12 místo 15, ale běží bez výjimky. O jakou chybu může jít?",
          "en": "A program returns 12 instead of 15, but runs without exception. What kind of error might it be?"
        },
        "answer": 2,
        "hint": {
          "cs": "Syntaxe je platná, ale výsledek ne.",
          "en": "The syntax is valid but the result is not."
        },
        "why": {
          "cs": "Testy pomáhají odhalit logické chyby.",
          "en": "Tests help reveal logic bugs."
        },
        "options": [
          {
            "cs": "Chyba klávesnice.",
            "en": "Keyboard failure."
          },
          {
            "cs": "SyntaxError.",
            "en": "SyntaxError."
          },
          {
            "cs": "Logická chyba.",
            "en": "Logic bug."
          }
        ]
      },
      {
        "id": "01-12-d",
        "type": "code",
        "prompt": {
          "cs": "Oprav výpočet: vypiš součin price a quantity místo součtu.",
          "en": "Fix the calculation: print the product of price and quantity instead of the sum."
        },
        "answer": "24",
        "hint": {
          "cs": "Změň + na *.",
          "en": "Change + to *."
        },
        "why": {
          "cs": "Správný operátor řeší problém.",
          "en": "The correct operator solves the problem."
        },
        "starter": "print(price + quantity)",
        "code": "price = 8\nquantity = 3",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Mult",
              "label": "*"
            },
            {
              "load": "price",
              "label": "price"
            },
            {
              "load": "quantity",
              "label": "quantity"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "price": 8,
                "quantity": 3
              },
              "expected": "24"
            },
            {
              "inputs": {
                "price": 2,
                "quantity": 4
              },
              "expected": "8"
            },
            {
              "inputs": {
                "price": 9,
                "quantity": 0
              },
              "expected": "0"
            }
          ]
        },
        "solution": "print(price * quantity)"
      },
      {
        "id": "01-12-e",
        "type": "code",
        "prompt": {
          "cs": "Oprav překlep v názvu proměnné, aby program vypisoval score.",
          "en": "Fix the variable name typo so the program prints score."
        },
        "answer": "9",
        "hint": {
          "cs": "Porovnej score a scor.",
          "en": "Compare score and scor."
        },
        "why": {
          "cs": "Jména musí přesně odpovídat.",
          "en": "Names must match exactly."
        },
        "starter": "print(scor)",
        "code": "score = 9",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "load": "score",
              "label": "score"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "score": 9
              },
              "expected": "9"
            },
            {
              "inputs": {
                "score": 14
              },
              "expected": "14"
            },
            {
              "inputs": {
                "score": 0
              },
              "expected": "0"
            }
          ]
        },
        "solution": "print(score)"
      },
      {
        "id": "01-12-f",
        "type": "code",
        "prompt": {
          "cs": "Oprav typ, aby se vypisovalo celé číslo z textu number zvýšené o 1. Použij int().",
          "en": "Fix the type so the integer represented by number plus 1 is printed. Use int()."
        },
        "answer": "10",
        "hint": {
          "cs": "Před sčítáním použij int(number).",
          "en": "Use int(number) before adding."
        },
        "why": {
          "cs": "Správný typ umožní výpočet.",
          "en": "The correct type enables calculation."
        },
        "starter": "print(number + 1)",
        "code": "number = \"9\"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "int",
              "label": "int()"
            },
            {
              "node": "Add",
              "label": "+"
            },
            {
              "load": "number",
              "label": "number"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "number": "9"
              },
              "expected": "10"
            },
            {
              "inputs": {
                "number": "0"
              },
              "expected": "1"
            },
            {
              "inputs": {
                "number": "21"
              },
              "expected": "22"
            }
          ]
        },
        "solution": "print(int(number) + 1)"
      },
      {
        "id": "01-12-g",
        "type": "code",
        "prompt": {
          "cs": "Vypiš počet kladných čísel v values. Použij for, if a +.",
          "en": "Print the number of positive integers in values. Use for, if and +."
        },
        "answer": "2",
        "hint": {
          "cs": "count = 0; pro každý prvek větší než 0 přičti 1.",
          "en": "count = 0; add 1 for each element greater than 0."
        },
        "why": {
          "cs": "Nula není kladná.",
          "en": "Zero is not positive."
        },
        "starter": "",
        "code": "values = [3, -1, 0, 5]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "For",
              "label": "for"
            },
            {
              "node": "If",
              "label": "if"
            },
            {
              "node": "Add",
              "label": "+"
            },
            {
              "load": "values",
              "label": "values"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "values": [
                  3,
                  -1,
                  0,
                  5
                ]
              },
              "expected": "2"
            },
            {
              "inputs": {
                "values": []
              },
              "expected": "0"
            },
            {
              "inputs": {
                "values": [
                  -2,
                  0
                ]
              },
              "expected": "0"
            },
            {
              "inputs": {
                "values": [
                  1,
                  2,
                  3
                ]
              },
              "expected": "3"
            }
          ]
        },
        "solution": "count = 0\nfor value in values:\n    if value > 0:\n        count += 1\nprint(count)"
      },
      {
        "id": "01-12-h",
        "type": "code",
        "prompt": {
          "cs": "Závěrečná výzva: definuj positive_sum(items), která pomocí for, if a return vrátí součet kladných čísel. Vypiš positive_sum(values).",
          "en": "Final challenge: define positive_sum(items) using for, if and return to sum positive numbers. Print positive_sum(values)."
        },
        "answer": "10",
        "hint": {
          "cs": "Uvnitř funkce začni total = 0; přičítej jen kladné prvky a vrať total.",
          "en": "Inside the function start with total = 0; add only positive items and return total."
        },
        "why": {
          "cs": "Spojil jsi funkci, cyklus, podmínku a proměnnou.",
          "en": "You combined a function, loop, condition and variable."
        },
        "starter": "",
        "code": "values = [4, -3, 6, 0]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "function": "positive_sum",
              "label": "def positive_sum"
            },
            {
              "call": "positive_sum",
              "label": "positive_sum()"
            },
            {
              "node": "For",
              "label": "for"
            },
            {
              "node": "If",
              "label": "if"
            },
            {
              "node": "Return",
              "label": "return"
            },
            {
              "load": "values",
              "label": "values"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "values": [
                  4,
                  -3,
                  6,
                  0
                ]
              },
              "expected": "10",
              "functionCheck": {
                "name": "positive_sum",
                "args": [
                  [
                    3,
                    -2,
                    8
                  ]
                ],
                "expected": 11
              }
            },
            {
              "inputs": {
                "values": []
              },
              "expected": "0",
              "functionCheck": {
                "name": "positive_sum",
                "args": [
                  [
                    -1,
                    -5
                  ]
                ],
                "expected": 0
              }
            },
            {
              "inputs": {
                "values": [
                  -2,
                  -4
                ]
              },
              "expected": "0",
              "functionCheck": {
                "name": "positive_sum",
                "args": [
                  [
                    2,
                    4,
                    0
                  ]
                ],
                "expected": 6
              }
            },
            {
              "inputs": {
                "values": [
                  1,
                  2,
                  5
                ]
              },
              "expected": "8",
              "functionCheck": {
                "name": "positive_sum",
                "args": [
                  [
                    10,
                    0,
                    -1
                  ]
                ],
                "expected": 10
              }
            }
          ]
        },
        "solution": "def positive_sum(items):\n    total = 0\n    for item in items:\n        if item > 0:\n            total += item\n    return total\nprint(positive_sum(values))"
      }
    ]
  },
  {
    "id": "01-13",
    "title": {
      "cs": "Vstup uživatele",
      "en": "User input"
    },
    "desc": {
      "cs": "Čtení vstupů a převod na čísla.",
      "en": "Read inputs and convert them to numbers."
    },
    "notes": {
      "cs": [
        "input() načte jeden řádek textu. I když uživatel napíše číslo, výsledkem je str. int() nebo float() umožní výpočty.",
        "V našich úlohách jsou vstupy připravené předem. Použij input() bez textu v závorkách, aby se vypisoval pouze požadovaný výsledek. Každé volání přečte další řádek.",
        "Ve skutečném terminálu lze přidat výzvu input(\"Name: \"). Pořadí čtení musí odpovídat pořadí vstupů."
      ],
      "en": [
        "input() reads one line of text. Even if the user types a number, the result is str. int() or float() enables arithmetic.",
        "Our exercises supply inputs in advance. Use input() without a prompt so only the requested result is displayed. Each call reads the next line.",
        "In a real terminal you can add a prompt with input(\"Name: \"). Read inputs in the order they are provided."
      ],
      "example": "name = input()\nage = int(input())\nprint(name)\nprint(age + 1)"
    },
    "questions": [
      {
        "type": "choice",
        "prompt": {
          "cs": "Jaký typ vrací input()?",
          "en": "What type does input() return?"
        },
        "options": [
          {
            "cs": "int",
            "en": "int"
          },
          {
            "cs": "str",
            "en": "str"
          },
          {
            "cs": "bool",
            "en": "bool"
          }
        ],
        "answer": 1,
        "hint": {
          "cs": "Vstup je nejprve text.",
          "en": "Input is initially text."
        },
        "why": {
          "cs": "input() vrací řetězec, i když obsahuje číslice.",
          "en": "input() returns a string even when it contains digits."
        },
        "id": "01-13-a"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "text = \"7\"\nprint(text + \"3\")",
        "answer": "73",
        "hint": {
          "cs": "Obě hodnoty jsou text.",
          "en": "Both values are strings."
        },
        "why": {
          "cs": "+ spojí řetězce.",
          "en": "+ concatenates strings."
        },
        "id": "01-13-b"
      },
      {
        "type": "fill",
        "prompt": {
          "cs": "Doplň funkci pro načtení jednoho řádku.",
          "en": "Fill in the function that reads one line."
        },
        "code": "name = ____()",
        "answer": "input",
        "hint": {
          "cs": "Načítá vstup uživatele.",
          "en": "Reads user input."
        },
        "why": {
          "cs": "input() načte text.",
          "en": "input() reads text."
        },
        "id": "01-13-c"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše po převodu?",
          "en": "What is printed after conversion?"
        },
        "code": "text = \"7\"\nprint(int(text) + 3)",
        "answer": "10",
        "hint": {
          "cs": "Nejdřív vznikne číslo.",
          "en": "Convert to a number first."
        },
        "why": {
          "cs": "Číselný součet je 10.",
          "en": "The numeric sum is 10."
        },
        "id": "01-13-d"
      },
      {
        "type": "choice",
        "prompt": {
          "cs": "Který zápis načte celé číslo pro výpočet?",
          "en": "Which expression reads an integer for arithmetic?"
        },
        "options": [
          {
            "cs": "str(input())",
            "en": "str(input())"
          },
          {
            "cs": "input() + 1",
            "en": "input() + 1"
          },
          {
            "cs": "int(input())",
            "en": "int(input())"
          }
        ],
        "answer": 2,
        "hint": {
          "cs": "Potřebuješ int.",
          "en": "You need int."
        },
        "why": {
          "cs": "int() převede načtený text na celé číslo.",
          "en": "int() converts the input string to an integer."
        },
        "id": "01-13-e"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Načti jedno jméno pomocí input() bez výzvy a vypiš ho.",
          "en": "Read one name using input() without a prompt and print it."
        },
        "answer": "Ada",
        "starter": "",
        "code": "",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "input",
              "label": "input()"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {},
              "expected": "Ada",
              "stdin": [
                "Ada"
              ]
            },
            {
              "inputs": {},
              "expected": "Bob",
              "stdin": [
                "Bob"
              ]
            },
            {
              "inputs": {},
              "expected": "Eva",
              "stdin": [
                "Eva"
              ]
            }
          ]
        },
        "hint": {
          "cs": "Ulož výsledek input() do name.",
          "en": "Store the result of input() in name."
        },
        "why": {
          "cs": "Program reaguje na každý zadaný text.",
          "en": "The program responds to each input string."
        },
        "id": "01-13-f",
        "solution": "name = input()\nprint(name)"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Načti celé číslo pomocí int(input()) a vypiš jeho dvojnásobek pomocí *.",
          "en": "Read an integer using int(input()) and print twice its value using *."
        },
        "answer": "14",
        "starter": "",
        "code": "",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "input",
              "label": "input()"
            },
            {
              "call": "int",
              "label": "int()"
            },
            {
              "node": "Mult",
              "label": "*"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {},
              "expected": "14",
              "stdin": [
                "7"
              ]
            },
            {
              "inputs": {},
              "expected": "0",
              "stdin": [
                "0"
              ]
            },
            {
              "inputs": {},
              "expected": "-8",
              "stdin": [
                "-4"
              ]
            }
          ]
        },
        "hint": {
          "cs": "n = int(input()), potom n * 2.",
          "en": "n = int(input()), then n * 2."
        },
        "why": {
          "cs": "Převod a násobení fungují i pro záporná čísla.",
          "en": "Conversion and multiplication work for negative numbers too."
        },
        "id": "01-13-g",
        "solution": "n = int(input())\nprint(n * 2)"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Načti dvě celá čísla na dvou řádcích. Vypiš součet.",
          "en": "Read two integers on two lines. Print their sum."
        },
        "answer": "12",
        "starter": "",
        "code": "",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "input",
              "label": "input()"
            },
            {
              "call": "int",
              "label": "int()"
            },
            {
              "node": "Add",
              "label": "+"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {},
              "expected": "12",
              "stdin": [
                "5",
                "7"
              ]
            },
            {
              "inputs": {},
              "expected": "-2",
              "stdin": [
                "-5",
                "3"
              ]
            },
            {
              "inputs": {},
              "expected": "0",
              "stdin": [
                "0",
                "0"
              ]
            }
          ]
        },
        "hint": {
          "cs": "Načti a a b samostatně.",
          "en": "Read a and b separately."
        },
        "why": {
          "cs": "Dvě volání input() získají dvě hodnoty.",
          "en": "Two input() calls retrieve two values."
        },
        "id": "01-13-h",
        "solution": "a = int(input())\nb = int(input())\nprint(a + b)"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Načti desetinnou cenu a celé množství. Vypiš součin, použij float(), int() a *.",
          "en": "Read a decimal price and an integer quantity. Print the product using float(), int() and *."
        },
        "answer": "7.5",
        "starter": "",
        "code": "",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "input",
              "label": "input()"
            },
            {
              "call": "float",
              "label": "float()"
            },
            {
              "call": "int",
              "label": "int()"
            },
            {
              "node": "Mult",
              "label": "*"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {},
              "expected": "7.5",
              "stdin": [
                "2.5",
                "3"
              ]
            },
            {
              "inputs": {},
              "expected": "0.0",
              "stdin": [
                "1.25",
                "0"
              ]
            },
            {
              "inputs": {},
              "expected": "10.0",
              "stdin": [
                "5",
                "2"
              ]
            }
          ]
        },
        "hint": {
          "cs": "Načti price jako float a quantity jako int.",
          "en": "Read price as float and quantity as int."
        },
        "why": {
          "cs": "Správné typy umožní výpočet celkové ceny.",
          "en": "Correct types enable the total price calculation."
        },
        "id": "01-13-i",
        "solution": "price = float(input())\nquantity = int(input())\nprint(price * quantity)"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Načti slovo a pomocí len() vypiš jeho délku.",
          "en": "Read a word and print its length using len()."
        },
        "answer": "4",
        "starter": "",
        "code": "",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "input",
              "label": "input()"
            },
            {
              "call": "len",
              "label": "len()"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {},
              "expected": "4",
              "stdin": [
                "code"
              ]
            },
            {
              "inputs": {},
              "expected": "0",
              "stdin": [
                ""
              ]
            },
            {
              "inputs": {},
              "expected": "6",
              "stdin": [
                "Python"
              ]
            }
          ]
        },
        "hint": {
          "cs": "len(input())",
          "en": "len(input())"
        },
        "why": {
          "cs": "Prázdný vstup má délku nula.",
          "en": "An empty input has length zero."
        },
        "id": "01-13-j",
        "solution": "print(len(input()))"
      }
    ]
  },
  {
    "id": "01-14",
    "title": {
      "cs": "Slovníky",
      "en": "Dictionaries"
    },
    "desc": {
      "cs": "Klíče, hodnoty a bezpečné vyhledávání.",
      "en": "Keys, values and safe lookups."
    },
    "notes": {
      "cs": [
        "Slovník dict ukládá dvojice klíč: hodnota. Hodnotu získáš pomocí data[key]; neexistující klíč způsobí KeyError.",
        "data.get(key, default) vrátí náhradní hodnotu, pokud klíč chybí. Přiřazení data[key] = value přidá nebo změní položku.",
        "Operátor in testuje přítomnost klíče. data.items() poskytuje dvojice klíč a hodnota pro cyklus."
      ],
      "en": [
        "A dict stores key-value pairs. Read a value with data[key]; a missing key raises KeyError.",
        "data.get(key, default) returns a fallback for a missing key. data[key] = value adds or updates an entry.",
        "The in operator tests key membership. data.items() supplies key-value pairs for iteration."
      ],
      "example": "stock = {\"apple\": 3}\nstock[\"apple\"] += 2\nprint(stock.get(\"pear\", 0))\nprint(stock[\"apple\"])"
    },
    "questions": [
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "d = {\"a\": 4, \"b\": 7}\nprint(d[\"b\"])",
        "answer": "7",
        "hint": {
          "cs": "Klíč b odkazuje na hodnotu.",
          "en": "The key b refers to a value."
        },
        "why": {
          "cs": "Hodnota klíče b je 7.",
          "en": "The value of key b is 7."
        },
        "id": "01-14-a"
      },
      {
        "type": "choice",
        "prompt": {
          "cs": "Co nastane při data[\"missing\"], pokud klíč chybí?",
          "en": "What happens when data[\"missing\"] has no matching key?"
        },
        "options": [
          {
            "cs": "KeyError",
            "en": "KeyError"
          },
          {
            "cs": "Výsledek 0",
            "en": "Result 0"
          },
          {
            "cs": "Automatické přidání klíče",
            "en": "Automatic key insertion"
          }
        ],
        "answer": 0,
        "hint": {
          "cs": "Běžný přístup vyžaduje existující klíč.",
          "en": "Ordinary indexing requires an existing key."
        },
        "why": {
          "cs": "Chybějící klíč vyvolá KeyError.",
          "en": "A missing key raises KeyError."
        },
        "id": "01-14-b"
      },
      {
        "type": "fill",
        "prompt": {
          "cs": "Doplň metodu s náhradní hodnotou.",
          "en": "Fill in the method with a fallback value."
        },
        "code": "print(data.____(\"missing\", 0))",
        "answer": "get",
        "hint": {
          "cs": "Metoda pro bezpečný přístup.",
          "en": "A safe lookup method."
        },
        "why": {
          "cs": "get() přijímá výchozí hodnotu.",
          "en": "get() accepts a default value."
        },
        "id": "01-14-c"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Jaký bude výstup?",
          "en": "What is the output?"
        },
        "code": "d = {\"a\": 1}\nd[\"a\"] = 9\nprint(len(d))",
        "answer": "1",
        "hint": {
          "cs": "Změnil se existující klíč.",
          "en": "An existing key was updated."
        },
        "why": {
          "cs": "Slovník má stále jednu dvojici.",
          "en": "The dictionary still has one entry."
        },
        "id": "01-14-d"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "d = {\"a\": 5}\nprint(\"b\" in d)",
        "answer": "False",
        "hint": {
          "cs": "in hledá klíč.",
          "en": "in checks keys."
        },
        "why": {
          "cs": "Klíč b ve slovníku není.",
          "en": "Key b is absent."
        },
        "id": "01-14-e"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Vypiš hodnotu z data pro připravený existující key pomocí hranatých závorek.",
          "en": "Print the value of the existing key in data using brackets."
        },
        "answer": "8",
        "starter": "",
        "code": "data = {\"a\": 5, \"b\": 8}\nkey = \"b\"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Subscript",
              "label": "index"
            },
            {
              "load": "data",
              "label": "data"
            },
            {
              "load": "key",
              "label": "key"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "data": {
                  "a": 5,
                  "b": 8
                },
                "key": "b"
              },
              "expected": "8"
            },
            {
              "inputs": {
                "data": {
                  "x": 0
                },
                "key": "x"
              },
              "expected": "0"
            },
            {
              "inputs": {
                "data": {
                  "a": 12
                },
                "key": "a"
              },
              "expected": "12"
            }
          ]
        },
        "hint": {
          "cs": "data[key]",
          "en": "data[key]"
        },
        "why": {
          "cs": "Stejný zápis funguje pro různé klíče.",
          "en": "The same expression works for different keys."
        },
        "id": "01-14-f",
        "solution": "print(data[key])"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Pomocí get() vypiš hodnotu key ze stock, nebo 0, když chybí.",
          "en": "Use get() to print the value of key in stock, or 0 if absent."
        },
        "answer": "3",
        "starter": "",
        "code": "stock = {\"apple\": 3}\nkey = \"apple\"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "method": "get",
              "label": ".get()"
            },
            {
              "load": "stock",
              "label": "stock"
            },
            {
              "load": "key",
              "label": "key"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "stock": {
                  "apple": 3
                },
                "key": "apple"
              },
              "expected": "3"
            },
            {
              "inputs": {
                "stock": {
                  "apple": 3
                },
                "key": "pear"
              },
              "expected": "0"
            },
            {
              "inputs": {
                "stock": {
                  "pear": 8
                },
                "key": "pear"
              },
              "expected": "8"
            }
          ]
        },
        "hint": {
          "cs": "stock.get(key, 0)",
          "en": "stock.get(key, 0)"
        },
        "why": {
          "cs": "Bezpečný přístup nevyvolá KeyError.",
          "en": "Safe lookup avoids KeyError."
        },
        "id": "01-14-g",
        "solution": "print(stock.get(key, 0))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Přidej nebo změň stock[key] na amount a vypiš hodnotu. Zachovej ostatní položky.",
          "en": "Set stock[key] to amount and print the value. Preserve the other entries."
        },
        "answer": "9",
        "starter": "",
        "code": "stock = {\"a\": 1, \"b\": 2}\nkey = \"a\"\namount = 9",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Subscript",
              "label": "index"
            },
            {
              "load": "stock",
              "label": "stock"
            },
            {
              "load": "key",
              "label": "key"
            },
            {
              "load": "amount",
              "label": "amount"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "stock": {
                  "a": 1,
                  "b": 2
                },
                "key": "a",
                "amount": 9
              },
              "expected": "9",
              "state": {
                "stock": {
                  "a": 9,
                  "b": 2
                }
              }
            },
            {
              "inputs": {
                "stock": {
                  "a": 1
                },
                "key": "b",
                "amount": 3
              },
              "expected": "3",
              "state": {
                "stock": {
                  "a": 1,
                  "b": 3
                }
              }
            },
            {
              "inputs": {
                "stock": {},
                "key": "x",
                "amount": 0
              },
              "expected": "0",
              "state": {
                "stock": {
                  "x": 0
                }
              }
            }
          ]
        },
        "hint": {
          "cs": "stock[key] = amount",
          "en": "stock[key] = amount"
        },
        "why": {
          "cs": "Test ověřuje i konečný obsah slovníku.",
          "en": "The test checks the final dictionary too."
        },
        "id": "01-14-h",
        "solution": "stock[key] = amount\nprint(stock[key])"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Vypiš True, pokud key existuje v data, jinak False. Použij in.",
          "en": "Print True if key exists in data, otherwise False. Use in."
        },
        "answer": "True",
        "starter": "",
        "code": "data = {\"a\": 0}\nkey = \"a\"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "In",
              "label": "in"
            },
            {
              "load": "data",
              "label": "data"
            },
            {
              "load": "key",
              "label": "key"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "data": {
                  "a": 0
                },
                "key": "a"
              },
              "expected": "True"
            },
            {
              "inputs": {
                "data": {},
                "key": "a"
              },
              "expected": "False"
            },
            {
              "inputs": {
                "data": {
                  "b": 1
                },
                "key": "a"
              },
              "expected": "False"
            }
          ]
        },
        "hint": {
          "cs": "key in data",
          "en": "key in data"
        },
        "why": {
          "cs": "Nulová hodnota neznamená chybějící klíč.",
          "en": "A zero value does not mean a missing key."
        },
        "id": "01-14-i",
        "solution": "print(key in data)"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Pomocí for a items() sečti všechny hodnoty ze stock. Vypiš součet.",
          "en": "Use for and items() to sum all values in stock. Print the sum."
        },
        "answer": "8",
        "starter": "",
        "code": "stock = {\"a\": 3, \"b\": 5}",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "For",
              "label": "for"
            },
            {
              "method": "items",
              "label": ".items()"
            },
            {
              "node": "Add",
              "label": "+"
            },
            {
              "load": "stock",
              "label": "stock"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "stock": {
                  "a": 3,
                  "b": 5
                }
              },
              "expected": "8"
            },
            {
              "inputs": {
                "stock": {}
              },
              "expected": "0"
            },
            {
              "inputs": {
                "stock": {
                  "x": 10,
                  "y": 2,
                  "z": 1
                }
              },
              "expected": "13"
            }
          ]
        },
        "hint": {
          "cs": "for key, value in stock.items(): přičti value.",
          "en": "for key, value in stock.items(): add value."
        },
        "why": {
          "cs": "Cyklus zpracuje libovolný počet dvojic.",
          "en": "The loop handles any number of pairs."
        },
        "id": "01-14-j",
        "solution": "total = 0\nfor key, value in stock.items():\n    total += value\nprint(total)"
      }
    ]
  },
  {
    "id": "01-15",
    "title": {
      "cs": "N-tice a množiny",
      "en": "Tuples and sets"
    },
    "desc": {
      "cs": "Neměnné dvojice, jedinečné hodnoty a průnik.",
      "en": "Immutable pairs, unique values and intersections."
    },
    "notes": {
      "cs": [
        "Tuple je neměnná posloupnost, například (2, 5). Hodnoty lze rozbalit do x, y = point. Jednoprvková tuple potřebuje čárku: (2,).",
        "Set obsahuje jedinečné prvky bez zaručeného pořadí. set(items) odstraní duplicity. Prázdná množina je set(), ne {} (to je slovník).",
        "intersection() vrátí společné prvky dvou množin, union() jejich sjednocení. sorted() vytvoří seřazený seznam pro předvídatelný výstup."
      ],
      "en": [
        "A tuple is an immutable sequence, e.g. (2, 5). Unpack values using x, y = point. A one-element tuple needs a comma: (2,).",
        "A set holds unique elements with no guaranteed order. set(items) removes duplicates. An empty set is set(), not {} (a dictionary).",
        "intersection() returns common elements, union() combines them. sorted() creates a sorted list for predictable output."
      ],
      "example": "point = (4, 7)\nx, y = point\nprint(x)\nprint(len(set([1, 1, 2])))"
    },
    "questions": [
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "point = (4, 7)\nx, y = point\nprint(y)",
        "answer": "7",
        "hint": {
          "cs": "Rozbalení respektuje pořadí.",
          "en": "Unpacking preserves order."
        },
        "why": {
          "cs": "Druhá hodnota je 7.",
          "en": "The second value is 7."
        },
        "id": "01-15-a"
      },
      {
        "type": "choice",
        "prompt": {
          "cs": "Který zápis je jednoprvková n-tice?",
          "en": "Which expression is a one-element tuple?"
        },
        "options": [
          {
            "cs": "(5)",
            "en": "(5)"
          },
          {
            "cs": "[5]",
            "en": "[5]"
          },
          {
            "cs": "(5,)",
            "en": "(5,)"
          }
        ],
        "answer": 2,
        "hint": {
          "cs": "Rozhodující je čárka.",
          "en": "The comma is essential."
        },
        "why": {
          "cs": "(5) je pouze číslo v závorkách.",
          "en": "(5) is just a number in parentheses."
        },
        "id": "01-15-b"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Kolik jedinečných prvků je v množině?",
          "en": "How many unique elements are in the set?"
        },
        "code": "print(len(set([1, 2, 1, 2, 3])))",
        "answer": "3",
        "hint": {
          "cs": "Duplicity se odstraní.",
          "en": "Duplicates are removed."
        },
        "why": {
          "cs": "Zůstanou 1, 2 a 3.",
          "en": "Only 1, 2 and 3 remain."
        },
        "id": "01-15-c"
      },
      {
        "type": "fill",
        "prompt": {
          "cs": "Doplň funkci pro prázdnou množinu.",
          "en": "Fill in the empty set constructor."
        },
        "code": "unique = ____()",
        "answer": "set",
        "hint": {
          "cs": "{} vytváří slovník.",
          "en": "{} creates a dictionary."
        },
        "why": {
          "cs": "set() vytváří prázdnou množinu.",
          "en": "set() creates an empty set."
        },
        "id": "01-15-d"
      },
      {
        "type": "choice",
        "prompt": {
          "cs": "Lze přímo změnit prvek tuple pomocí point[0] = 9?",
          "en": "Can point[0] = 9 directly change a tuple element?"
        },
        "options": [
          {
            "cs": "Ano, vždy.",
            "en": "Yes, always."
          },
          {
            "cs": "Ne, tuple je neměnná.",
            "en": "No, a tuple is immutable."
          },
          {
            "cs": "Ano, pouze u čísel.",
            "en": "Yes, only for numbers."
          }
        ],
        "answer": 1,
        "hint": {
          "cs": "Tuple se po vytvoření nemění tímto způsobem.",
          "en": "A tuple cannot be changed in that way."
        },
        "why": {
          "cs": "Přiřazení prvku vyvolá TypeError.",
          "en": "Item assignment raises TypeError."
        },
        "id": "01-15-e"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Vytvoř tuple z připravených x a y a vypiš druhý prvek pomocí indexu.",
          "en": "Create a tuple from x and y and print its second element using indexing."
        },
        "answer": "8",
        "starter": "",
        "code": "x = 2\ny = 8",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Tuple",
              "label": "tuple literal"
            },
            {
              "node": "Subscript",
              "label": "index"
            },
            {
              "load": "x",
              "label": "x"
            },
            {
              "load": "y",
              "label": "y"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "x": 2,
                "y": 8
              },
              "expected": "8"
            },
            {
              "inputs": {
                "x": -3,
                "y": 0
              },
              "expected": "0"
            },
            {
              "inputs": {
                "x": 9,
                "y": 1
              },
              "expected": "1"
            }
          ]
        },
        "hint": {
          "cs": "point = (x, y); použij point[1].",
          "en": "point = (x, y); use point[1]."
        },
        "why": {
          "cs": "Tuple uchová pořadí hodnot.",
          "en": "A tuple preserves value order."
        },
        "id": "01-15-f",
        "solution": "point = (x, y)\nprint(point[1])"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Vypiš počet různých hodnot v items pomocí set() a len().",
          "en": "Print the number of distinct values in items using set() and len()."
        },
        "answer": "2",
        "starter": "",
        "code": "items = [1, 1, 2]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "set",
              "label": "set()"
            },
            {
              "call": "len",
              "label": "len()"
            },
            {
              "load": "items",
              "label": "items"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "items": [
                  1,
                  1,
                  2
                ]
              },
              "expected": "2"
            },
            {
              "inputs": {
                "items": []
              },
              "expected": "0"
            },
            {
              "inputs": {
                "items": [
                  4,
                  4,
                  4,
                  5,
                  6
                ]
              },
              "expected": "3"
            }
          ]
        },
        "hint": {
          "cs": "len(set(items))",
          "en": "len(set(items))"
        },
        "why": {
          "cs": "Duplicity se nepočítají opakovaně.",
          "en": "Duplicates are counted only once."
        },
        "id": "01-15-g",
        "solution": "print(len(set(items)))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Vypiš seřazený seznam jedinečných čísel z items pomocí sorted() a set().",
          "en": "Print a sorted list of distinct numbers in items using sorted() and set()."
        },
        "answer": "[1, 2, 3]",
        "starter": "",
        "code": "items = [3, 1, 3, 2]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "set",
              "label": "set()"
            },
            {
              "call": "sorted",
              "label": "sorted()"
            },
            {
              "load": "items",
              "label": "items"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "items": [
                  3,
                  1,
                  3,
                  2
                ]
              },
              "expected": "[1, 2, 3]"
            },
            {
              "inputs": {
                "items": []
              },
              "expected": "[]"
            },
            {
              "inputs": {
                "items": [
                  -1,
                  4,
                  -1
                ]
              },
              "expected": "[-1, 4]"
            }
          ]
        },
        "hint": {
          "cs": "sorted(set(items))",
          "en": "sorted(set(items))"
        },
        "why": {
          "cs": "Seřazení odstraní závislost na pořadí množiny.",
          "en": "Sorting removes dependence on set order."
        },
        "id": "01-15-h",
        "solution": "print(sorted(set(items)))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Vypiš seřazený seznam společných prvků a a b pomocí intersection().",
          "en": "Print the sorted common elements of a and b using intersection()."
        },
        "answer": "[2, 3]",
        "starter": "",
        "code": "a = [1, 2, 3]\nb = [2, 3, 4]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "set",
              "label": "set()"
            },
            {
              "method": "intersection",
              "label": ".intersection()"
            },
            {
              "call": "sorted",
              "label": "sorted()"
            },
            {
              "load": "a",
              "label": "a"
            },
            {
              "load": "b",
              "label": "b"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "a": [
                  1,
                  2,
                  3
                ],
                "b": [
                  2,
                  3,
                  4
                ]
              },
              "expected": "[2, 3]"
            },
            {
              "inputs": {
                "a": [
                  1
                ],
                "b": [
                  9
                ]
              },
              "expected": "[]"
            },
            {
              "inputs": {
                "a": [
                  5,
                  5
                ],
                "b": [
                  5
                ]
              },
              "expected": "[5]"
            }
          ]
        },
        "hint": {
          "cs": "set(a).intersection(set(b))",
          "en": "set(a).intersection(set(b))"
        },
        "why": {
          "cs": "Průnik obsahuje prvky v obou množinách.",
          "en": "An intersection contains elements present in both sets."
        },
        "id": "01-15-i",
        "solution": "print(sorted(set(a).intersection(set(b))))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Vypiš počet různých prvků dohromady v a a b pomocí union().",
          "en": "Print the combined distinct count of a and b using union()."
        },
        "answer": "3",
        "starter": "",
        "code": "a = [1, 2]\nb = [2, 3]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "set",
              "label": "set()"
            },
            {
              "method": "union",
              "label": ".union()"
            },
            {
              "call": "len",
              "label": "len()"
            },
            {
              "load": "a",
              "label": "a"
            },
            {
              "load": "b",
              "label": "b"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "a": [
                  1,
                  2
                ],
                "b": [
                  2,
                  3
                ]
              },
              "expected": "3"
            },
            {
              "inputs": {
                "a": [],
                "b": []
              },
              "expected": "0"
            },
            {
              "inputs": {
                "a": [
                  4,
                  4
                ],
                "b": [
                  4,
                  5,
                  6
                ]
              },
              "expected": "3"
            }
          ]
        },
        "hint": {
          "cs": "len(set(a).union(set(b)))",
          "en": "len(set(a).union(set(b)))"
        },
        "why": {
          "cs": "Sjednocení zahrnuje každý prvek právě jednou.",
          "en": "A union includes each element once."
        },
        "id": "01-15-j",
        "solution": "print(len(set(a).union(set(b))))"
      }
    ]
  },
  {
    "id": "01-16",
    "title": {
      "cs": "Řezy, formátování a text",
      "en": "Slicing and formatting"
    },
    "desc": {
      "cs": "Výběr částí textu, split(), join() a f-string.",
      "en": "Select parts of strings, split(), join() and f-strings."
    },
    "notes": {
      "cs": [
        "text[start:stop] vybírá část textu; stop se nezahrnuje. Vynechaný začátek či konec znamená příslušný okraj. text[::-1] obrátí posloupnost.",
        "split() rozdělí text na slova podle bílých znaků. oddělovač.join(parts) spojí seznam textových hodnot s daným oddělovačem.",
        "f-string začíná f před uvozovkou. Výrazy v {} se vloží do textu; například f\"{price:.2f}\" formátuje číslo na dvě desetinná místa."
      ],
      "en": [
        "text[start:stop] selects a substring; stop is excluded. Omitted bounds mean the corresponding end. text[::-1] reverses a sequence.",
        "split() separates text into words by whitespace. separator.join(parts) combines a list of strings with the separator.",
        "An f-string starts with f before its quote. Expressions inside {} are inserted; e.g. f\"{price:.2f}\" formats a number to two decimal places."
      ],
      "example": "word = \"Python\"\nprint(word[:3])\nprint(word[::-1])\nprice = 2.5\nprint(f\"{price:.2f}\")"
    },
    "questions": [
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "print(\"Python\"[1:4])",
        "answer": "yth",
        "hint": {
          "cs": "Index 4 se nezahrnuje.",
          "en": "Index 4 is excluded."
        },
        "why": {
          "cs": "Výběr zahrne indexy 1, 2 a 3.",
          "en": "The slice includes indices 1, 2 and 3."
        },
        "id": "01-16-a"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "print(\"abc\"[::-1])",
        "answer": "cba",
        "hint": {
          "cs": "Krok -1 jde od konce.",
          "en": "A step of -1 goes backwards."
        },
        "why": {
          "cs": "Řez vrátí obrácený text.",
          "en": "The slice returns reversed text."
        },
        "id": "01-16-b"
      },
      {
        "type": "fill",
        "prompt": {
          "cs": "Doplň metodu rozdělení textu na slova.",
          "en": "Fill in the method that splits text into words."
        },
        "code": "parts = text.____()",
        "answer": "split",
        "hint": {
          "cs": "Metoda rozdělí text podle bílých znaků.",
          "en": "The method splits on whitespace."
        },
        "why": {
          "cs": "split() vrací seznam řetězců.",
          "en": "split() returns a list of strings."
        },
        "id": "01-16-c"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "print(\"-\".join([\"a\", \"b\", \"c\"]))",
        "answer": "a-b-c",
        "hint": {
          "cs": "Pomlčka oddělí sousední položky.",
          "en": "The hyphen separates adjacent items."
        },
        "why": {
          "cs": "join() nevkládá oddělovač na konec.",
          "en": "join() does not append a separator at the end."
        },
        "id": "01-16-d"
      },
      {
        "type": "choice",
        "prompt": {
          "cs": "Co znamená :.2f ve f-stringu?",
          "en": "What does :.2f mean in an f-string?"
        },
        "options": [
          {
            "cs": "Dvě číslice po desetinné tečce.",
            "en": "Two digits after the decimal point."
          },
          {
            "cs": "První dva znaky.",
            "en": "The first two characters."
          },
          {
            "cs": "Dvojnásobek hodnoty.",
            "en": "Twice the value."
          }
        ],
        "answer": 0,
        "hint": {
          "cs": "Jde o formát desetinného čísla.",
          "en": "It is a numeric formatting specification."
        },
        "why": {
          "cs": "Formát .2f vypíše dvě desetinná místa.",
          "en": "The .2f format displays two decimal places."
        },
        "id": "01-16-e"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Vypiš první tři znaky text pomocí řezu. Kratší text ponech celý.",
          "en": "Print the first three characters of text using a slice. Keep shorter text intact."
        },
        "answer": "Pyt",
        "starter": "",
        "code": "text = \"Python\"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Slice",
              "label": "slice"
            },
            {
              "load": "text",
              "label": "text"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "text": "Python"
              },
              "expected": "Pyt"
            },
            {
              "inputs": {
                "text": "Hi"
              },
              "expected": "Hi"
            },
            {
              "inputs": {
                "text": "coding"
              },
              "expected": "cod"
            }
          ]
        },
        "hint": {
          "cs": "text[:3]",
          "en": "text[:3]"
        },
        "why": {
          "cs": "Řez bezpečně skončí na konci krátkého textu.",
          "en": "The slice safely stops at the end of short text."
        },
        "id": "01-16-f",
        "solution": "print(text[:3])"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Obrať připravený text pomocí řezu s krokem -1 a vypiš ho.",
          "en": "Reverse text using a slice with step -1 and print it."
        },
        "answer": "cba",
        "starter": "",
        "code": "text = \"abc\"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Slice",
              "label": "slice"
            },
            {
              "load": "text",
              "label": "text"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "text": "abc"
              },
              "expected": "cba"
            },
            {
              "inputs": {
                "text": "a"
              },
              "expected": "a"
            },
            {
              "inputs": {
                "text": "race"
              },
              "expected": "ecar"
            }
          ]
        },
        "hint": {
          "cs": "text[::-1]",
          "en": "text[::-1]"
        },
        "why": {
          "cs": "Záporný krok prochází text pozpátku.",
          "en": "A negative step traverses text backwards."
        },
        "id": "01-16-g",
        "solution": "print(text[::-1])"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Vypiš počet slov v text pomocí split() a len().",
          "en": "Print the word count in text using split() and len()."
        },
        "answer": "3",
        "starter": "",
        "code": "text = \"one two three\"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "method": "split",
              "label": ".split()"
            },
            {
              "call": "len",
              "label": "len()"
            },
            {
              "load": "text",
              "label": "text"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "text": "one two three"
              },
              "expected": "3"
            },
            {
              "inputs": {
                "text": "  a   b  "
              },
              "expected": "2"
            },
            {
              "inputs": {
                "text": ""
              },
              "expected": "0"
            }
          ]
        },
        "hint": {
          "cs": "len(text.split())",
          "en": "len(text.split())"
        },
        "why": {
          "cs": "split() bez oddělovače zvládá i více mezer.",
          "en": "split() without a separator handles repeated spaces."
        },
        "id": "01-16-h",
        "solution": "print(len(text.split()))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Spoj parts čárkou a mezerou pomocí join() a výsledek vypiš.",
          "en": "Join parts with a comma and space using join() and print the result."
        },
        "answer": "red, blue",
        "starter": "",
        "code": "parts = [\"red\", \"blue\"]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "method": "join",
              "label": ".join()"
            },
            {
              "load": "parts",
              "label": "parts"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "parts": [
                  "red",
                  "blue"
                ]
              },
              "expected": "red, blue"
            },
            {
              "inputs": {
                "parts": [
                  "one"
                ]
              },
              "expected": "one"
            },
            {
              "inputs": {
                "parts": []
              },
              "expected": ""
            }
          ]
        },
        "hint": {
          "cs": "\", \".join(parts)",
          "en": "\", \".join(parts)"
        },
        "why": {
          "cs": "Oddělovač patří pouze mezi položky.",
          "en": "The separator belongs only between items."
        },
        "id": "01-16-i",
        "solution": "print(\", \".join(parts))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Pomocí f-stringu vypiš přesně Price: a cenu na dvě desetinná místa, s mezerou za dvojtečkou.",
          "en": "Use an f-string to print Price: and the price with two decimal places, with a space after the colon."
        },
        "answer": "Price: 2.50",
        "starter": "",
        "code": "price = 2.5",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "JoinedStr",
              "label": "f-string"
            },
            {
              "load": "price",
              "label": "price"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "price": 2.5
              },
              "expected": "Price: 2.50"
            },
            {
              "inputs": {
                "price": 10
              },
              "expected": "Price: 10.00"
            },
            {
              "inputs": {
                "price": 0.125
              },
              "expected": "Price: 0.12"
            }
          ]
        },
        "hint": {
          "cs": "f\"Price: {price:.2f}\"",
          "en": "f\"Price: {price:.2f}\""
        },
        "why": {
          "cs": "Formát .2f určuje zobrazení, ne původní hodnotu.",
          "en": "The .2f format changes display, not the original value."
        },
        "id": "01-16-j",
        "solution": "print(f\"Price: {price:.2f}\")"
      }
    ]
  },
  {
    "id": "01-17",
    "title": {
      "cs": "Třídění a list comprehension",
      "en": "Sorting and list comprehensions"
    },
    "desc": {
      "cs": "Transformace seznamů a výběr prvků.",
      "en": "Transform and filter lists."
    },
    "notes": {
      "cs": [
        "sorted(items) vrátí nový seřazený seznam, items.sort() mění původní seznam a vrací None. reverse=True obrátí pořadí třídění.",
        "List comprehension [expression for item in items] vytvoří nový seznam. Volitelné if za cyklem vybírá pouze prvky splňující podmínku.",
        "min(), max() a sum() jsou vestavěné funkce. min a max bez výchozí hodnoty vyžadují neprázdnou kolekci."
      ],
      "en": [
        "sorted(items) returns a new sorted list, while items.sort() mutates the original and returns None. reverse=True sorts in reverse order.",
        "A list comprehension [expression for item in items] creates a new list. An optional if after the loop keeps only matching elements.",
        "min(), max() and sum() are built-in functions. min and max without a default require a non-empty collection."
      ],
      "example": "values = [3, 1, 2]\nprint(sorted(values))\nprint([n * 2 for n in values if n > 1])"
    },
    "questions": [
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "a = [3, 1, 2]\nprint(sorted(a))",
        "answer": "[1, 2, 3]",
        "hint": {
          "cs": "sorted řadí vzestupně.",
          "en": "sorted orders ascending."
        },
        "why": {
          "cs": "Výsledkem je nový seřazený seznam.",
          "en": "The result is a new sorted list."
        },
        "id": "01-17-a"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "a = [2, 1]\nb = sorted(a)\nprint(a)",
        "answer": "[2, 1]",
        "hint": {
          "cs": "sorted nemění a.",
          "en": "sorted does not mutate a."
        },
        "why": {
          "cs": "Původní pořadí zůstane stejné.",
          "en": "The original order remains."
        },
        "id": "01-17-b"
      },
      {
        "type": "fill",
        "prompt": {
          "cs": "Doplň funkci vracející součet hodnot.",
          "en": "Fill in the function returning the sum."
        },
        "code": "print(____(values))",
        "answer": "sum",
        "hint": {
          "cs": "Název má tři písmena.",
          "en": "The name has three letters."
        },
        "why": {
          "cs": "sum() sčítá prvky.",
          "en": "sum() adds elements."
        },
        "id": "01-17-c"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "print([n * 2 for n in [1, 3, 5]])",
        "answer": "[2, 6, 10]",
        "hint": {
          "cs": "Vynásob každý prvek dvěma.",
          "en": "Double each element."
        },
        "why": {
          "cs": "Comprehension vytváří nový seznam.",
          "en": "A comprehension creates a new list."
        },
        "id": "01-17-d"
      },
      {
        "type": "choice",
        "prompt": {
          "cs": "Co vrací items.sort()?",
          "en": "What does items.sort() return?"
        },
        "options": [
          {
            "cs": "Nový seznam.",
            "en": "A new list."
          },
          {
            "cs": "None",
            "en": "None"
          },
          {
            "cs": "Největší číslo.",
            "en": "The largest number."
          }
        ],
        "answer": 1,
        "hint": {
          "cs": "Metoda mění items na místě.",
          "en": "The method mutates items in place."
        },
        "why": {
          "cs": "Výsledek není seřazený seznam, ten je uložen v items.",
          "en": "The sorted list is stored in items, not returned."
        },
        "id": "01-17-e"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Vypiš seřazený seznam values sestupně pomocí sorted().",
          "en": "Print values sorted in descending order using sorted()."
        },
        "answer": "[3, 2, 1]",
        "starter": "",
        "code": "values = [3, 1, 2]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "sorted",
              "label": "sorted()"
            },
            {
              "load": "values",
              "label": "values"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "values": [
                  3,
                  1,
                  2
                ]
              },
              "expected": "[3, 2, 1]"
            },
            {
              "inputs": {
                "values": []
              },
              "expected": "[]"
            },
            {
              "inputs": {
                "values": [
                  -2,
                  0,
                  3
                ]
              },
              "expected": "[3, 0, -2]"
            }
          ]
        },
        "hint": {
          "cs": "sorted(values, reverse=True)",
          "en": "sorted(values, reverse=True)"
        },
        "why": {
          "cs": "reverse=True obrací směr řazení.",
          "en": "reverse=True reverses the sort order."
        },
        "id": "01-17-f",
        "solution": "print(sorted(values, reverse=True))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Vytvoř a vypiš seznam druhých mocnin values pomocí list comprehension a **.",
          "en": "Create and print the squares of values using a list comprehension and **."
        },
        "answer": "[1, 4, 9]",
        "starter": "",
        "code": "values = [1, 2, 3]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "ListComp",
              "label": "list comprehension"
            },
            {
              "node": "Pow",
              "label": "**"
            },
            {
              "load": "values",
              "label": "values"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "values": [
                  1,
                  2,
                  3
                ]
              },
              "expected": "[1, 4, 9]"
            },
            {
              "inputs": {
                "values": []
              },
              "expected": "[]"
            },
            {
              "inputs": {
                "values": [
                  -3,
                  0
                ]
              },
              "expected": "[9, 0]"
            }
          ]
        },
        "hint": {
          "cs": "[n ** 2 for n in values]",
          "en": "[n ** 2 for n in values]"
        },
        "why": {
          "cs": "Každý vstup má vlastní druhou mocninu.",
          "en": "Each input has its own square."
        },
        "id": "01-17-g",
        "solution": "print([n ** 2 for n in values])"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Pomocí list comprehension vyber pouze kladné hodnoty values a vypiš seznam v původním pořadí.",
          "en": "Use a list comprehension to keep only positive values and print them in original order."
        },
        "answer": "[4, 2]",
        "starter": "",
        "code": "values = [-1, 4, 0, 2]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "ListComp",
              "label": "list comprehension"
            },
            {
              "node": "Gt",
              "label": ">"
            },
            {
              "load": "values",
              "label": "values"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "values": [
                  -1,
                  4,
                  0,
                  2
                ]
              },
              "expected": "[4, 2]"
            },
            {
              "inputs": {
                "values": []
              },
              "expected": "[]"
            },
            {
              "inputs": {
                "values": [
                  0,
                  -3
                ]
              },
              "expected": "[]"
            }
          ]
        },
        "hint": {
          "cs": "[n for n in values if n > 0]",
          "en": "[n for n in values if n > 0]"
        },
        "why": {
          "cs": "Nula není kladná.",
          "en": "Zero is not positive."
        },
        "id": "01-17-h",
        "solution": "print([n for n in values if n > 0])"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Vypiš rozdíl maxima a minima neprázdného values pomocí max(), min() a -.",
          "en": "Print the difference between the maximum and minimum of non-empty values using max(), min() and -."
        },
        "answer": "8",
        "starter": "",
        "code": "values = [3, 9, 1]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "min",
              "label": "min()"
            },
            {
              "call": "max",
              "label": "max()"
            },
            {
              "node": "Sub",
              "label": "-"
            },
            {
              "load": "values",
              "label": "values"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "values": [
                  3,
                  9,
                  1
                ]
              },
              "expected": "8"
            },
            {
              "inputs": {
                "values": [
                  7
                ]
              },
              "expected": "0"
            },
            {
              "inputs": {
                "values": [
                  -8,
                  -2,
                  0
                ]
              },
              "expected": "8"
            }
          ]
        },
        "hint": {
          "cs": "max(values) - min(values)",
          "en": "max(values) - min(values)"
        },
        "why": {
          "cs": "Rozpětí měří rozdíl krajních hodnot.",
          "en": "The range measures the difference between extremes."
        },
        "id": "01-17-i",
        "solution": "print(max(values) - min(values))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Seřaď připravený seznam values na místě pomocí sort() a vypiš ho.",
          "en": "Sort values in place using sort() and print it."
        },
        "answer": "[1, 2, 3]",
        "starter": "",
        "code": "values = [3, 1, 2]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "method": "sort",
              "label": ".sort()"
            },
            {
              "load": "values",
              "label": "values"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "values": [
                  3,
                  1,
                  2
                ]
              },
              "expected": "[1, 2, 3]",
              "state": {
                "values": [
                  1,
                  2,
                  3
                ]
              }
            },
            {
              "inputs": {
                "values": []
              },
              "expected": "[]",
              "state": {
                "values": []
              }
            },
            {
              "inputs": {
                "values": [
                  2,
                  -1
                ]
              },
              "expected": "[-1, 2]",
              "state": {
                "values": [
                  -1,
                  2
                ]
              }
            }
          ]
        },
        "hint": {
          "cs": "values.sort(), pak print(values).",
          "en": "values.sort(), then print(values)."
        },
        "why": {
          "cs": "Ověřuje se i změna původního seznamu.",
          "en": "The original list mutation is also checked."
        },
        "id": "01-17-j",
        "solution": "values.sort()\nprint(values)"
      }
    ]
  },
  {
    "id": "01-18",
    "title": {
      "cs": "Výjimky a ošetření chyb",
      "en": "Exceptions and error handling"
    },
    "desc": {
      "cs": "try, except a bezpečné zpracování vstupů.",
      "en": "try, except and safe input handling."
    },
    "notes": {
      "cs": [
        "Výjimka je chyba vzniklá během běhu programu. try spustí blok a except zachytí vybraný typ výjimky. Používej konkrétní typ místo holého except.",
        "ValueError nastane například při int(\"abc\"), ZeroDivisionError při dělení nulou, KeyError při neexistujícím klíči. Nezakrývej chyby, které neumíš řešit.",
        "else u try běží, když výjimka nenastala. finally slouží k úklidu bez ohledu na výsledek běhu."
      ],
      "en": [
        "An exception is an error during execution. try runs a block and except handles a selected exception type. Prefer specific exception types to a bare except.",
        "ValueError can occur with int(\"abc\"), ZeroDivisionError with division by zero, KeyError with a missing key. Do not hide errors you cannot handle.",
        "A try's else runs if no exception occurred. finally performs cleanup regardless of the outcome."
      ],
      "example": "try:\n    n = int(\"abc\")\nexcept ValueError:\n    print(\"Invalid\")"
    },
    "questions": [
      {
        "type": "choice",
        "prompt": {
          "cs": "Jakou výjimku vyvolá int(\"abc\")?",
          "en": "Which exception does int(\"abc\") raise?"
        },
        "options": [
          {
            "cs": "KeyError",
            "en": "KeyError"
          },
          {
            "cs": "ValueError",
            "en": "ValueError"
          },
          {
            "cs": "ZeroDivisionError",
            "en": "ZeroDivisionError"
          }
        ],
        "answer": 1,
        "hint": {
          "cs": "Převod má neplatnou hodnotu.",
          "en": "The conversion has an invalid value."
        },
        "why": {
          "cs": "Text abc není zápis celého čísla.",
          "en": "abc is not an integer representation."
        },
        "id": "01-18-a"
      },
      {
        "type": "fill",
        "prompt": {
          "cs": "Doplň typ výjimky pro dělení nulou.",
          "en": "Fill in the exception type for division by zero."
        },
        "code": "try:\n    print(1 / 0)\nexcept ____:\n    print(\"Error\")",
        "answer": "ZeroDivisionError",
        "hint": {
          "cs": "Název popisuje dělení nulou.",
          "en": "The name describes division by zero."
        },
        "why": {
          "cs": "Python vyvolá ZeroDivisionError.",
          "en": "Python raises ZeroDivisionError."
        },
        "id": "01-18-b"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "try:\n    print(int(\"x\"))\nexcept ValueError:\n    print(\"Invalid\")",
        "answer": "Invalid",
        "hint": {
          "cs": "Převod x selže.",
          "en": "Converting x fails."
        },
        "why": {
          "cs": "Vykoná se except.",
          "en": "The except block runs."
        },
        "id": "01-18-c"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "try:\n    n = int(\"3\")\nexcept ValueError:\n    print(\"Bad\")\nelse:\n    print(n)",
        "answer": "3",
        "hint": {
          "cs": "Převod uspěje.",
          "en": "Conversion succeeds."
        },
        "why": {
          "cs": "else běží, pokud try nevyvolalo výjimku.",
          "en": "else runs when try raises no exception."
        },
        "id": "01-18-d"
      },
      {
        "type": "choice",
        "prompt": {
          "cs": "Kdy se běžně vykoná finally?",
          "en": "When does finally normally execute?"
        },
        "options": [
          {
            "cs": "Jen při úspěchu.",
            "en": "Only on success."
          },
          {
            "cs": "Jen při chybě.",
            "en": "Only on error."
          },
          {
            "cs": "Při opuštění try, i při chybě.",
            "en": "When leaving try, including on error."
          }
        ],
        "answer": 2,
        "hint": {
          "cs": "Slouží k úklidu.",
          "en": "It is for cleanup."
        },
        "why": {
          "cs": "finally se běžně vykoná v obou situacích.",
          "en": "finally normally runs in both situations."
        },
        "id": "01-18-e"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Převeď text na int a vypiš číslo. Pokud převod selže, zachyť ValueError a vypiš Invalid.",
          "en": "Convert text to int and print the number. If conversion fails, catch ValueError and print Invalid."
        },
        "answer": "12",
        "starter": "",
        "code": "text = \"12\"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Try",
              "label": "try"
            },
            {
              "node": "ExceptHandler",
              "label": "except"
            },
            {
              "load": "ValueError",
              "label": "ValueError"
            },
            {
              "call": "int",
              "label": "int()"
            },
            {
              "load": "text",
              "label": "text"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "text": "12"
              },
              "expected": "12"
            },
            {
              "inputs": {
                "text": "abc"
              },
              "expected": "Invalid"
            },
            {
              "inputs": {
                "text": "-7"
              },
              "expected": "-7"
            }
          ]
        },
        "hint": {
          "cs": "try: print(int(text)); except ValueError: print(\"Invalid\").",
          "en": "try: print(int(text)); except ValueError: print(\"Invalid\")."
        },
        "why": {
          "cs": "Platný i neplatný vstup se zpracují předvídatelně.",
          "en": "Valid and invalid inputs are handled predictably."
        },
        "id": "01-18-f",
        "solution": "try:\n    print(int(text))\nexcept ValueError:\n    print(\"Invalid\")"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Vypiš a / b. Při dělení nulou zachyť ZeroDivisionError a vypiš Error.",
          "en": "Print a / b. Catch ZeroDivisionError and print Error when dividing by zero."
        },
        "answer": "3.0",
        "starter": "",
        "code": "a = 6\nb = 2",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Try",
              "label": "try"
            },
            {
              "load": "ZeroDivisionError",
              "label": "ZeroDivisionError"
            },
            {
              "node": "Div",
              "label": "/"
            },
            {
              "load": "a",
              "label": "a"
            },
            {
              "load": "b",
              "label": "b"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "a": 6,
                "b": 2
              },
              "expected": "3.0"
            },
            {
              "inputs": {
                "a": 5,
                "b": 0
              },
              "expected": "Error"
            },
            {
              "inputs": {
                "a": 0,
                "b": 4
              },
              "expected": "0.0"
            }
          ]
        },
        "hint": {
          "cs": "Zachyť konkrétní výjimku ZeroDivisionError.",
          "en": "Catch the specific ZeroDivisionError exception."
        },
        "why": {
          "cs": "Dělení nulou již nezastaví program nečekaně.",
          "en": "Division by zero no longer stops the program unexpectedly."
        },
        "id": "01-18-g",
        "solution": "try:\n    print(a / b)\nexcept ZeroDivisionError:\n    print(\"Error\")"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Přistup k data[key] a vypiš hodnotu. Zachyť KeyError a vypiš Missing, když klíč chybí.",
          "en": "Access data[key] and print the value. Catch KeyError and print Missing if absent."
        },
        "answer": "3",
        "starter": "",
        "code": "data = {\"a\": 3}\nkey = \"a\"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Try",
              "label": "try"
            },
            {
              "load": "KeyError",
              "label": "KeyError"
            },
            {
              "node": "Subscript",
              "label": "index"
            },
            {
              "load": "data",
              "label": "data"
            },
            {
              "load": "key",
              "label": "key"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "data": {
                  "a": 3
                },
                "key": "a"
              },
              "expected": "3"
            },
            {
              "inputs": {
                "data": {
                  "a": 3
                },
                "key": "b"
              },
              "expected": "Missing"
            },
            {
              "inputs": {
                "data": {
                  "x": 0
                },
                "key": "x"
              },
              "expected": "0"
            }
          ]
        },
        "hint": {
          "cs": "Zkus data[key] uvnitř try.",
          "en": "Try data[key] inside try."
        },
        "why": {
          "cs": "Zachycuje se pouze očekávaný problém.",
          "en": "Only the expected problem is handled."
        },
        "id": "01-18-h",
        "solution": "try:\n    print(data[key])\nexcept KeyError:\n    print(\"Missing\")"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Načti jeden řádek input() bez výzvy, převeď na int a vypiš. Neplatný vstup ošetři přes ValueError výpisem Invalid.",
          "en": "Read one input() line without a prompt, convert to int and print. Handle invalid input with ValueError by printing Invalid."
        },
        "answer": "8",
        "starter": "",
        "code": "",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Try",
              "label": "try"
            },
            {
              "load": "ValueError",
              "label": "ValueError"
            },
            {
              "call": "input",
              "label": "input()"
            },
            {
              "call": "int",
              "label": "int()"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {},
              "expected": "8",
              "stdin": [
                "8"
              ]
            },
            {
              "inputs": {},
              "expected": "Invalid",
              "stdin": [
                "hello"
              ]
            },
            {
              "inputs": {},
              "expected": "0",
              "stdin": [
                "0"
              ]
            }
          ]
        },
        "hint": {
          "cs": "Převod input() patří do try.",
          "en": "Put input() conversion in try."
        },
        "why": {
          "cs": "Výjimka umožní užitečnou reakci na špatný vstup.",
          "en": "An exception enables helpful handling of invalid input."
        },
        "id": "01-18-i",
        "solution": "try:\n    print(int(input()))\nexcept ValueError:\n    print(\"Invalid\")"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Použij try a except ValueError. Vypiš součet platných celých čísel v texts, neplatná přeskoč.",
          "en": "Use try and except ValueError. Print the sum of valid integers in texts, skipping invalid entries."
        },
        "answer": "3",
        "starter": "",
        "code": "texts = [\"1\", \"x\", \"2\"]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Try",
              "label": "try"
            },
            {
              "node": "For",
              "label": "for"
            },
            {
              "call": "int",
              "label": "int()"
            },
            {
              "load": "ValueError",
              "label": "ValueError"
            },
            {
              "load": "texts",
              "label": "texts"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "texts": [
                  "1",
                  "x",
                  "2"
                ]
              },
              "expected": "3"
            },
            {
              "inputs": {
                "texts": [
                  "x",
                  ""
                ]
              },
              "expected": "0"
            },
            {
              "inputs": {
                "texts": [
                  "-3",
                  "5"
                ]
              },
              "expected": "2"
            }
          ]
        },
        "hint": {
          "cs": "V cyklu přičti int(text); při ValueError použij pass (nic nedělej).",
          "en": "In a loop add int(text); use pass (do nothing) on ValueError."
        },
        "why": {
          "cs": "Jedna špatná položka nezastaví zpracování seznamu.",
          "en": "One invalid item does not stop the rest."
        },
        "id": "01-18-j",
        "solution": "total = 0\nfor text in texts:\n    try:\n        total += int(text)\n    except ValueError:\n        pass\nprint(total)"
      }
    ]
  },
  {
    "id": "01-19",
    "title": {
      "cs": "Moduly a standardní knihovna",
      "en": "Modules and the standard library"
    },
    "desc": {
      "cs": "import, math a statistics.",
      "en": "import, math and statistics."
    },
    "notes": {
      "cs": [
        "Modul je soubor s Python kódem a jmenným prostorem. import math načte modul; math.sqrt(9) volá jeho funkci. from math import sqrt umožní volat sqrt přímo.",
        "math.floor(x) zaokrouhluje dolů, math.ceil(x) nahoru a math.sqrt(x) počítá odmocninu z nezáporného čísla. math.pi je konstanta.",
        "statistics.mean(values) vypočítá aritmetický průměr a statistics.median(values) medián. Obě vyžadují neprázdná data. Pro úlohy používej standardní knihovnu, bez instalace balíčků."
      ],
      "en": [
        "A module is a file of Python code and a namespace. import math loads the module; math.sqrt(9) calls its function. from math import sqrt permits direct sqrt calls.",
        "math.floor(x) rounds down, math.ceil(x) rounds up and math.sqrt(x) computes a square root of a non-negative number. math.pi is a constant.",
        "statistics.mean(values) calculates an arithmetic mean and statistics.median(values) a median. Both require non-empty data. Use the standard library for these exercises; no packages need installing."
      ],
      "example": "import math\nimport statistics\nprint(math.sqrt(16))\nprint(statistics.mean([1, 2, 3]))"
    },
    "questions": [
      {
        "type": "fill",
        "prompt": {
          "cs": "Doplň klíčové slovo pro načtení modulu.",
          "en": "Fill in the keyword for loading a module."
        },
        "code": "____ math",
        "answer": "import",
        "hint": {
          "cs": "Načti jmenný prostor modulu.",
          "en": "Load the module namespace."
        },
        "why": {
          "cs": "import zpřístupní modul.",
          "en": "import makes a module available."
        },
        "id": "01-19-a"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "import math\nprint(math.sqrt(25))",
        "answer": "5.0",
        "hint": {
          "cs": "Odmocnina z 25 je 5.",
          "en": "The square root of 25 is 5."
        },
        "why": {
          "cs": "math.sqrt vrací float.",
          "en": "math.sqrt returns a float."
        },
        "id": "01-19-b"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "import math\nprint(math.floor(-1.2))",
        "answer": "-2",
        "hint": {
          "cs": "Dolů znamená směrem k menším číslům.",
          "en": "Down means toward smaller numbers."
        },
        "why": {
          "cs": "-2 je největší celé číslo nepřevyšující -1.2.",
          "en": "-2 is the greatest integer not exceeding -1.2."
        },
        "id": "01-19-c"
      },
      {
        "type": "choice",
        "prompt": {
          "cs": "Který zápis volá funkci ceil po import math?",
          "en": "Which expression calls ceil after import math?"
        },
        "options": [
          {
            "cs": "math.ceil(2.1)",
            "en": "math.ceil(2.1)"
          },
          {
            "cs": "ceil.math(2.1)",
            "en": "ceil.math(2.1)"
          },
          {
            "cs": "math(ceil(2.1))",
            "en": "math(ceil(2.1))"
          }
        ],
        "answer": 0,
        "hint": {
          "cs": "Modul je před tečkou.",
          "en": "The module precedes the dot."
        },
        "why": {
          "cs": "Tečka vybírá funkci z modulu.",
          "en": "The dot selects a function from the module."
        },
        "id": "01-19-d"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "import statistics\nprint(statistics.median([1, 9, 3]))",
        "answer": "3",
        "hint": {
          "cs": "Seřaď hodnoty a vyber prostřední.",
          "en": "Sort the values and choose the middle one."
        },
        "why": {
          "cs": "Medián je 3.",
          "en": "The median is 3."
        },
        "id": "01-19-e"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Importuj math a pomocí math.ceil() vypiš nejmenší celé číslo alespoň x.",
          "en": "Import math and print the smallest integer at least x using math.ceil()."
        },
        "answer": "3",
        "starter": "",
        "code": "x = 2.1",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Import",
              "label": "import math"
            },
            {
              "method": "ceil",
              "label": ".ceil()"
            },
            {
              "load": "x",
              "label": "x"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "x": 2.1
              },
              "expected": "3"
            },
            {
              "inputs": {
                "x": -1.2
              },
              "expected": "-1"
            },
            {
              "inputs": {
                "x": 4
              },
              "expected": "4"
            }
          ]
        },
        "hint": {
          "cs": "import math; print(math.ceil(x)).",
          "en": "import math; print(math.ceil(x))."
        },
        "why": {
          "cs": "ceil zaokrouhluje směrem nahoru.",
          "en": "ceil rounds upward."
        },
        "id": "01-19-f",
        "solution": "import math\nprint(math.ceil(x))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Importuj math a vypiš odmocninu z nezáporného n pomocí math.sqrt().",
          "en": "Import math and print the square root of non-negative n using math.sqrt()."
        },
        "answer": "4.0",
        "starter": "",
        "code": "n = 16",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Import",
              "label": "import math"
            },
            {
              "method": "sqrt",
              "label": ".sqrt()"
            },
            {
              "load": "n",
              "label": "n"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "n": 16
              },
              "expected": "4.0"
            },
            {
              "inputs": {
                "n": 0
              },
              "expected": "0.0"
            },
            {
              "inputs": {
                "n": 81
              },
              "expected": "9.0"
            }
          ]
        },
        "hint": {
          "cs": "math.sqrt(n)",
          "en": "math.sqrt(n)"
        },
        "why": {
          "cs": "Odmocnina má i pro celé výsledky typ float.",
          "en": "The square root is a float even for whole-valued results."
        },
        "id": "01-19-g",
        "solution": "import math\nprint(math.sqrt(n))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Importuj statistics a pomocí statistics.mean() vypiš průměr neprázdného values.",
          "en": "Import statistics and print the mean of non-empty values using statistics.mean()."
        },
        "answer": "2",
        "starter": "",
        "code": "values = [1, 2, 3]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Import",
              "label": "import statistics"
            },
            {
              "method": "mean",
              "label": ".mean()"
            },
            {
              "load": "values",
              "label": "values"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "values": [
                  1,
                  2,
                  3
                ]
              },
              "expected": "2"
            },
            {
              "inputs": {
                "values": [
                  1,
                  2
                ]
              },
              "expected": "1.5"
            },
            {
              "inputs": {
                "values": [
                  10
                ]
              },
              "expected": "10"
            }
          ]
        },
        "hint": {
          "cs": "statistics.mean(values)",
          "en": "statistics.mean(values)"
        },
        "why": {
          "cs": "Aritmetický průměr je součet dělený počtem prvků.",
          "en": "Arithmetic mean is the sum divided by the count."
        },
        "id": "01-19-h",
        "solution": "import statistics\nprint(statistics.mean(values))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Importuj statistics a vypiš medián neprázdného values pomocí median().",
          "en": "Import statistics and print the median of non-empty values using median()."
        },
        "answer": "3",
        "starter": "",
        "code": "values = [9, 1, 3]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Import",
              "label": "import statistics"
            },
            {
              "method": "median",
              "label": ".median()"
            },
            {
              "load": "values",
              "label": "values"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "values": [
                  9,
                  1,
                  3
                ]
              },
              "expected": "3"
            },
            {
              "inputs": {
                "values": [
                  1,
                  3
                ]
              },
              "expected": "2.0"
            },
            {
              "inputs": {
                "values": [
                  100
                ]
              },
              "expected": "100"
            }
          ]
        },
        "hint": {
          "cs": "statistics.median(values)",
          "en": "statistics.median(values)"
        },
        "why": {
          "cs": "U sudého počtu prvků je medián průměr dvou prostředních.",
          "en": "For even counts, the median averages the two middle values."
        },
        "id": "01-19-i",
        "solution": "import statistics\nprint(statistics.median(values))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Importuj math a pomocí math.ceil() vypiš počet krabic po capacity kusech potřebný pro count kusů. capacity je kladná.",
          "en": "Import math and use math.ceil() to print the number of boxes of capacity needed for count items. capacity is positive."
        },
        "answer": "4",
        "starter": "",
        "code": "count = 17\ncapacity = 5",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Import",
              "label": "import math"
            },
            {
              "method": "ceil",
              "label": ".ceil()"
            },
            {
              "node": "Div",
              "label": "/"
            },
            {
              "load": "count",
              "label": "count"
            },
            {
              "load": "capacity",
              "label": "capacity"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "count": 17,
                "capacity": 5
              },
              "expected": "4"
            },
            {
              "inputs": {
                "count": 20,
                "capacity": 5
              },
              "expected": "4"
            },
            {
              "inputs": {
                "count": 0,
                "capacity": 3
              },
              "expected": "0"
            }
          ]
        },
        "hint": {
          "cs": "math.ceil(count / capacity)",
          "en": "math.ceil(count / capacity)"
        },
        "why": {
          "cs": "I poslední neúplná krabice se počítá.",
          "en": "The final partial box counts too."
        },
        "id": "01-19-j",
        "solution": "import math\nprint(math.ceil(count / capacity))"
      }
    ]
  },
  {
    "id": "01-20",
    "title": {
      "cs": "Soubory a JSON",
      "en": "Files and JSON"
    },
    "desc": {
      "cs": "Čtení, zápis a strukturovaná data.",
      "en": "Reading, writing and structured data."
    },
    "notes": {
      "cs": [
        "with open(\"data.txt\", encoding=\"utf-8\") as file: otevře soubor pro čtení a po bloku jej automaticky zavře. file.read() vrátí celý text. Režim \"w\" soubor vytvoří nebo přepíše.",
        "V úlohách se soubory používáme dočasné testovací soubory vytvořené pro každý pokus; nezapisuj mimo ně. Při skutečném vývoji vždy zvaž, zda smíš existující soubor přepsat.",
        "JSON je textový formát pro strukturovaná data. json.loads(text) převede JSON text na Python hodnoty, json.dumps(value) vytvoří JSON text. JSON používá true, false a null; Python True, False a None."
      ],
      "en": [
        "with open(\"data.txt\", encoding=\"utf-8\") as file: opens a file for reading and closes it after the block. file.read() returns all text. Mode \"w\" creates or overwrites a file.",
        "File exercises use temporary test files created for each attempt; do not write outside them. In real development, always consider whether you may overwrite an existing file.",
        "JSON is a text format for structured data. json.loads(text) converts JSON text to Python values, json.dumps(value) creates JSON text. JSON uses true, false and null; Python uses True, False and None."
      ],
      "example": "import json\ndata = json.loads('{\"count\": 3}')\nprint(data[\"count\"])\nwith open(\"data.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"Hello\")"
    },
    "questions": [
      {
        "type": "choice",
        "prompt": {
          "cs": "Který režim open() přepíše existující soubor?",
          "en": "Which open() mode overwrites an existing file?"
        },
        "options": [
          {
            "cs": "r",
            "en": "r"
          },
          {
            "cs": "w",
            "en": "w"
          },
          {
            "cs": "Pouze encoding",
            "en": "Only encoding"
          }
        ],
        "answer": 1,
        "hint": {
          "cs": "w znamená write.",
          "en": "w means write."
        },
        "why": {
          "cs": "Režim w může původní obsah smazat.",
          "en": "Mode w can erase existing content."
        },
        "id": "01-20-a"
      },
      {
        "type": "fill",
        "prompt": {
          "cs": "Doplň klíčové slovo pro automatické zavření souboru.",
          "en": "Fill in the keyword for automatic file closing."
        },
        "code": "____ open(\"data.txt\", encoding=\"utf-8\") as file:\n    text = file.read()",
        "answer": "with",
        "hint": {
          "cs": "Jde o kontextový blok.",
          "en": "It is a context block."
        },
        "why": {
          "cs": "with zavře soubor při opuštění bloku.",
          "en": "with closes the file when leaving the block."
        },
        "id": "01-20-b"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "import json\nprint(json.loads('{\"count\": 3}')[\"count\"])",
        "answer": "3",
        "hint": {
          "cs": "loads vytvoří slovník.",
          "en": "loads creates a dictionary."
        },
        "why": {
          "cs": "Klíč count má hodnotu 3.",
          "en": "The count key holds 3."
        },
        "id": "01-20-c"
      },
      {
        "type": "choice",
        "prompt": {
          "cs": "Co vrací json.dumps()?",
          "en": "What does json.dumps() return?"
        },
        "options": [
          {
            "cs": "JSON text.",
            "en": "JSON text."
          },
          {
            "cs": "Otevřený soubor.",
            "en": "An open file."
          },
          {
            "cs": "Vždy číslo.",
            "en": "Always a number."
          }
        ],
        "answer": 0,
        "hint": {
          "cs": "dumps serializuje hodnotu.",
          "en": "dumps serializes a value."
        },
        "why": {
          "cs": "Výsledkem je řetězec ve formátu JSON.",
          "en": "The result is a JSON string."
        },
        "id": "01-20-d"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "import json\nprint(json.loads(\"true\"))",
        "answer": "True",
        "hint": {
          "cs": "JSON true se převádí na bool.",
          "en": "JSON true converts to bool."
        },
        "why": {
          "cs": "Python zobrazí True s velkým T.",
          "en": "Python prints True with a capital T."
        },
        "id": "01-20-e"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Přečti testovací soubor data.txt pomocí with a read() a vypiš jeho obsah bez dalšího nového řádku, použij end=\"\".",
          "en": "Read test file data.txt using with and read() and print its content without an extra newline using end=\"\"."
        },
        "answer": "Hello",
        "starter": "",
        "code": "",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "With",
              "label": "with"
            },
            {
              "call": "open",
              "label": "open()"
            },
            {
              "method": "read",
              "label": ".read()"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {},
              "expected": "Hello",
              "files": {
                "data.txt": "Hello"
              },
              "fileCheck": {
                "data.txt": "Hello"
              }
            },
            {
              "inputs": {},
              "expected": "Python",
              "files": {
                "data.txt": "Python"
              },
              "fileCheck": {
                "data.txt": "Python"
              }
            },
            {
              "inputs": {},
              "expected": "",
              "files": {
                "data.txt": ""
              },
              "fileCheck": {
                "data.txt": ""
              }
            }
          ]
        },
        "hint": {
          "cs": "with open(..., encoding=\"utf-8\") as file: print(file.read(), end=\"\").",
          "en": "with open(..., encoding=\"utf-8\") as file: print(file.read(), end=\"\")."
        },
        "why": {
          "cs": "Soubor se zavře a obsah zůstane beze změny.",
          "en": "The file is closed and its content stays unchanged."
        },
        "id": "01-20-f",
        "solution": "with open(\"data.txt\", encoding=\"utf-8\") as file:\n    print(file.read(), end=\"\")"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Pomocí with zapiš text do result.txt v režimu w a vypiš Done. Nepřidávej nový řádek do souboru.",
          "en": "Use with to write text to result.txt in w mode and print Done. Do not add a newline to the file."
        },
        "answer": "Done",
        "starter": "",
        "code": "text = \"Hello\"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "With",
              "label": "with"
            },
            {
              "call": "open",
              "label": "open()"
            },
            {
              "method": "write",
              "label": ".write()"
            },
            {
              "load": "text",
              "label": "text"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "text": "Hello"
              },
              "expected": "Done",
              "files": {
                "result.txt": "old"
              },
              "fileCheck": {
                "result.txt": "Hello"
              }
            },
            {
              "inputs": {
                "text": ""
              },
              "expected": "Done",
              "files": {
                "result.txt": "old"
              },
              "fileCheck": {
                "result.txt": ""
              }
            },
            {
              "inputs": {
                "text": "Čau"
              },
              "expected": "Done",
              "files": {},
              "fileCheck": {
                "result.txt": "Čau"
              }
            }
          ]
        },
        "hint": {
          "cs": "open(\"result.txt\", \"w\", encoding=\"utf-8\"); file.write(text).",
          "en": "open(\"result.txt\", \"w\", encoding=\"utf-8\"); file.write(text)."
        },
        "why": {
          "cs": "Kontrola ověřuje skutečný zapsaný obsah.",
          "en": "The check verifies the actual written content."
        },
        "id": "01-20-g",
        "solution": "with open(\"result.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(text)\nprint(\"Done\")"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Importuj json, načti payload pomocí json.loads() a vypiš hodnotu count.",
          "en": "Import json, parse payload using json.loads() and print count."
        },
        "answer": "5",
        "starter": "",
        "code": "payload = \"{\\\"count\\\": 5}\"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Import",
              "label": "import json"
            },
            {
              "method": "loads",
              "label": ".loads()"
            },
            {
              "node": "Subscript",
              "label": "index"
            },
            {
              "load": "payload",
              "label": "payload"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "payload": "{\"count\": 5}"
              },
              "expected": "5"
            },
            {
              "inputs": {
                "payload": "{\"count\": 0}"
              },
              "expected": "0"
            },
            {
              "inputs": {
                "payload": "{\"count\": 12, \"ok\": true}"
              },
              "expected": "12"
            }
          ]
        },
        "hint": {
          "cs": "json.loads(payload)[\"count\"]",
          "en": "json.loads(payload)[\"count\"]"
        },
        "why": {
          "cs": "Strukturovaný text se převede na slovník.",
          "en": "Structured text becomes a dictionary."
        },
        "id": "01-20-h",
        "solution": "import json\nprint(json.loads(payload)[\"count\"])"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Importuj json a vypiš JSON reprezentaci připraveného seznamu values pomocí json.dumps().",
          "en": "Import json and print the JSON representation of values using json.dumps()."
        },
        "answer": "[1, 2]",
        "starter": "",
        "code": "values = [1, 2]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Import",
              "label": "import json"
            },
            {
              "method": "dumps",
              "label": ".dumps()"
            },
            {
              "load": "values",
              "label": "values"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "values": [
                  1,
                  2
                ]
              },
              "expected": "[1, 2]"
            },
            {
              "inputs": {
                "values": []
              },
              "expected": "[]"
            },
            {
              "inputs": {
                "values": [
                  true,
                  null
                ]
              },
              "expected": "[true, null]"
            }
          ]
        },
        "hint": {
          "cs": "json.dumps(values)",
          "en": "json.dumps(values)"
        },
        "why": {
          "cs": "JSON má vlastní zápis logických a prázdných hodnot.",
          "en": "JSON has its own Boolean and null notation."
        },
        "id": "01-20-i",
        "solution": "import json\nprint(json.dumps(values))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Přečti testovací data.json pomocí with a json.load(file), vypiš součet čísel pod klíčem values.",
          "en": "Read test file data.json using with and json.load(file), then print the sum of numbers under values."
        },
        "answer": "6",
        "starter": "",
        "code": "",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "With",
              "label": "with"
            },
            {
              "call": "open",
              "label": "open()"
            },
            {
              "method": "load",
              "label": ".load()"
            },
            {
              "call": "sum",
              "label": "sum()"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {},
              "expected": "6",
              "files": {
                "data.json": "{\"values\":[1,2,3]}"
              }
            },
            {
              "inputs": {},
              "expected": "0",
              "files": {
                "data.json": "{\"values\":[]}"
              }
            },
            {
              "inputs": {},
              "expected": "-2",
              "files": {
                "data.json": "{\"values\":[-5,3]}"
              }
            }
          ]
        },
        "hint": {
          "cs": "data = json.load(file); sum(data[\"values\"]).",
          "en": "data = json.load(file); sum(data[\"values\"])."
        },
        "why": {
          "cs": "json.load čte přímo ze souboru, loads z textu.",
          "en": "json.load reads from a file, loads from a string."
        },
        "id": "01-20-j",
        "solution": "import json\nwith open(\"data.json\", encoding=\"utf-8\") as file:\n    data = json.load(file)\nprint(sum(data[\"values\"]))"
      }
    ]
  },
  {
    "id": "01-21",
    "title": {
      "cs": "Funkce do hloubky",
      "en": "Functions in depth"
    },
    "desc": {
      "cs": "Výchozí argumenty, lokální proměnné a rozklad problému.",
      "en": "Default arguments, local variables and decomposition."
    },
    "notes": {
      "cs": [
        "Parametr s výchozí hodnotou, například def total(price, quantity=1), je volitelný. Při volání můžeš zadat quantity podle jména.",
        "Proměnné vytvořené uvnitř funkce jsou obvykle lokální. Rozděl složitou funkci na menší funkce a testuj je nezávislým voláním."
      ],
      "en": [
        "A parameter with a default, e.g. def total(price, quantity=1), is optional. Calls can supply quantity by name.",
        "Variables created inside a function are usually local. Break complex functions into smaller functions and test them independently."
      ],
      "example": "def subtotal(price, quantity=1):\n    return price * quantity\n\nprint(subtotal(5))\nprint(subtotal(5, quantity=3))"
    },
    "questions": [
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "def power(n, exponent=2):\n    return n ** exponent\nprint(power(4))",
        "answer": "16",
        "hint": {
          "cs": "Exponent nebyl předán.",
          "en": "The exponent was omitted."
        },
        "why": {
          "cs": "Použije se výchozí hodnota 2.",
          "en": "The default value 2 is used."
        },
        "id": "01-21-a"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "def calc(a, b=2):\n    return a * b\nprint(calc(3, b=4))",
        "answer": "12",
        "hint": {
          "cs": "Pojmenovaný argument přepíše výchozí hodnotu.",
          "en": "The keyword argument overrides the default."
        },
        "why": {
          "cs": "b je při tomto volání 4.",
          "en": "b is 4 in this call."
        },
        "id": "01-21-b"
      },
      {
        "type": "choice",
        "prompt": {
          "cs": "Kde je obvykle dostupná proměnná vytvořená uvnitř funkce?",
          "en": "Where is a variable created inside a function normally available?"
        },
        "options": [
          {
            "cs": "V každé jiné funkci.",
            "en": "In every other function."
          },
          {
            "cs": "V těle dané funkce.",
            "en": "Inside that function."
          },
          {
            "cs": "Jen v JSON.",
            "en": "Only in JSON."
          }
        ],
        "answer": 1,
        "hint": {
          "cs": "Rozlišuj lokální a vnější prostor.",
          "en": "Distinguish local and outer scope."
        },
        "why": {
          "cs": "Lokální proměnná nemusí existovat mimo funkci.",
          "en": "A local variable need not exist outside the function."
        },
        "id": "01-21-c"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "x = 9\ndef f():\n    x = 2\n    return x\nprint(x)",
        "answer": "9",
        "hint": {
          "cs": "Lokální přiřazení nemění vnější x.",
          "en": "Local assignment does not change the outer x."
        },
        "why": {
          "cs": "Vnější hodnota zůstává 9.",
          "en": "The outer value remains 9."
        },
        "id": "01-21-d"
      },
      {
        "type": "fill",
        "prompt": {
          "cs": "Doplň příkaz předávající výsledek volajícímu.",
          "en": "Fill in the statement returning a result."
        },
        "code": "def square(n):\n    ____ n * n",
        "answer": "return",
        "hint": {
          "cs": "Nejde o print().",
          "en": "It is not print()."
        },
        "why": {
          "cs": "return umožňuje výsledek dále použít.",
          "en": "return allows the result to be reused."
        },
        "id": "01-21-e"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Definuj total(price, quantity=1), která vrátí součin. Vypiš total(price).",
          "en": "Define total(price, quantity=1) returning the product. Print total(price)."
        },
        "answer": "5",
        "starter": "",
        "code": "price = 5",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "function": "total",
              "label": "def total"
            },
            {
              "node": "Return",
              "label": "return"
            },
            {
              "node": "Mult",
              "label": "*"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "price": 5
              },
              "expected": "5",
              "functionCheck": {
                "name": "total",
                "args": [
                  4,
                  3
                ],
                "expected": 12
              }
            },
            {
              "inputs": {
                "price": 9
              },
              "expected": "9",
              "functionCheck": {
                "name": "total",
                "args": [
                  7
                ],
                "expected": 7
              }
            },
            {
              "inputs": {
                "price": 0
              },
              "expected": "0",
              "functionCheck": {
                "name": "total",
                "args": [
                  8,
                  0
                ],
                "expected": 0
              }
            }
          ]
        },
        "hint": {
          "cs": "Výchozí quantity nastav na 1.",
          "en": "Set default quantity to 1."
        },
        "why": {
          "cs": "Testuje se volání s výchozím i vlastním argumentem.",
          "en": "Both default and explicit arguments are tested."
        },
        "id": "01-21-f",
        "solution": "def total(price, quantity=1):\n    return price * quantity\nprint(total(price))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Definuj clamp(n, low, high), která omezí n na interval low až high včetně. Vypiš clamp(value, 0, 10).",
          "en": "Define clamp(n, low, high) restricting n to the inclusive interval low to high. Print clamp(value, 0, 10)."
        },
        "answer": "10",
        "starter": "",
        "code": "value = 15",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "function": "clamp",
              "label": "def clamp"
            },
            {
              "node": "Return",
              "label": "return"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "value": 15
              },
              "expected": "10",
              "functionCheck": {
                "name": "clamp",
                "args": [
                  -2,
                  1,
                  5
                ],
                "expected": 1
              }
            },
            {
              "inputs": {
                "value": -3
              },
              "expected": "0",
              "functionCheck": {
                "name": "clamp",
                "args": [
                  4,
                  2,
                  7
                ],
                "expected": 4
              }
            },
            {
              "inputs": {
                "value": 6
              },
              "expected": "6",
              "functionCheck": {
                "name": "clamp",
                "args": [
                  20,
                  2,
                  9
                ],
                "expected": 9
              }
            }
          ]
        },
        "hint": {
          "cs": "Můžeš použít min(high, max(low, n)).",
          "en": "You can use min(high, max(low, n))."
        },
        "why": {
          "cs": "Hranice se aplikují i při nezávislém volání.",
          "en": "Bounds are applied in independent calls too."
        },
        "id": "01-21-g",
        "solution": "def clamp(n, low, high):\n    return min(high, max(low, n))\nprint(clamp(value, 0, 10))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Definuj square(n) vracející n * n a sum_squares(a, b) využívající square. Vypiš sum_squares(x, y).",
          "en": "Define square(n) returning n * n and sum_squares(a, b) using square. Print sum_squares(x, y)."
        },
        "answer": "25",
        "starter": "",
        "code": "x = 3\ny = 4",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "function": "square",
              "label": "def square"
            },
            {
              "function": "sum_squares",
              "label": "def sum_squares"
            },
            {
              "call": "square",
              "label": "square()"
            },
            {
              "call": "sum_squares",
              "label": "sum_squares()"
            },
            {
              "node": "Return",
              "label": "return"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "x": 3,
                "y": 4
              },
              "expected": "25",
              "functionCheck": {
                "name": "sum_squares",
                "args": [
                  1,
                  2
                ],
                "expected": 5
              }
            },
            {
              "inputs": {
                "x": -2,
                "y": 5
              },
              "expected": "29",
              "functionCheck": {
                "name": "sum_squares",
                "args": [
                  0,
                  0
                ],
                "expected": 0
              }
            },
            {
              "inputs": {
                "x": 0,
                "y": 8
              },
              "expected": "64",
              "functionCheck": {
                "name": "sum_squares",
                "args": [
                  -4,
                  3
                ],
                "expected": 25
              }
            }
          ]
        },
        "hint": {
          "cs": "Druhá funkce může vrátit square(a) + square(b).",
          "en": "The second function can return square(a) + square(b)."
        },
        "why": {
          "cs": "Menší funkce lze znovu využít.",
          "en": "Smaller functions can be reused."
        },
        "id": "01-21-h",
        "solution": "def square(n):\n    return n * n\n\ndef sum_squares(a, b):\n    return square(a) + square(b)\nprint(sum_squares(x, y))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Definuj count_long(words, minimum), která vrátí počet slov s délkou alespoň minimum. Vypiš count_long(items, limit).",
          "en": "Define count_long(words, minimum) returning the number of words at least minimum characters long. Print count_long(items, limit)."
        },
        "answer": "2",
        "starter": "",
        "code": "items = [\"a\", \"code\", \"test\"]\nlimit = 4",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "function": "count_long",
              "label": "def count_long"
            },
            {
              "call": "len",
              "label": "len()"
            },
            {
              "node": "Return",
              "label": "return"
            },
            {
              "node": "GtE",
              "label": ">="
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "items": [
                  "a",
                  "code",
                  "test"
                ],
                "limit": 4
              },
              "expected": "2",
              "functionCheck": {
                "name": "count_long",
                "args": [
                  [
                    "xx",
                    "x",
                    "abc"
                  ],
                  2
                ],
                "expected": 2
              }
            },
            {
              "inputs": {
                "items": [],
                "limit": 3
              },
              "expected": "0",
              "functionCheck": {
                "name": "count_long",
                "args": [
                  [
                    "a"
                  ],
                  1
                ],
                "expected": 1
              }
            },
            {
              "inputs": {
                "items": [
                  "a",
                  "bb",
                  "ccc"
                ],
                "limit": 2
              },
              "expected": "2",
              "functionCheck": {
                "name": "count_long",
                "args": [
                  [
                    "a",
                    "b"
                  ],
                  3
                ],
                "expected": 0
              }
            }
          ]
        },
        "hint": {
          "cs": "Procházej words a porovnávej len(word) s minimum.",
          "en": "Iterate words and compare len(word) with minimum."
        },
        "why": {
          "cs": "Funkce pracuje s jinými kolekcemi i limity.",
          "en": "The function works with other collections and limits."
        },
        "id": "01-21-i",
        "solution": "def count_long(words, minimum):\n    count = 0\n    for word in words:\n        if len(word) >= minimum:\n            count += 1\n    return count\nprint(count_long(items, limit))"
      }
    ]
  },
  {
    "id": "01-22",
    "title": {
      "cs": "Základy objektů a tříd",
      "en": "Objects and classes"
    },
    "desc": {
      "cs": "Třídy, instance, atributy a metody.",
      "en": "Classes, instances, attributes and methods."
    },
    "notes": {
      "cs": [
        "Třída popisuje podobu a chování objektů; instance je konkrétní objekt. __init__(self, value) nastaví počáteční stav instance.",
        "self odkazuje na instanci, pro kterou byla metoda zavolána. instance.method() předá self automaticky. Každá instance má vlastní hodnoty atributů."
      ],
      "en": [
        "A class describes objects and behaviour; an instance is a concrete object. __init__(self, value) initializes instance state.",
        "self refers to the instance whose method is being called. instance.method() supplies self automatically. Each instance has its own attribute values."
      ],
      "example": "class Counter:\n    def __init__(self, value):\n        self.value = value\n    def add(self, n):\n        self.value += n\n\nc = Counter(2)\nc.add(3)\nprint(c.value)"
    },
    "questions": [
      {
        "type": "fill",
        "prompt": {
          "cs": "Doplň klíčové slovo definice třídy.",
          "en": "Fill in the class definition keyword."
        },
        "code": "____ Counter:\n    pass",
        "answer": "class",
        "hint": {
          "cs": "Začíná na c.",
          "en": "Starts with c."
        },
        "why": {
          "cs": "class definuje třídu.",
          "en": "class defines a class."
        },
        "id": "01-22-a"
      },
      {
        "type": "choice",
        "prompt": {
          "cs": "Na co odkazuje self v běžné metodě?",
          "en": "What does self refer to in an ordinary method?"
        },
        "options": [
          {
            "cs": "Na aktuální instanci.",
            "en": "The current instance."
          },
          {
            "cs": "Na všechny instance zároveň.",
            "en": "All instances simultaneously."
          },
          {
            "cs": "Na modul math.",
            "en": "The math module."
          }
        ],
        "answer": 0,
        "hint": {
          "cs": "Metoda pracuje s konkrétním objektem.",
          "en": "A method operates on one object."
        },
        "why": {
          "cs": "self umožňuje přístup k jeho atributům.",
          "en": "self provides access to its attributes."
        },
        "id": "01-22-b"
      },
      {
        "type": "fill",
        "prompt": {
          "cs": "Doplň název inicializační metody.",
          "en": "Fill in the initializer method name."
        },
        "code": "class Item:\n    def ____(self, name):\n        self.name = name",
        "answer": "__init__",
        "hint": {
          "cs": "Dvě podtržítka z obou stran.",
          "en": "Two underscores on each side."
        },
        "why": {
          "cs": "__init__ inicializuje instanci.",
          "en": "__init__ initializes the instance."
        },
        "id": "01-22-c"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "class Item:\n    def __init__(self, value):\n        self.value = value\na = Item(3)\nb = Item(8)\na.value = 5\nprint(b.value)",
        "answer": "8",
        "hint": {
          "cs": "a a b jsou různé objekty.",
          "en": "a and b are different objects."
        },
        "why": {
          "cs": "Změna a.value nemění b.value.",
          "en": "Changing a.value does not change b.value."
        },
        "id": "01-22-d"
      },
      {
        "type": "choice",
        "prompt": {
          "cs": "Který zápis zavolá metodu add na counter?",
          "en": "Which expression calls add on counter?"
        },
        "options": [
          {
            "cs": "add.counter(2)",
            "en": "add.counter(2)"
          },
          {
            "cs": "counter.add(2)",
            "en": "counter.add(2)"
          },
          {
            "cs": "counter = add",
            "en": "counter = add"
          }
        ],
        "answer": 1,
        "hint": {
          "cs": "Objekt je před tečkou.",
          "en": "The object precedes the dot."
        },
        "why": {
          "cs": "Metoda se volá pomocí tečky a závorek.",
          "en": "A method is called with dot notation and parentheses."
        },
        "id": "01-22-e"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Vytvoř Item s __init__(self, name), která uloží self.name. Vytvoř item z name a vypiš item.name.",
          "en": "Create Item with __init__(self, name) storing self.name. Create item from name and print item.name."
        },
        "answer": "Book",
        "starter": "",
        "code": "name = \"Book\"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "ClassDef",
              "label": "class"
            },
            {
              "function": "__init__",
              "label": "def __init__"
            },
            {
              "node": "Attribute",
              "label": "attribute"
            },
            {
              "call": "Item",
              "label": "Item()"
            },
            {
              "load": "name",
              "label": "name"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "name": "Book"
              },
              "expected": "Book"
            },
            {
              "inputs": {
                "name": "Pen"
              },
              "expected": "Pen"
            },
            {
              "inputs": {
                "name": ""
              },
              "expected": ""
            }
          ]
        },
        "hint": {
          "cs": "self.name = name",
          "en": "self.name = name"
        },
        "why": {
          "cs": "Instance drží vlastní atribut.",
          "en": "The instance holds its own attribute."
        },
        "id": "01-22-f",
        "solution": "class Item:\n    def __init__(self, name):\n        self.name = name\nitem = Item(name)\nprint(item.name)"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Definuj Counter s atributem value a metodou add(n), která zvýší value o n. Vytvoř Counter(start), zavolej add(delta) a vypiš value.",
          "en": "Define Counter with value and method add(n) increasing value by n. Create Counter(start), call add(delta), and print value."
        },
        "answer": "5",
        "starter": "",
        "code": "start = 2\ndelta = 3",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "ClassDef",
              "label": "class"
            },
            {
              "function": "__init__",
              "label": "def __init__"
            },
            {
              "function": "add",
              "label": "def add"
            },
            {
              "method": "add",
              "label": ".add()"
            },
            {
              "node": "Add",
              "label": "+"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "start": 2,
                "delta": 3
              },
              "expected": "5"
            },
            {
              "inputs": {
                "start": 10,
                "delta": -4
              },
              "expected": "6"
            },
            {
              "inputs": {
                "start": 0,
                "delta": 0
              },
              "expected": "0"
            }
          ]
        },
        "hint": {
          "cs": "Uvnitř add použij self.value += n.",
          "en": "Inside add, use self.value += n."
        },
        "why": {
          "cs": "Metoda mění stav konkrétní instance.",
          "en": "The method changes one instance's state."
        },
        "id": "01-22-g",
        "solution": "class Counter:\n    def __init__(self, value):\n        self.value = value\n    def add(self, n):\n        self.value += n\ncounter = Counter(start)\ncounter.add(delta)\nprint(counter.value)"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Vytvoř Rectangle(width, height) a metodu area(), která vrátí součin atributů. Vypiš Rectangle(w, h).area().",
          "en": "Create Rectangle(width, height) and method area() returning the product of its attributes. Print Rectangle(w, h).area()."
        },
        "answer": "12",
        "starter": "",
        "code": "w = 3\nh = 4",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "ClassDef",
              "label": "class"
            },
            {
              "function": "__init__",
              "label": "def __init__"
            },
            {
              "function": "area",
              "label": "def area"
            },
            {
              "method": "area",
              "label": ".area()"
            },
            {
              "node": "Mult",
              "label": "*"
            },
            {
              "node": "Return",
              "label": "return"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "w": 3,
                "h": 4
              },
              "expected": "12"
            },
            {
              "inputs": {
                "w": 0,
                "h": 8
              },
              "expected": "0"
            },
            {
              "inputs": {
                "w": 2,
                "h": 7
              },
              "expected": "14"
            }
          ]
        },
        "hint": {
          "cs": "area vrací self.width * self.height.",
          "en": "area returns self.width * self.height."
        },
        "why": {
          "cs": "Výpočet patří k datům objektu.",
          "en": "The calculation belongs with the object's data."
        },
        "id": "01-22-h",
        "solution": "class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n    def area(self):\n        return self.width * self.height\nprint(Rectangle(w, h).area())"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Vytvoř dvě instance Counter(x) a Counter(y) s vlastní value a metodou add(n). Zvyš pouze první o delta. Vypiš obě hodnoty oddělené mezerou.",
          "en": "Create two Counter instances with x and y, each with its own value and add(n). Increase only the first by delta. Print both values separated by a space."
        },
        "answer": "4 5",
        "starter": "",
        "code": "x = 1\ny = 5\ndelta = 3",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "ClassDef",
              "label": "class"
            },
            {
              "function": "add",
              "label": "def add"
            },
            {
              "method": "add",
              "label": ".add()"
            },
            {
              "call": "Counter",
              "label": "Counter()"
            },
            {
              "load": "x",
              "label": "x"
            },
            {
              "load": "y",
              "label": "y"
            },
            {
              "load": "delta",
              "label": "delta"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "x": 1,
                "y": 5,
                "delta": 3
              },
              "expected": "4 5"
            },
            {
              "inputs": {
                "x": 9,
                "y": 0,
                "delta": -1
              },
              "expected": "8 0"
            },
            {
              "inputs": {
                "x": 0,
                "y": 0,
                "delta": 2
              },
              "expected": "2 0"
            }
          ]
        },
        "hint": {
          "cs": "Použij dvě instance se self.value.",
          "en": "Use two instances with self.value."
        },
        "why": {
          "cs": "Každá instance má vlastní stav.",
          "en": "Each instance has its own state."
        },
        "id": "01-22-i",
        "solution": "class Counter:\n    def __init__(self, value):\n        self.value = value\n    def add(self, n):\n        self.value += n\na = Counter(x)\nb = Counter(y)\na.add(delta)\nprint(a.value, b.value)"
      }
    ]
  },
  {
    "id": "01-23",
    "title": {
      "cs": "Testy a ladění programů",
      "en": "Testing and debugging"
    },
    "desc": {
      "cs": "Hraniční případy, assert a systematická oprava chyb.",
      "en": "Boundary cases, assert and systematic bug fixing."
    },
    "notes": {
      "cs": [
        "Testovací případ obsahuje vstup a očekávaný výsledek. Zkus také nulu, hranice, prázdný seznam a záporné hodnoty, pokud dávají smysl.",
        "assert podmínka vyvolá AssertionError, pokud je nepravdivá. Při ladění reprodukuj chybu, vytvoř test, který selže, oprav příčinu a znovu spusť testy."
      ],
      "en": [
        "A test case contains an input and expected result. Also try zero, boundaries, empty lists and negative values where appropriate.",
        "assert condition raises AssertionError when false. When debugging, reproduce the bug, create a failing test, fix its cause and rerun tests."
      ],
      "example": "def double(n):\n    return n * 2\nassert double(0) == 0\nassert double(-3) == -6\nprint(\"OK\")"
    },
    "questions": [
      {
        "type": "choice",
        "prompt": {
          "cs": "Co by měl test obsahovat?",
          "en": "What should a test contain?"
        },
        "options": [
          {
            "cs": "Výsledek bez vstupu.",
            "en": "A result without input."
          },
          {
            "cs": "Vstup a očekávaný výsledek.",
            "en": "An input and expected result."
          },
          {
            "cs": "Náhodný text.",
            "en": "Random text."
          }
        ],
        "answer": 1,
        "hint": {
          "cs": "Co ověřuješ a s jakým očekáváním?",
          "en": "What are you checking and what do you expect?"
        },
        "why": {
          "cs": "Vstup a očekávání umožní porovnání.",
          "en": "Input and expectation enable comparison."
        },
        "id": "01-23-a"
      },
      {
        "type": "fill",
        "prompt": {
          "cs": "Doplň příkaz vývojové kontroly.",
          "en": "Fill in the assertion keyword."
        },
        "code": "____ double(4) == 8",
        "answer": "assert",
        "hint": {
          "cs": "Nepravda vyvolá AssertionError.",
          "en": "False raises AssertionError."
        },
        "why": {
          "cs": "assert kontroluje podmínku.",
          "en": "assert checks the condition."
        },
        "id": "01-23-b"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "assert 2 + 3 == 5\nprint(\"OK\")",
        "answer": "OK",
        "hint": {
          "cs": "Podmínka je pravdivá.",
          "en": "The condition is true."
        },
        "why": {
          "cs": "Program pokračuje za assert.",
          "en": "Execution continues after assert."
        },
        "id": "01-23-c"
      },
      {
        "type": "choice",
        "prompt": {
          "cs": "Které hodnoty nejlépe ověří hranici age >= 18?",
          "en": "Which values best test the boundary age >= 18?"
        },
        "options": [
          {
            "cs": "40",
            "en": "40"
          },
          {
            "cs": "1",
            "en": "1"
          },
          {
            "cs": "17 a 18",
            "en": "17 and 18"
          }
        ],
        "answer": 2,
        "hint": {
          "cs": "Ověř obě strany hranice.",
          "en": "Check both sides of the boundary."
        },
        "why": {
          "cs": "17 a 18 odhalí rozdíl mezi > a >=.",
          "en": "17 and 18 reveal the difference between > and >=."
        },
        "id": "01-23-d"
      },
      {
        "type": "choice",
        "prompt": {
          "cs": "Jak postupovat při opravě chyby?",
          "en": "How should you fix a bug?"
        },
        "options": [
          {
            "cs": "Reprodukovat, přidat test, opravit, znovu testovat.",
            "en": "Reproduce, add a test, fix, retest."
          },
          {
            "cs": "Smazat neúspěšný test.",
            "en": "Delete the failing test."
          },
          {
            "cs": "Nahradit výsledek náhodným číslem.",
            "en": "Replace the result with a random number."
          }
        ],
        "answer": 0,
        "hint": {
          "cs": "Test musí zůstat důkazem opravy.",
          "en": "Keep the test as evidence of the fix."
        },
        "why": {
          "cs": "Regresní test chrání před návratem chyby.",
          "en": "A regression test guards against recurrence."
        },
        "id": "01-23-e"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Oprav is_adult(age), aby hranice 18 byla zahrnuta. Přidej assert pro 17 i 18. Vypiš is_adult(n).",
          "en": "Fix is_adult(age) so 18 is included. Add assertions for 17 and 18. Print is_adult(n)."
        },
        "answer": "True",
        "starter": "def is_adult(age):\n    return age > 18\n",
        "code": "n = 18",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "function": "is_adult",
              "label": "def is_adult"
            },
            {
              "node": "Assert",
              "label": "assert"
            },
            {
              "node": "GtE",
              "label": ">="
            },
            {
              "node": "Return",
              "label": "return"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "n": 18
              },
              "expected": "True",
              "functionCheck": {
                "name": "is_adult",
                "args": [
                  17
                ],
                "expected": false
              }
            },
            {
              "inputs": {
                "n": 17
              },
              "expected": "False",
              "functionCheck": {
                "name": "is_adult",
                "args": [
                  30
                ],
                "expected": true
              }
            },
            {
              "inputs": {
                "n": 0
              },
              "expected": "False",
              "functionCheck": {
                "name": "is_adult",
                "args": [
                  18
                ],
                "expected": true
              }
            }
          ]
        },
        "hint": {
          "cs": "Změň > na >= a ověř oba hraniční vstupy.",
          "en": "Change > to >= and check both boundaries."
        },
        "why": {
          "cs": "Hranice je ověřena nezávislým voláním.",
          "en": "The boundary is checked with an independent call."
        },
        "id": "01-23-f",
        "solution": "def is_adult(age):\n    return age >= 18\nassert is_adult(17) == False\nassert is_adult(18) == True\nprint(is_adult(n))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Definuj safe_total(values), která vrátí součet i pro []. Přidej assert pro [] a [1, 2]. Vypiš safe_total(items).",
          "en": "Define safe_total(values) returning the sum even for []. Add assertions for [] and [1, 2]. Print safe_total(items)."
        },
        "answer": "7",
        "starter": "",
        "code": "items = [3, 4]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "function": "safe_total",
              "label": "def safe_total"
            },
            {
              "node": "Assert",
              "label": "assert"
            },
            {
              "node": "Return",
              "label": "return"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "items": [
                  3,
                  4
                ]
              },
              "expected": "7",
              "functionCheck": {
                "name": "safe_total",
                "args": [
                  []
                ],
                "expected": 0
              }
            },
            {
              "inputs": {
                "items": []
              },
              "expected": "0",
              "functionCheck": {
                "name": "safe_total",
                "args": [
                  [
                    2,
                    -3
                  ]
                ],
                "expected": -1
              }
            },
            {
              "inputs": {
                "items": [
                  -2,
                  5
                ]
              },
              "expected": "3",
              "functionCheck": {
                "name": "safe_total",
                "args": [
                  [
                    10
                  ]
                ],
                "expected": 10
              }
            }
          ]
        },
        "hint": {
          "cs": "sum([]) je 0.",
          "en": "sum([]) is 0."
        },
        "why": {
          "cs": "Prázdná kolekce je platný hraniční případ.",
          "en": "An empty collection is a valid boundary case."
        },
        "id": "01-23-g",
        "solution": "def safe_total(values):\n    return sum(values)\nassert safe_total([]) == 0\nassert safe_total([1, 2]) == 3\nprint(safe_total(items))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Oprav discount(price): má vracet 80 % ceny. Vypiš discount(amount) formátované na dvě desetinná místa.",
          "en": "Fix discount(price): it should return 80% of the price. Print discount(amount) formatted to two decimal places."
        },
        "answer": "80.00",
        "starter": "def discount(price):\n    return price * 0.2\n",
        "code": "amount = 100",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "function": "discount",
              "label": "def discount"
            },
            {
              "node": "Mult",
              "label": "*"
            },
            {
              "node": "Return",
              "label": "return"
            },
            {
              "node": "JoinedStr",
              "label": "f-string"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "amount": 100
              },
              "expected": "80.00"
            },
            {
              "inputs": {
                "amount": 50
              },
              "expected": "40.00"
            },
            {
              "inputs": {
                "amount": 0
              },
              "expected": "0.00"
            }
          ]
        },
        "hint": {
          "cs": "Násob 0.8, ne 0.2.",
          "en": "Multiply by 0.8, not 0.2."
        },
        "why": {
          "cs": "Sleva a zbývající cena jsou různé hodnoty.",
          "en": "The discount and remaining price are different values."
        },
        "id": "01-23-h",
        "solution": "def discount(price):\n    return price * 0.8\nprint(f\"{discount(amount):.2f}\")"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Definuj last_item(items, default), která vrátí poslední prvek, nebo default pro []. Přidej assert pro []. Vypiš last_item(values, 0).",
          "en": "Define last_item(items, default) returning the last element, or default for []. Add an assertion for []. Print last_item(values, 0)."
        },
        "answer": "7",
        "starter": "",
        "code": "values = [3, 7]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "function": "last_item",
              "label": "def last_item"
            },
            {
              "node": "If",
              "label": "if"
            },
            {
              "node": "Assert",
              "label": "assert"
            },
            {
              "node": "Subscript",
              "label": "index"
            },
            {
              "node": "Return",
              "label": "return"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "values": [
                  3,
                  7
                ]
              },
              "expected": "7",
              "functionCheck": {
                "name": "last_item",
                "args": [
                  [],
                  99
                ],
                "expected": 99
              }
            },
            {
              "inputs": {
                "values": []
              },
              "expected": "0",
              "functionCheck": {
                "name": "last_item",
                "args": [
                  [
                    2,
                    4
                  ],
                  9
                ],
                "expected": 4
              }
            },
            {
              "inputs": {
                "values": [
                  -2
                ]
              },
              "expected": "-2",
              "functionCheck": {
                "name": "last_item",
                "args": [
                  [],
                  -1
                ],
                "expected": -1
              }
            }
          ]
        },
        "hint": {
          "cs": "Před items[-1] zkontroluj, zda seznam není prázdný.",
          "en": "Before items[-1], check whether the list is empty."
        },
        "why": {
          "cs": "Funkce se vyhne IndexError.",
          "en": "The function avoids IndexError."
        },
        "id": "01-23-i",
        "solution": "def last_item(items, default):\n    if len(items) == 0:\n        return default\n    return items[-1]\nassert last_item([], 9) == 9\nprint(last_item(values, 0))"
      }
    ]
  },
  {
    "id": "01-24",
    "title": {
      "cs": "Projekt: kalkulačka",
      "en": "Project: calculator"
    },
    "desc": {
      "cs": "Od návrhu přes funkce po ošetření vstupů.",
      "en": "From design through functions to input validation."
    },
    "notes": {
      "cs": [
        "Navrhni rozhraní kalkulačky: dvě čísla a operátor. Funkce počítá, vstupní část čte data a výstupní část zobrazuje výsledek.",
        "Podporované operátory +, -, *, / vybírej pomocí if/elif. Nulu u dělení ošetři před výpočtem. Neplatný operátor musí dát jednoznačnou odpověď.",
        "Každé cvičení je samostatný krok projektu. Na konci spojíš výpočet a ošetření chybných operátorů."
      ],
      "en": [
        "Design a calculator interface: two numbers and an operator. A function calculates, an input part reads data, and an output part displays a result.",
        "Choose +, -, *, / with if/elif. Handle zero divisors before computing. An unsupported operator needs a clear response.",
        "Each challenge is a separate project step. The final exercise combines calculation and error handling."
      ],
      "example": "def calculate(a, b, op):\n    if op == \"+\":\n        return a + b\n    elif op == \"*\":\n        return a * b\n    return \"Invalid\"\nprint(calculate(2, 4, \"*\"))"
    },
    "questions": [
      {
        "type": "choice",
        "prompt": {
          "cs": "Co je vstupem kalkulačky?",
          "en": "What is the calculator input?"
        },
        "options": [
          {
            "cs": "Výsledek výpočtu.",
            "en": "The calculation result."
          },
          {
            "cs": "Dvě čísla a operátor.",
            "en": "Two numbers and an operator."
          },
          {
            "cs": "Název programu.",
            "en": "The program name."
          }
        ],
        "answer": 1,
        "hint": {
          "cs": "Vstup předchází zpracování.",
          "en": "Input precedes processing."
        },
        "why": {
          "cs": "Výsledek je výstup, ne vstup.",
          "en": "The result is an output, not an input."
        },
        "id": "01-24-a"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Jaký bude výstup?",
          "en": "What is the output?"
        },
        "code": "op = \"-\"\na, b = 8, 3\nif op == \"-\":\n    print(a - b)\nelse:\n    print(a + b)",
        "answer": "5",
        "hint": {
          "cs": "Vybere se větev pro minus.",
          "en": "The minus branch is selected."
        },
        "why": {
          "cs": "8 - 3 = 5.",
          "en": "8 - 3 = 5."
        },
        "id": "01-24-b"
      },
      {
        "type": "fill",
        "prompt": {
          "cs": "Doplň porovnání pro nulového dělitele.",
          "en": "Fill in the comparison for a zero divisor."
        },
        "code": "if b ____ 0:\n    print(\"Error\")",
        "answer": "==",
        "hint": {
          "cs": "Testuješ rovnost.",
          "en": "You are checking equality."
        },
        "why": {
          "cs": "== porovná b s nulou.",
          "en": "== compares b with zero."
        },
        "id": "01-24-c"
      },
      {
        "type": "choice",
        "prompt": {
          "cs": "Proč oddělit výpočet do calculate()?",
          "en": "Why separate calculation into calculate()?"
        },
        "options": [
          {
            "cs": "Aby šel testovat s různými argumenty.",
            "en": "So it can be tested with different arguments."
          },
          {
            "cs": "Aby se nemusel používat return.",
            "en": "To avoid using return."
          },
          {
            "cs": "Aby vždy vracel stejný výsledek.",
            "en": "So it always returns the same result."
          }
        ],
        "answer": 0,
        "hint": {
          "cs": "Funkci lze volat samostatně.",
          "en": "A function can be called separately."
        },
        "why": {
          "cs": "Oddělení umožní nezávislé testy.",
          "en": "Separation enables independent tests."
        },
        "id": "01-24-d"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Krok 1: definuj calculate(a, b, op) pro + a -. Pro jiný op vrať Invalid. Vypiš calculate(x, y, operation).",
          "en": "Step 1: define calculate(a, b, op) for + and -. Return Invalid for any other op. Print calculate(x, y, operation)."
        },
        "answer": "7",
        "starter": "",
        "code": "x = 5\ny = 2\noperation = \"+\"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "function": "calculate",
              "label": "def calculate"
            },
            {
              "node": "If",
              "label": "if"
            },
            {
              "node": "Return",
              "label": "return"
            },
            {
              "node": "Add",
              "label": "+"
            },
            {
              "node": "Sub",
              "label": "-"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "x": 5,
                "y": 2,
                "operation": "+"
              },
              "expected": "7",
              "functionCheck": {
                "name": "calculate",
                "args": [
                  5,
                  8,
                  "-"
                ],
                "expected": -3
              }
            },
            {
              "inputs": {
                "x": 5,
                "y": 2,
                "operation": "-"
              },
              "expected": "3",
              "functionCheck": {
                "name": "calculate",
                "args": [
                  0,
                  3,
                  "+"
                ],
                "expected": 3
              }
            },
            {
              "inputs": {
                "x": 1,
                "y": 2,
                "operation": "?"
              },
              "expected": "Invalid",
              "functionCheck": {
                "name": "calculate",
                "args": [
                  2,
                  3,
                  "*"
                ],
                "expected": "Invalid"
              }
            }
          ]
        },
        "hint": {
          "cs": "Použij dvě podmínky a návrat Invalid.",
          "en": "Use two conditions and an Invalid return."
        },
        "why": {
          "cs": "Výpočet řeší i nepodporované operátory.",
          "en": "The calculation handles unsupported operators."
        },
        "id": "01-24-e",
        "solution": "def calculate(a, b, op):\n    if op == \"+\":\n        return a + b\n    if op == \"-\":\n        return a - b\n    return \"Invalid\"\nprint(calculate(x, y, operation))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Krok 2: definuj divide(a, b). Pro b == 0 vrať Error, jinak a / b. Vypiš divide(x, y).",
          "en": "Step 2: define divide(a, b). If b == 0, return Error, otherwise a / b. Print divide(x, y)."
        },
        "answer": "3.0",
        "starter": "",
        "code": "x = 6\ny = 2",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "function": "divide",
              "label": "def divide"
            },
            {
              "node": "If",
              "label": "if"
            },
            {
              "node": "Div",
              "label": "/"
            },
            {
              "node": "Return",
              "label": "return"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "x": 6,
                "y": 2
              },
              "expected": "3.0",
              "functionCheck": {
                "name": "divide",
                "args": [
                  4,
                  0
                ],
                "expected": "Error"
              }
            },
            {
              "inputs": {
                "x": 9,
                "y": 0
              },
              "expected": "Error",
              "functionCheck": {
                "name": "divide",
                "args": [
                  3,
                  2
                ],
                "expected": 1.5
              }
            },
            {
              "inputs": {
                "x": 0,
                "y": 4
              },
              "expected": "0.0",
              "functionCheck": {
                "name": "divide",
                "args": [
                  -9,
                  2
                ],
                "expected": -4.5
              }
            }
          ]
        },
        "hint": {
          "cs": "Nejdřív zkontroluj dělitele.",
          "en": "Check the divisor first."
        },
        "why": {
          "cs": "Ošetříš chybný vstup předvídatelně.",
          "en": "You handle invalid input predictably."
        },
        "id": "01-24-f",
        "solution": "def divide(a, b):\n    if b == 0:\n        return \"Error\"\n    return a / b\nprint(divide(x, y))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Krok 3: načti tři řádky: celé číslo, operátor, celé číslo. Pro + vypiš součet, pro * součin, jinak Invalid. Bez vstupních výzev.",
          "en": "Step 3: read three lines: integer, operator, integer. For + print the sum, for * the product, otherwise Invalid. No input prompts."
        },
        "answer": "7",
        "starter": "",
        "code": "",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "input",
              "label": "input()"
            },
            {
              "call": "int",
              "label": "int()"
            },
            {
              "node": "If",
              "label": "if"
            },
            {
              "node": "Add",
              "label": "+"
            },
            {
              "node": "Mult",
              "label": "*"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {},
              "expected": "7",
              "stdin": [
                "3",
                "+",
                "4"
              ]
            },
            {
              "inputs": {},
              "expected": "12",
              "stdin": [
                "3",
                "*",
                "4"
              ]
            },
            {
              "inputs": {},
              "expected": "Invalid",
              "stdin": [
                "3",
                "?",
                "4"
              ]
            }
          ]
        },
        "hint": {
          "cs": "Čísla načti jako int, operátor jako text.",
          "en": "Read numbers as int and operator as text."
        },
        "why": {
          "cs": "Vstup a rozhodnutí spolupracují.",
          "en": "Input and decisions work together."
        },
        "id": "01-24-g",
        "solution": "a = int(input())\nop = input()\nb = int(input())\nif op == \"+\":\n    print(a + b)\nelif op == \"*\":\n    print(a * b)\nelse:\n    print(\"Invalid\")"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Krok 4: načti dvě celá čísla, vypiš součet, při neplatném čísle vypiš Invalid. Zachyť ValueError. Bez výzev.",
          "en": "Step 4: read two integers, print their sum, or Invalid on an invalid number. Catch ValueError. No prompts."
        },
        "answer": "8",
        "starter": "",
        "code": "",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "call": "input",
              "label": "input()"
            },
            {
              "call": "int",
              "label": "int()"
            },
            {
              "node": "Try",
              "label": "try"
            },
            {
              "load": "ValueError",
              "label": "ValueError"
            },
            {
              "node": "Add",
              "label": "+"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {},
              "expected": "8",
              "stdin": [
                "3",
                "5"
              ]
            },
            {
              "inputs": {},
              "expected": "Invalid",
              "stdin": [
                "x",
                "2"
              ]
            },
            {
              "inputs": {},
              "expected": "Invalid",
              "stdin": [
                "2",
                "x"
              ]
            }
          ]
        },
        "hint": {
          "cs": "Převod patří do try.",
          "en": "Put conversion inside try."
        },
        "why": {
          "cs": "Chybný text nezpůsobí neošetřený pád.",
          "en": "Invalid text no longer causes an unhandled crash."
        },
        "id": "01-24-h",
        "solution": "try:\n    a = int(input())\n    b = int(input())\n    print(a + b)\nexcept ValueError:\n    print(\"Invalid\")"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Finální kalkulačka: definuj calculate(a,b,op) pro +,-,*,/. Při dělení nulou vrať Error, při jiném op Invalid. Vypiš calculate(x,y,operation).",
          "en": "Final calculator: define calculate(a,b,op) for +,-,*,/. Return Error for division by zero and Invalid for other op values. Print calculate(x,y,operation)."
        },
        "answer": "2.0",
        "starter": "",
        "code": "x = 6\ny = 3\noperation = \"/\"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "function": "calculate",
              "label": "def calculate"
            },
            {
              "node": "If",
              "label": "if"
            },
            {
              "node": "Return",
              "label": "return"
            },
            {
              "node": "Add",
              "label": "+"
            },
            {
              "node": "Sub",
              "label": "-"
            },
            {
              "node": "Mult",
              "label": "*"
            },
            {
              "node": "Div",
              "label": "/"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "x": 6,
                "y": 3,
                "operation": "/"
              },
              "expected": "2.0",
              "functionCheck": {
                "name": "calculate",
                "args": [
                  2,
                  8,
                  "+"
                ],
                "expected": 10
              }
            },
            {
              "inputs": {
                "x": 8,
                "y": 0,
                "operation": "/"
              },
              "expected": "Error",
              "functionCheck": {
                "name": "calculate",
                "args": [
                  4,
                  2,
                  "-"
                ],
                "expected": 2
              }
            },
            {
              "inputs": {
                "x": 3,
                "y": 5,
                "operation": "*"
              },
              "expected": "15",
              "functionCheck": {
                "name": "calculate",
                "args": [
                  1,
                  1,
                  "?"
                ],
                "expected": "Invalid"
              }
            },
            {
              "inputs": {
                "x": 1,
                "y": 2,
                "operation": "?"
              },
              "expected": "Invalid",
              "functionCheck": {
                "name": "calculate",
                "args": [
                  -3,
                  4,
                  "*"
                ],
                "expected": -12
              }
            }
          ]
        },
        "hint": {
          "cs": "Podmínky vyberou operátor; u / zvlášť zkontroluj b.",
          "en": "Use conditions to select the operator; check b separately for /."
        },
        "why": {
          "cs": "Vytvořil jsi funkční a testovatelnou kalkulačku.",
          "en": "You created a functional and testable calculator."
        },
        "id": "01-24-i",
        "solution": "def calculate(a, b, op):\n    if op == \"+\":\n        return a + b\n    elif op == \"-\":\n        return a - b\n    elif op == \"*\":\n        return a * b\n    elif op == \"/\":\n        if b == 0:\n            return \"Error\"\n        return a / b\n    return \"Invalid\"\nprint(calculate(x, y, operation))"
      }
    ]
  },
  {
    "id": "01-25",
    "title": {
      "cs": "Projekt: sklad",
      "en": "Project: inventory"
    },
    "desc": {
      "cs": "Evidence položek, aktualizace a kontrola stavu.",
      "en": "Track items, update quantities and validate stock."
    },
    "notes": {
      "cs": [
        "Jednoduchý sklad reprezentuj slovníkem: název položky je klíč, množství je hodnota. get(name, 0) bezpečně zpracuje novou položku.",
        "Příjem zvyšuje množství, výdej je snižuje. Výdej větší než dostupný počet musí být odmítnut bez změny zásob.",
        "Ověř nejen výstup, ale i skutečný stav skladu po operaci."
      ],
      "en": [
        "Represent inventory with a dictionary: an item name is a key and quantity is its value. get(name, 0) handles a new item safely.",
        "Receiving increases quantity, dispatch reduces it. Dispatch exceeding stock must be rejected without changing inventory.",
        "Verify not just the output but actual inventory state after operations."
      ],
      "example": "stock = {\"pen\": 5}\nstock[\"pen\"] += 3\nif stock.get(\"pen\", 0) >= 2:\n    stock[\"pen\"] -= 2\nprint(stock[\"pen\"])"
    },
    "questions": [
      {
        "type": "choice",
        "prompt": {
          "cs": "Jaký datový typ je vhodný pro množství podle názvu zboží?",
          "en": "Which type suits quantities indexed by item name?"
        },
        "options": [
          {
            "cs": "Slovník.",
            "en": "Dictionary."
          },
          {
            "cs": "Jediné celé číslo.",
            "en": "One integer."
          },
          {
            "cs": "Jedna logická hodnota.",
            "en": "One Boolean."
          }
        ],
        "answer": 0,
        "hint": {
          "cs": "Potřebuješ dvojice název a množství.",
          "en": "You need name-quantity pairs."
        },
        "why": {
          "cs": "Slovník umožní vyhledat množství podle názvu.",
          "en": "A dictionary retrieves quantities by name."
        },
        "id": "01-25-a"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "stock = {\"pen\": 5}\nstock[\"pen\"] += 3\nprint(stock[\"pen\"])",
        "answer": "8",
        "hint": {
          "cs": "Příjem přičítá.",
          "en": "Receiving adds."
        },
        "why": {
          "cs": "Zásoba se zvýší na 8.",
          "en": "Stock increases to 8."
        },
        "id": "01-25-b"
      },
      {
        "type": "fill",
        "prompt": {
          "cs": "Doplň metodu pro bezpečné zjištění množství.",
          "en": "Fill in the safe lookup method."
        },
        "code": "print(stock.____(name, 0))",
        "answer": "get",
        "hint": {
          "cs": "Chybějící klíč má hodnotu 0.",
          "en": "Use 0 for absent keys."
        },
        "why": {
          "cs": "get() zabrání KeyError.",
          "en": "get() avoids KeyError."
        },
        "id": "01-25-c"
      },
      {
        "type": "choice",
        "prompt": {
          "cs": "Co udělat při výdeji větším než zásoba?",
          "en": "What should happen when dispatch exceeds stock?"
        },
        "options": [
          {
            "cs": "Povolit zápornou zásobu bez kontroly.",
            "en": "Allow negative stock without checking."
          },
          {
            "cs": "Odmítnout výdej, zásobu neměnit.",
            "en": "Reject dispatch, leave stock unchanged."
          },
          {
            "cs": "Smazat celý sklad.",
            "en": "Delete all stock."
          }
        ],
        "answer": 1,
        "hint": {
          "cs": "Nejprve ověř dostupnost.",
          "en": "Check availability first."
        },
        "why": {
          "cs": "Neplatná operace nesmí poškodit stav.",
          "en": "An invalid operation must not corrupt state."
        },
        "id": "01-25-d"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Krok 1: přičti amount k zásobě item ve stock pomocí get(). Vypiš nové množství a zachovej ostatní položky.",
          "en": "Step 1: add amount to item in stock using get(). Print the new quantity and preserve other items."
        },
        "answer": "7",
        "starter": "",
        "code": "stock = {\"pen\": 5}\nitem = \"pen\"\namount = 2",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "method": "get",
              "label": ".get()"
            },
            {
              "node": "Add",
              "label": "+"
            },
            {
              "node": "Subscript",
              "label": "index"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "stock": {
                  "pen": 5
                },
                "item": "pen",
                "amount": 2
              },
              "expected": "7",
              "state": {
                "stock": {
                  "pen": 7
                }
              }
            },
            {
              "inputs": {
                "stock": {
                  "pen": 5
                },
                "item": "book",
                "amount": 4
              },
              "expected": "4",
              "state": {
                "stock": {
                  "pen": 5,
                  "book": 4
                }
              }
            },
            {
              "inputs": {
                "stock": {},
                "item": "box",
                "amount": 0
              },
              "expected": "0",
              "state": {
                "stock": {
                  "box": 0
                }
              }
            }
          ]
        },
        "hint": {
          "cs": "stock[item] = stock.get(item, 0) + amount",
          "en": "stock[item] = stock.get(item, 0) + amount"
        },
        "why": {
          "cs": "Kontrolujeme skutečný stav skladu.",
          "en": "We check actual inventory state."
        },
        "id": "01-25-e",
        "solution": "stock[item] = stock.get(item, 0) + amount\nprint(stock[item])"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Krok 2: pokud amount nepřevyšuje dostupnou zásobu, odečti jej a vypiš nové množství. Jinak vypiš Insufficient. item existuje, amount je nezáporné.",
          "en": "Step 2: if amount does not exceed available stock, subtract it and print the new quantity. Otherwise print Insufficient. item exists, amount is non-negative."
        },
        "answer": "3",
        "starter": "",
        "code": "stock = {\"pen\": 5}\nitem = \"pen\"\namount = 2",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "If",
              "label": "if"
            },
            {
              "node": "Sub",
              "label": "-"
            },
            {
              "node": "Subscript",
              "label": "index"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "stock": {
                  "pen": 5
                },
                "item": "pen",
                "amount": 2
              },
              "expected": "3",
              "state": {
                "stock": {
                  "pen": 3
                }
              }
            },
            {
              "inputs": {
                "stock": {
                  "pen": 1
                },
                "item": "pen",
                "amount": 2
              },
              "expected": "Insufficient",
              "state": {
                "stock": {
                  "pen": 1
                }
              }
            },
            {
              "inputs": {
                "stock": {
                  "box": 4
                },
                "item": "box",
                "amount": 4
              },
              "expected": "0",
              "state": {
                "stock": {
                  "box": 0
                }
              }
            }
          ]
        },
        "hint": {
          "cs": "Podmínka amount <= stock[item] před odečtením.",
          "en": "Check amount <= stock[item] before subtracting."
        },
        "why": {
          "cs": "Při odmítnutí se stav nezmění.",
          "en": "State is unchanged on rejection."
        },
        "id": "01-25-f",
        "solution": "if amount <= stock[item]:\n    stock[item] -= amount\n    print(stock[item])\nelse:\n    print(\"Insufficient\")"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Krok 3: vypiš celkový počet všech kusů ve stock pomocí values() a sum().",
          "en": "Step 3: print total quantity in stock using values() and sum()."
        },
        "answer": "7",
        "starter": "",
        "code": "stock = {\"pen\": 4, \"book\": 3}",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "method": "values",
              "label": ".values()"
            },
            {
              "call": "sum",
              "label": "sum()"
            },
            {
              "load": "stock",
              "label": "stock"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "stock": {
                  "pen": 4,
                  "book": 3
                }
              },
              "expected": "7"
            },
            {
              "inputs": {
                "stock": {}
              },
              "expected": "0"
            },
            {
              "inputs": {
                "stock": {
                  "x": 1,
                  "y": 9,
                  "z": 0
                }
              },
              "expected": "10"
            }
          ]
        },
        "hint": {
          "cs": "sum(stock.values())",
          "en": "sum(stock.values())"
        },
        "why": {
          "cs": "Součet hodnot je celkový počet kusů.",
          "en": "The sum of values is the total quantity."
        },
        "id": "01-25-g",
        "solution": "print(sum(stock.values()))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Krok 4: pomocí list comprehension a sorted() vypiš abecedně seřazený seznam názvů s množstvím menším než limit.",
          "en": "Step 4: use a list comprehension and sorted() to print an alphabetically sorted list of item names with quantity below limit."
        },
        "answer": "['book', 'box']",
        "starter": "",
        "code": "stock = {\"pen\": 3, \"book\": 1, \"box\": 0}\nlimit = 3",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "ListComp",
              "label": "list comprehension"
            },
            {
              "call": "sorted",
              "label": "sorted()"
            },
            {
              "method": "items",
              "label": ".items()"
            },
            {
              "node": "Lt",
              "label": "<"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "stock": {
                  "pen": 3,
                  "book": 1,
                  "box": 0
                },
                "limit": 3
              },
              "expected": "['book', 'box']"
            },
            {
              "inputs": {
                "stock": {
                  "a": 4,
                  "b": 5
                },
                "limit": 2
              },
              "expected": "[]"
            },
            {
              "inputs": {
                "stock": {
                  "z": 0,
                  "a": 2
                },
                "limit": 3
              },
              "expected": "['a', 'z']"
            }
          ]
        },
        "hint": {
          "cs": "Vyber key pro key, value in stock.items() if value < limit.",
          "en": "Select key for key, value in stock.items() if value < limit."
        },
        "why": {
          "cs": "Výstup je předvídatelný i při různém pořadí klíčů.",
          "en": "The output is predictable despite different key order."
        },
        "id": "01-25-h",
        "solution": "print(sorted([key for key, value in stock.items() if value < limit]))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Finální sklad: definuj dispatch(stock, item, amount). Vrať False bez změny při amount <= 0 nebo nedostatečné zásobě, jinak odečti a vrať True. Vypiš dispatch(data, name, qty).",
          "en": "Final inventory: define dispatch(stock, item, amount). Return False without mutation for amount <= 0 or insufficient stock, otherwise subtract and return True. Print dispatch(data, name, qty)."
        },
        "answer": "True",
        "starter": "",
        "code": "data = {\"pen\": 4}\nname = \"pen\"\nqty = 3",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "function": "dispatch",
              "label": "def dispatch"
            },
            {
              "node": "If",
              "label": "if"
            },
            {
              "node": "Return",
              "label": "return"
            },
            {
              "method": "get",
              "label": ".get()"
            },
            {
              "node": "Sub",
              "label": "-"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "data": {
                  "pen": 4
                },
                "name": "pen",
                "qty": 3
              },
              "expected": "True",
              "state": {
                "data": {
                  "pen": 1
                }
              }
            },
            {
              "inputs": {
                "data": {
                  "pen": 1
                },
                "name": "pen",
                "qty": 2
              },
              "expected": "False",
              "state": {
                "data": {
                  "pen": 1
                }
              }
            },
            {
              "inputs": {
                "data": {},
                "name": "box",
                "qty": 1
              },
              "expected": "False",
              "state": {
                "data": {}
              }
            },
            {
              "inputs": {
                "data": {
                  "a": 2
                },
                "name": "a",
                "qty": -1
              },
              "expected": "False",
              "state": {
                "data": {
                  "a": 2
                }
              }
            }
          ]
        },
        "hint": {
          "cs": "Nejdřív odmítni neplatnou operaci; až potom měň zásobu.",
          "en": "Reject invalid operations first; only then mutate stock."
        },
        "why": {
          "cs": "Funkce chrání platnost zásob.",
          "en": "The function preserves inventory validity."
        },
        "id": "01-25-i",
        "solution": "def dispatch(stock, item, amount):\n    if amount <= 0 or stock.get(item, 0) < amount:\n        return False\n    stock[item] -= amount\n    return True\nprint(dispatch(data, name, qty))"
      }
    ]
  },
  {
    "id": "01-26",
    "title": {
      "cs": "Závěrečný projekt: rozpočet",
      "en": "Final project: budget"
    },
    "desc": {
      "cs": "Praktická analýza výdajů a souhrnný report.",
      "en": "Practical expense analysis and a summary report."
    },
    "notes": {
      "cs": [
        "Výdaj je slovník s category a amount. Kolekce výdajů je seznam těchto slovníků. Používáme celá čísla v nejmenších měnových jednotkách, aby nevznikaly chyby zaokrouhlení.",
        "Souhrn vzniká sečtením výdajů. Kategorie lze agregovat ve slovníku pomocí get(category, 0). Funkce oddělují výpočet od zobrazení.",
        "Projekt je jednoduchá lokální simulace. Testuj prázdná data, opakované kategorie, nulu a překročení rozpočtu."
      ],
      "en": [
        "An expense is a dictionary with category and amount. Expenses are a list of these dictionaries. We use integers in the smallest currency unit to avoid rounding issues.",
        "A summary comes from summing expenses. Categories can be aggregated in a dictionary using get(category, 0). Functions separate calculation from display.",
        "The project is a simple local simulation. Test empty data, repeated categories, zero and budget overspending."
      ],
      "example": "expenses = [{\"category\": \"food\", \"amount\": 200}, {\"category\": \"food\", \"amount\": 50}]\ntotals = {}\nfor expense in expenses:\n    category = expense[\"category\"]\n    totals[category] = totals.get(category, 0) + expense[\"amount\"]\nprint(totals[\"food\"])"
    },
    "questions": [
      {
        "type": "choice",
        "prompt": {
          "cs": "Proč reprezentujeme malé měnové jednotky celými čísly?",
          "en": "Why represent smallest currency units as integers?"
        },
        "options": [
          {
            "cs": "Abychom omezili chyby binárního zaokrouhlení.",
            "en": "To avoid binary rounding issues."
          },
          {
            "cs": "Aby výdaj nikdy nemohl být nulový.",
            "en": "So expenses can never be zero."
          },
          {
            "cs": "Aby nebylo nutné testovat.",
            "en": "So testing is unnecessary."
          }
        ],
        "answer": 0,
        "hint": {
          "cs": "Desetinná float čísla nejsou vždy přesná.",
          "en": "Floating-point decimals are not always exact."
        },
        "why": {
          "cs": "Celé jednotky jsou vhodné pro přesný součet.",
          "en": "Integer units suit exact summation."
        },
        "id": "01-26-a"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "amounts = [100, 250, 50]\nprint(sum(amounts))",
        "answer": "400",
        "hint": {
          "cs": "Sečti všechny prvky.",
          "en": "Add all elements."
        },
        "why": {
          "cs": "Celkové výdaje jsou 400.",
          "en": "Total expenses are 400."
        },
        "id": "01-26-b"
      },
      {
        "type": "predict",
        "prompt": {
          "cs": "Co se vypíše?",
          "en": "What is printed?"
        },
        "code": "totals = {\"food\": 100}\ntotals[\"food\"] += 50\nprint(totals[\"food\"])",
        "answer": "150",
        "hint": {
          "cs": "Stejná kategorie se sčítá.",
          "en": "The same category accumulates."
        },
        "why": {
          "cs": "Kategorie food má součet 150.",
          "en": "The food category totals 150."
        },
        "id": "01-26-c"
      },
      {
        "type": "choice",
        "prompt": {
          "cs": "Který test odhalí chybu při prázdném seznamu výdajů?",
          "en": "Which test detects an empty-expense-list bug?"
        },
        "options": [
          {
            "cs": "expenses = []; výsledek 0.",
            "en": "expenses = []; result 0."
          },
          {
            "cs": "Pouze expenses = [100].",
            "en": "Only expenses = [100]."
          },
          {
            "cs": "Pouze dlouhý seznam.",
            "en": "Only a long list."
          }
        ],
        "answer": 0,
        "hint": {
          "cs": "Zvaž nulový počet prvků.",
          "en": "Consider zero elements."
        },
        "why": {
          "cs": "Prázdný seznam nesmí způsobit pád.",
          "en": "An empty list must not crash."
        },
        "id": "01-26-d"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Krok 1: vypiš součet amount všech výdajů v expenses. Použij cyklus nebo comprehension.",
          "en": "Step 1: print the sum of amount for all expenses. Use a loop or comprehension."
        },
        "answer": "300",
        "starter": "",
        "code": "expenses = [{\"category\": \"food\", \"amount\": 200}, {\"category\": \"travel\", \"amount\": 100}]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "Subscript",
              "label": "index"
            },
            {
              "load": "expenses",
              "label": "expenses"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "expenses": [
                  {
                    "category": "food",
                    "amount": 200
                  },
                  {
                    "category": "travel",
                    "amount": 100
                  }
                ]
              },
              "expected": "300"
            },
            {
              "inputs": {
                "expenses": []
              },
              "expected": "0"
            },
            {
              "inputs": {
                "expenses": [
                  {
                    "category": "food",
                    "amount": 50
                  }
                ]
              },
              "expected": "50"
            }
          ]
        },
        "hint": {
          "cs": "Pro každý výdaj vyber expense[\"amount\"].",
          "en": "Select expense[\"amount\"] for each expense."
        },
        "why": {
          "cs": "Sečteš hodnoty ze strukturovaných záznamů.",
          "en": "You sum values from structured records."
        },
        "id": "01-26-e",
        "solution": "print(sum([expense[\"amount\"] for expense in expenses]))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Krok 2: vytvoř slovník totals se součty podle category pomocí for a get(). Vypiš totals.get(target, 0).",
          "en": "Step 2: create totals with sums by category using for and get(). Print totals.get(target, 0)."
        },
        "answer": "150",
        "starter": "",
        "code": "expenses = [{\"category\": \"food\", \"amount\": 100}, {\"category\": \"food\", \"amount\": 50}, {\"category\": \"travel\", \"amount\": 30}]\ntarget = \"food\"",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "For",
              "label": "for"
            },
            {
              "method": "get",
              "label": ".get()"
            },
            {
              "node": "Add",
              "label": "+"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "expenses": [
                  {
                    "category": "food",
                    "amount": 100
                  },
                  {
                    "category": "food",
                    "amount": 50
                  },
                  {
                    "category": "travel",
                    "amount": 30
                  }
                ],
                "target": "food"
              },
              "expected": "150",
              "state": {
                "totals": {
                  "food": 150,
                  "travel": 30
                }
              }
            },
            {
              "inputs": {
                "expenses": [],
                "target": "food"
              },
              "expected": "0",
              "state": {
                "totals": {}
              }
            },
            {
              "inputs": {
                "expenses": [
                  {
                    "category": "travel",
                    "amount": 20
                  }
                ],
                "target": "food"
              },
              "expected": "0",
              "state": {
                "totals": {
                  "travel": 20
                }
              }
            }
          ]
        },
        "hint": {
          "cs": "Aktualizuj totals[category] o amount každého výdaje.",
          "en": "Update totals[category] by each expense's amount."
        },
        "why": {
          "cs": "Opakované kategorie se správně sčítají.",
          "en": "Repeated categories accumulate correctly."
        },
        "id": "01-26-f",
        "solution": "totals = {}\nfor expense in expenses:\n    category = expense[\"category\"]\n    totals[category] = totals.get(category, 0) + expense[\"amount\"]\nprint(totals.get(target, 0))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Krok 3: vypiš Remaining: a rozdíl budget - sum(amounts) pomocí f-stringu. Záporný výsledek ponech.",
          "en": "Step 3: print Remaining: and budget - sum(amounts) with an f-string. Preserve negative results."
        },
        "answer": "Remaining: 500",
        "starter": "",
        "code": "budget = 1000\namounts = [300, 200]",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "node": "JoinedStr",
              "label": "f-string"
            },
            {
              "node": "Sub",
              "label": "-"
            },
            {
              "call": "sum",
              "label": "sum()"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "budget": 1000,
                "amounts": [
                  300,
                  200
                ]
              },
              "expected": "Remaining: 500"
            },
            {
              "inputs": {
                "budget": 100,
                "amounts": [
                  200
                ]
              },
              "expected": "Remaining: -100"
            },
            {
              "inputs": {
                "budget": 500,
                "amounts": []
              },
              "expected": "Remaining: 500"
            }
          ]
        },
        "hint": {
          "cs": "f\"Remaining: {budget - sum(amounts)}\"",
          "en": "f\"Remaining: {budget - sum(amounts)}\""
        },
        "why": {
          "cs": "Report ukazuje i překročení rozpočtu.",
          "en": "The report also shows overspending."
        },
        "id": "01-26-g",
        "solution": "print(f\"Remaining: {budget - sum(amounts)}\")"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Krok 4: definuj status(budget, total), která vrátí Over pokud total > budget, jinak OK. Vypiš status(limit, spent).",
          "en": "Step 4: define status(budget, total) returning Over if total > budget, otherwise OK. Print status(limit, spent)."
        },
        "answer": "Over",
        "starter": "",
        "code": "limit = 100\nspent = 101",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "function": "status",
              "label": "def status"
            },
            {
              "node": "If",
              "label": "if"
            },
            {
              "node": "Gt",
              "label": ">"
            },
            {
              "node": "Return",
              "label": "return"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "limit": 100,
                "spent": 101
              },
              "expected": "Over",
              "functionCheck": {
                "name": "status",
                "args": [
                  5,
                  5
                ],
                "expected": "OK"
              }
            },
            {
              "inputs": {
                "limit": 100,
                "spent": 100
              },
              "expected": "OK",
              "functionCheck": {
                "name": "status",
                "args": [
                  5,
                  6
                ],
                "expected": "Over"
              }
            },
            {
              "inputs": {
                "limit": 100,
                "spent": 0
              },
              "expected": "OK",
              "functionCheck": {
                "name": "status",
                "args": [
                  0,
                  0
                ],
                "expected": "OK"
              }
            }
          ]
        },
        "hint": {
          "cs": "Překročení znamená striktně >.",
          "en": "Overspending means strictly >."
        },
        "why": {
          "cs": "Rovnost s limitem je povolena.",
          "en": "Equality with the limit is allowed."
        },
        "id": "01-26-h",
        "solution": "def status(budget, total):\n    if total > budget:\n        return \"Over\"\n    return \"OK\"\nprint(status(limit, spent))"
      },
      {
        "type": "code",
        "prompt": {
          "cs": "Finále: definuj report(expenses, budget), která vrátí slovník s total, remaining a status (Over nebo OK). Vypiš zbývající částku z report(data, limit).",
          "en": "Finale: define report(expenses, budget) returning a dictionary with total, remaining and status (Over or OK). Print remaining from report(data, limit)."
        },
        "answer": "30",
        "starter": "",
        "code": "data = [{\"category\": \"food\", \"amount\": 30}, {\"category\": \"travel\", \"amount\": 40}]\nlimit = 100",
        "grade": {
          "kind": "exercise",
          "requirements": [
            {
              "function": "report",
              "label": "def report"
            },
            {
              "node": "Return",
              "label": "return"
            },
            {
              "node": "Dict",
              "label": "dictionary"
            },
            {
              "node": "Sub",
              "label": "-"
            },
            {
              "call": "print",
              "label": "print()"
            }
          ],
          "cases": [
            {
              "inputs": {
                "data": [
                  {
                    "category": "food",
                    "amount": 30
                  },
                  {
                    "category": "travel",
                    "amount": 40
                  }
                ],
                "limit": 100
              },
              "expected": "30",
              "functionCheck": {
                "name": "report",
                "args": [
                  [
                    {
                      "category": "x",
                      "amount": 7
                    }
                  ],
                  5
                ],
                "expected": {
                  "total": 7,
                  "remaining": -2,
                  "status": "Over"
                }
              }
            },
            {
              "inputs": {
                "data": [],
                "limit": 10
              },
              "expected": "10",
              "functionCheck": {
                "name": "report",
                "args": [
                  [],
                  0
                ],
                "expected": {
                  "total": 0,
                  "remaining": 0,
                  "status": "OK"
                }
              }
            },
            {
              "inputs": {
                "data": [
                  {
                    "category": "x",
                    "amount": 20
                  }
                ],
                "limit": 10
              },
              "expected": "-10",
              "functionCheck": {
                "name": "report",
                "args": [
                  [
                    {
                      "category": "x",
                      "amount": 4
                    }
                  ],
                  4
                ],
                "expected": {
                  "total": 4,
                  "remaining": 0,
                  "status": "OK"
                }
              }
            }
          ]
        },
        "hint": {
          "cs": "Vypočti total, remaining a podle hranice status, potom vrať slovník.",
          "en": "Calculate total, remaining and status, then return a dictionary."
        },
        "why": {
          "cs": "Spojil jsi kolekce, funkce, podmínky a testování do jednoho programu.",
          "en": "You combined collections, functions, conditions and testing in one program."
        },
        "id": "01-26-i",
        "solution": "def report(expenses, budget):\n    total = sum([e[\"amount\"] for e in expenses])\n    remaining = budget - total\n    status = \"Over\" if total > budget else \"OK\"\n    return {\"total\": total, \"remaining\": remaining, \"status\": status}\nprint(report(data, limit)[\"remaining\"])"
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
