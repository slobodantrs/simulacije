/* 28.11.2026 – Q5: preuzeto sa svetprogramiranja.com (public/js/quiz.js, V3), da kvizovi rade i izgledaju isto na oba sajta. */
/* =========================================================
   GLOBAL QUIZ SYSTEM

   Radi za sve:
   .quiz
   .check-btn
   .reset-quiz

   Ne zavisi od ID-ja konkretnog kviza.

   V2 (02.11.2026):
   - poruke na srpskom ili engleskom prema <html lang="...">
   - data-hint na .check-btn: objašnjenje koje se prikaže
     posle netačnog odgovora
   - #reset-quiz (stari kvizovi) radi kao .reset-quiz

   V3 (08.11.2026):
   - ispravljena greška zbog koje kviz nije radio na
     engleskim stranama (TEXT se koristio pre definisanja)
   - dugme "Resetuj kviz" bez klase (izgubljena pri prenosu
     sa Weebly-ja) prepoznaje se po tekstu
   - .python-quiz: igrice "popuni kod" i "izaberi odgovor"
     preko data-* atributa (umesto starih onclick funkcija):
       <div class="python-quiz" data-tacno="a||c">  izbor
         <button class="py-izbor" data-izbor="a">...</button>
       <input data-tacno="range(5)||range(0,5)">     unos
       <button class="py-proveri">Proveri odgovor</button>
       <p class="py-rezultat"></p>
     Razmaci se pri poređenju ne računaju, ' i " su isto.
     data-netacno: poruka posle netačnog odgovora,
     data-tacno-poruka: poruka posle tačnog odgovora.

   ========================================================= */

(function () {
    "use strict";

    /* Poruke prema jeziku strane */
    const isSerbian = /^sr/i.test(document.documentElement.lang || "sr");

    const TEXT = isSerbian
        ? {
              select: "Izaberi jedan odgovor.",
              correct: "✔ Tačno!",
              incorrect: "✖ Netačno.",
              start: "Reši kviz da vidiš rezultat.",
              perfect: "Sve tačno! Odlično!",
              great: "Odlično! Dobro razumeš temu.",
              good: "Dobar napredak! Ponovi još jednom lekciju.",
              keep: "Vežbaj još malo i pokušaj ponovo.",
          }
        : {
              select: "Please select an answer.",
              correct: "✔ Correct!",
              incorrect: "✖ Incorrect.",
              start: "Solve the quiz to see your result.",
              perfect: "Perfect score! Excellent work!",
              great: "Great job! You understand the topic very well.",
              good: "Good progress! Review the topic once more.",
              keep: "Keep practicing and try again.",
          };


    function initQuiz(quiz) {

        if (quiz.dataset.quizInitialized === "1") {
            return;
        }

        quiz.dataset.quizInitialized = "1";


        const questions =
            Array.from(
                quiz.querySelectorAll(".question")
            );


        const checkButtons =
            quiz.querySelectorAll(".check-btn");


        const resetButton =
            quiz.querySelector(".reset-quiz") ||
            quiz.querySelector("[data-quiz-reset]") ||
            quiz.querySelector("#reset-quiz") ||
            Array.from(quiz.querySelectorAll("button:not(.check-btn)")).find(
                (b) => /reset|ponovi/i.test(b.textContent || "")
            );


        const resultElements =
            quiz.querySelectorAll(".result");


        const progressFill =
            quiz.querySelector(".progress-fill");


        const message =
            quiz.querySelector(".quiz-message");


        function getAnswer(button) {

            return button
                .getAttribute("data-answer");
        }


        function getQuestion(button) {

            return button.closest(".question");
        }


        function checkQuestion(button) {

            const question =
                getQuestion(button);


            if (!question) {
                return;
            }


            const answer =
                getAnswer(button);


            const checked =
                question.querySelector(
                    'input[type="radio"]:checked'
                );


            const result =
                question.querySelector(
                    ".result"
                );


            if (!result) {
                return;
            }


            if (!checked) {

                result.textContent = TEXT.select;

                result.classList.remove(
                    "correct",
                    "incorrect"
                );

                result.classList.add(
                    "unanswered"
                );

                return;
            }


            if (checked.value === answer) {

                result.textContent = TEXT.correct;

                result.classList.remove(
                    "incorrect",
                    "unanswered"
                );

                result.classList.add(
                    "correct"
                );

            } else {

                const hint = button.getAttribute("data-hint");

                result.textContent = hint
                    ? TEXT.incorrect + " " + hint
                    : TEXT.incorrect;

                result.classList.remove(
                    "correct",
                    "unanswered"
                );

                result.classList.add(
                    "incorrect"
                );
            }


            updateProgress();
        }


        function updateProgress() {

            if (!checkButtons.length) {
                return;
            }


            let answered = 0;
            let correct = 0;


            questions.forEach((question) => {

                const checked =
                    question.querySelector(
                        'input[type="radio"]:checked'
                    );


                if (checked) {

                    answered++;

                    const checkButton =
                        question.querySelector(
                            ".check-btn"
                        );


                    if (
                        checkButton &&
                        checked.value ===
                            checkButton.getAttribute(
                                "data-answer"
                            )
                    ) {

                        correct++;
                    }
                }
            });


            const total =
                questions.length;


            const percent =
                total > 0
                    ? (correct / total) * 100
                    : 0;


            if (progressFill) {

                progressFill.style.width =
                    percent + "%";
            }


            if (!message) {
                return;
            }


            if (answered === 0) {

                message.textContent =
                    TEXT.start;

            } else if (correct === total) {

                message.textContent =
                    TEXT.perfect;

            } else if (percent >= 75) {

                message.textContent =
                    TEXT.great;

            } else if (percent >= 50) {

                message.textContent =
                    TEXT.good;

            } else {

                message.textContent =
                    TEXT.keep;
            }
        }


        function resetQuiz() {

            quiz
                .querySelectorAll(
                    'input[type="radio"]'
                )
                .forEach((radio) => {

                    radio.checked = false;
                });


            resultElements.forEach(
                (result) => {

                    result.textContent = "";

                    result.classList.remove(
                        "correct",
                        "incorrect",
                        "unanswered"
                    );
                }
            );


            if (progressFill) {

                progressFill.style.width =
                    "0%";
            }


            if (message) {

                message.textContent =
                    TEXT.start;
            }
        }


        /* -----------------------------------------
           Check buttons
           ----------------------------------------- */

        checkButtons.forEach(
            (button) => {

                if (
                    button.dataset.quizButtonInitialized ===
                    "1"
                ) {
                    return;
                }


                button.dataset.quizButtonInitialized =
                    "1";


                if (!button.hasAttribute("type")) {
                    button.setAttribute(
                        "type",
                        "button"
                    );
                }


                button.addEventListener(
                    "click",
                    function (event) {

                        event.preventDefault();

                        checkQuestion(button);
                    }
                );
            }
        );


        /* -----------------------------------------
           Reset
           ----------------------------------------- */

        if (resetButton) {

            if (
                resetButton.dataset.quizResetInitialized !==
                "1"
            ) {

                resetButton.dataset.quizResetInitialized =
                    "1";


                if (!resetButton.hasAttribute("type")) {
                    resetButton.setAttribute(
                        "type",
                        "button"
                    );
                }


                resetButton.addEventListener(
                    "click",
                    function (event) {

                        event.preventDefault();

                        resetQuiz();
                    }
                );
            }
        }


        /* -----------------------------------------
           Inicijalno stanje
           ----------------------------------------- */

        updateProgress();
    }


    /* -----------------------------------------
       Igrice .python-quiz (V3)
       ----------------------------------------- */

    const TACNO = isSerbian ? "✔ Tačno!" : "✔ Correct!";
    const NETACNO = isSerbian ? "✖ Netačno, probaj ponovo." : "✖ Incorrect, try again.";
    const UNESI = isSerbian ? "Upiši odgovor." : "Please enter an answer.";

    function normalizuj(tekst) {
        return String(tekst || "")
            .replace(/\s+/g, "")
            .replace(/'/g, '"');
    }

    function prihvaceni(element) {
        return (element.getAttribute("data-tacno") || "")
            .split("||")
            .map(normalizuj);
    }

    function prikazi(igra, tacno, prazno) {
        let rezultat = igra.querySelector(".py-rezultat");
        if (!rezultat) {
            rezultat = document.createElement("p");
            rezultat.className = "py-rezultat";
            rezultat.setAttribute("aria-live", "polite");
            igra.appendChild(rezultat);
        }
        rezultat.classList.remove("correct", "incorrect", "unanswered");
        if (prazno) {
            rezultat.textContent = UNESI;
            rezultat.classList.add("unanswered");
            return;
        }
        rezultat.textContent = tacno
            ? igra.getAttribute("data-tacno-poruka") || TACNO
            : igra.getAttribute("data-netacno") || NETACNO;
        rezultat.classList.add(tacno ? "correct" : "incorrect");
    }

    function initPythonQuiz(igra) {
        if (igra.dataset.quizInitialized === "1") return;
        igra.dataset.quizInitialized = "1";

        /* izbor jednog od ponuđenih odgovora */
        igra.querySelectorAll(".py-izbor").forEach((dugme) => {
            if (!dugme.hasAttribute("type")) dugme.setAttribute("type", "button");
            dugme.addEventListener("click", () => {
                igra.querySelectorAll(".py-izbor").forEach((d) =>
                    d.classList.toggle("izabrano", d === dugme)
                );
                const tacno = prihvaceni(igra).includes(
                    normalizuj(dugme.getAttribute("data-izbor"))
                );
                prikazi(igra, tacno, false);
            });
        });

        /* upisivanje koda u polje (jedno ili više polja) */
        const proveri = igra.querySelector(".py-proveri");
        if (proveri) {
            if (!proveri.hasAttribute("type")) proveri.setAttribute("type", "button");
            const polja = Array.from(igra.querySelectorAll("input[data-tacno]"));
            const provera = () => {
                if (polja.some((p) => !p.value.trim())) {
                    prikazi(igra, false, true);
                    return;
                }
                const tacno = polja.every((p) =>
                    prihvaceni(p).includes(normalizuj(p.value))
                );
                prikazi(igra, tacno, false);
            };
            proveri.addEventListener("click", provera);
            polja.forEach((p) =>
                p.addEventListener("keydown", (e) => {
                    if (e.key === "Enter") provera();
                })
            );
        }
    }


    function initQuizzes(root = document) {

        const quizzes =
            root.querySelectorAll(".quiz");


        quizzes.forEach(initQuiz);

        root.querySelectorAll(".python-quiz").forEach(initPythonQuiz);
    }


    function start() {

        initQuizzes(document);

        window.initQuizzes =
            initQuizzes;
    }


    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            start
        );

    } else {

        start();
    }

})();