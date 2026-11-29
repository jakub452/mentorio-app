import testIcon from '../assets/logo/mentorio-znak.svg'

export const fakeApi = [
    {
        id: 1,
        image: testIcon,
        name: "Anna Kowalska",
        major: "Informatyka",
        year: 3,
        price: 40,
        description: "Tłumaczę granice, pochodne i całki na przykładach z kolokwiów. Pomagam też z podstawami programowania w C i Pythonie.",
        active: {
            day: {
                pon: { time: 1600 },
                wt: { time: 1800 },
                sr: { time: 1400 },
                pia: { time: 2000 },
                nd: { time: 1600 }
            }
        }
    },
    {
        id: 2,
        image: testIcon,
        name: "Michał Nowak",
        major: "Matematyka",
        year: 4,
        price: 35,
        description: "Pomagam z algebrą liniową, analizą matematyczną i równaniami różniczkowymi. Stawiam na proste wyjaśnienia i rozwiązywanie zadań krok po kroku.",
        active: {
            day: {
                pon: { time: 1400 },
                wt: { time: 1600 },
                cz: { time: 1800 },
                so: { time: 2000 }
            }
        }
    },
    {
        id: 3,
        image: testIcon,
        name: "Ola Wiśniewska",
        major: "Matematyka",
        year: 3,
        price: 30,
        description: "Przygotowuję do kolokwiów i egzaminów z matematyki. Pomagam z funkcjami, macierzami, geometrią analityczną i rachunkiem prawdopodobieństwa.",
        active: {
            day: {
                pon: { time: 1800 },
                sr: { time: 1600 },
                cz: { time: 1400 },
                pia: { time: 1800 },
                so: { time: 1600 }
            }
        }
    },
    {
        id: 4,
        image: testIcon,
        name: "Piotr Zieliński",
        major: "Informatyka",
        year: 5,
        price: 45,
        description: "Pomagam w nauce algorytmiki, struktur danych i programowania obiektowego. Wyjaśniam zagadnienia z Javy, C++ i baz danych na praktycznych przykładach.",
        active: {
            day: {
                wt: { time: 2000 },
                sr: { time: 1800 },
                cz: { time: 1600 },
                pia: { time: 1400 },
                nd: { time: 1800 }
            }
        }
    },
    {
        id: 5,
        image: testIcon,
        name: "Katarzyna Wójcik",
        major: "Fizyka",
        year: 4,
        price: 38,
        description: "Wyjaśniam mechanikę klasyczną, termodynamikę i elektrodynamikę. Pomagam zrozumieć teorię oraz rozwiązywać zadania rachunkowe.",
        active: {
            day: {
                pon: { time: 2000 },
                wt: { time: 1400 },
                sr: { time: 1600 },
                so: { time: 1800 },
                nd: { time: 1400 }
            }
        }
    },
    {
        id: 6,
        image: testIcon,
        name: "Jakub Kamiński",
        major: "Chemia",
        year: 3,
        price: 42,
        description: "Pomagam z chemią organiczną, nieorganiczną i analityczną. Pokazuję, jak rozwiązywać zadania obliczeniowe i zapamiętywać najważniejsze reakcje.",
        active: {
            day: {
                pon: { time: 1400 },
                sr: { time: 2000 },
                cz: { time: 1800 },
                pia: { time: 1600 },
                so: { time: 1400 },
                nd: { time: 2000 }
            }
        }
    },
    {
        id: 7,
        image: testIcon,
        name: "Zuzanna Lewandowska",
        major: "Chemia",
        year: 5,
        price: 50,
        description: "Przygotowuję do trudniejszych egzaminów z chemii. Pomagam z mechanizmami reakcji, syntezą organiczną i interpretacją wyników doświadczeń.",
        active: {
            day: {
                wt: { time: 1800 },
                sr: { time: 1400 },
                cz: { time: 2000 },
                pia: { time: 1600 },
                nd: { time: 1800 }
            }
        }
    },
    {
        id: 8,
        image: testIcon,
        name: "Mateusz Dąbrowski",
        major: "Fizyka",
        year: 2,
        price: 25,
        description: "Pomagam opanować podstawy fizyki, mechanikę i optykę. Tłumaczę wzory na konkretnych przykładach i wspólnie rozwiązujemy zadania.",
        active: {
            day: {
                pon: { time: 1600 },
                wt: { time: 2000 },
                cz: { time: 1400 },
                so: { time: 1600 }
            }
        }
    },
    {
        id: 9,
        image: testIcon,
        name: "Natalia Szymańska",
        major: "Chemia",
        year: 4,
        price: 35,
        description: "Pomagam w nauce chemii fizycznej i analitycznej. Wyjaśniam obliczenia, równowagi chemiczne, kinetykę reakcji i zagadnienia laboratoryjne.",
        active: {
            day: {
                pon: { time: 1800 },
                wt: { time: 1400 },
                sr: { time: 2000 },
                pia: { time: 1800 },
                so: { time: 2000 },
                nd: { time: 1600 }
            }
        }
    },
    {
        id: 10,
        image: testIcon,
        name: "Bartosz Woźniak",
        major: "Informatyka",
        year: 2,
        price: 30,
        description: "Pomagam początkującym w nauce programowania. Tłumaczę podstawy Pythona, JavaScriptu, HTML i CSS oraz pokazuję, jak tworzyć pierwsze projekty.",
        active: {
            day: {
                pon: { time: 1400 },
                wt: { time: 1600 },
                sr: { time: 1800 },
                cz: { time: 2000 },
                nd: { time: 1400 }
            }
        }
    },
    {
        id: 11,
        image: testIcon,
        name: "Wiktoria Kozłowska",
        major: "Chemia",
        year: 3,
        price: 40,
        description: "Pomagam z podstawami chemii organicznej i nieorganicznej. Wspólnie rozwiązujemy zadania, zapisujemy reakcje i przygotowujemy się do kolokwiów.",
        active: {
            day: {
                wt: { time: 2000 },
                sr: { time: 1600 },
                cz: { time: 1400 },
                pia: { time: 2000 },
                so: { time: 1800 }
            }
        }
    },
    {
        id: 12,
        image: testIcon,
        name: "Szymon Jankowski",
        major: "Fizyka",
        year: 5,
        price: 55,
        description: "Pomagam z zaawansowanymi zagadnieniami fizyki, mechaniką kwantową i elektrodynamiką. Przygotowuję do egzaminów i pomagam w analizie trudnych problemów.",
        active: {
            day: {
                pon: { time: 2000 },
                wt: { time: 1800 },
                sr: { time: 1400 },
                cz: { time: 1600 },
                pia: { time: 1800 },
                nd: { time: 2000 }
            }
        }
    },
];