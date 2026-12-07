const nextMessageText = 'Next ▷'

function generateQuizHTML(quiz) {
  return `<div class="personality-quiz">
    ${generateWelcomeHTML(quiz)}
    ${generateQuestionListHTML(quiz)}
    ${generateNatureConfirmationHTML(quiz)}
    ${generatePkmnConfirmationHTML(quiz)}
  </div>`;
}

function generateWelcomeHTML(quiz) {
  const messages = quiz.welcome_messages || [ 'Missing welcome_messages' ];

  const messageHTML = messages.map(generateWelcomeMessageHTML).join('\n');
  return `<div class="welcome">
    ${messageHTML}
  </div>`
}

function generateWelcomeMessageHTML(text) {
  return `<div class="textbox welcome__message-wrapper">
    <p class="message">${text}</p>
    <details class="next-message">
      <summary>${nextMessageText}</summary>
    </details>
  </div>`
}

function generateQuestionListHTML(quiz) {
  const questions = quiz.questions || [];
  // TODO: Shuffle questions?

  const questionHTML = questions.map(generateQuestionHTML).join('\n');
  return `<div class="questions_wrapper">
    ${questionHTML}
  </div>`
}

function generateQuestionHTML(question) {
  const classList = [];

  // Possibile values: pro, con, type
  classList.push(question.type);

  // Relative order in determining final value for this question type
  classList.push(`lv_${question.refinement || 0}`)
  classList.push(`lv_${question.type}_${question.refinement || 0}`)

  // Is this question conditional on a previous one?
  if(!isNaN(question.require_answer) || typeof(question.require_answer) == 'string') {
    classList.push(`if_${question.type}_${question.require_answer}`)
    classList.push('conditional');
  }

  const answersHTML = question.answers.map( (answer) => generateAnswerHTML(answer, question)).join('\n');

  return `<div class="textbox question ${classList.join(' ')}">
    <p class="question_prompt">${question.prompt}</p>
    <div class="question_answers textbox_popup">
      ${answersHTML}
    </div>
  </div>`
}

function generateAnswerHTML(answer, question) {
  const classList = [];

  // Track this attribute and the attributes it was chosen over
  for(let a=0; a<question.answers.length; a++) {
    const possibleAnswer = question.answers[a];
    if(answer.val == possibleAnswer.val) {
      classList.push(`${question.type}_${answer.val}`)

      if(isNaN(answer.val)) {
        // Also save the answer as an index value
        classList.push(`ans_${question.type}_${question.refinement || 0}_${a}`)
      }
    }
    else {
      classList.push(`not_${question.type}_${possibleAnswer.val}`)
    }
  }
  return `<details class="answer ${classList.join(' ')}">
    <summary>${answer.response}</summary>
  </details>`
}

function generateNatureConfirmationHTML(quiz) {
  const natureConfirmations = quiz.nature_confirmations || [];
  const messages = [];

  // Note: natures is defined in pokemadness_consts.js
  for(let n=0; n<natures.length; n++) {
    const nature = natures[n];
    const natureMessages = natureConfirmations.find( obj => obj.id == nature.id ) || [`You are ${nature.name}!`];
    messages.push(generateNatureMessagesHTML(nature, natureMessages));
  }
}

function generateNatureMessagesHTML(nature, natureMessages) {

}

function generatePkmnConfirmationHTML(quiz) {
  // TODO
}