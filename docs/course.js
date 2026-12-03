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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
        }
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
