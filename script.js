const questions = [
  {
    question: "Do you accept all major credit cards?",
    answer: "Yes, we accept all major credit cards.",
  },

  {
    question: "Do you support Local farmers?",
    answer: "Yes, we support Local farmers.",
  },

  {
    question: "Do You Use Organic Ingredients?",
    answer: "Yes, we use Organic Ingredients.",
  },
];

const displayQuestions = (questions) => {
  return questions.map(
    (question) =>
      `
        <div class="card">
            <h3>${question.question} <span class="plus">+</span></h3>
            <p style="display: none; border-top: 1px solid gray; padding-top: 1rem; padding-bottom: 1rem;">${question.answer}</p>
        </div>
        `,
  );
};

document.addEventListener("DOMContentLoaded", () => {
  document.querySelector(".articles").innerHTML =
    displayQuestions(questions).join("");
  document.querySelectorAll(".plus").forEach((plus) => {
    plus.onclick = () => {
      if (plus.innerHTML === "-") {
        plus.parentElement.nextElementSibling.style.display = "none";
        plus.innerHTML = "+";
      } else {
        plus.parentElement.nextElementSibling.style.display = "block";
        plus.innerHTML = "-";
      }
      plus.classList.toggle("active");
    };
  });
  
});
