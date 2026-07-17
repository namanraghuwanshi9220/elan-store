const faqQuestions = document.querySelectorAll(".faq-question");

    if (faqQuestions.length) {
        faqQuestions.forEach(question => {
            question.addEventListener("click", function () {
                const currentItem = this.parentElement;
                const currentAnswer = currentItem.querySelector(".faq-answer");
                const isCurrentlyActive = currentItem.classList.contains("active");

                // अन्य सभी FAQs को बंद करें
                document.querySelectorAll(".faq-item").forEach(item => {
                    if (item !== currentItem) {
                        item.classList.remove("active");
                        const answer = item.querySelector(".faq-answer");
                        if (answer) answer.style.display = "none";
                    }
                });

                if (isCurrentlyActive) {
                    currentItem.classList.remove("active");
                    if (currentAnswer) currentAnswer.style.display = "none";
                } else {
                    currentItem.classList.add("active");
                    if (currentAnswer) currentAnswer.style.display = "block";
                }
            });
        });
    }