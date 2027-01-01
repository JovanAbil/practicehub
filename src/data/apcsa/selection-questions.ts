import { Question } from '@/types/quiz';

// Topic: selection
// Math Enabled: true
// Questions: 24

export const selectionQuestions: Question[] = [
  {
    id: "selection-1",
    type: "free-response",
    question: "What are relational operators?",
    correctAnswer: "Greater or less than (and equal to)",
  },
  {
    id: "selection-2",
    type: "free-response",
    question: "Can you set a boolean to a comparison operator?",
    correctAnswer: "Yes, it will set the boolean to whether the comparison is true or false",
  },
  {
    id: "selection-3",
    type: "free-response",
    question: "What is the relational operator for checking if two things are equal?",
    correctAnswer: "==",
  },
  {
    id: "selection-4",
    type: "free-response",
    question: "What is the relational operator for checking if two things are not equal?",
    correctAnswer: "!=",
  },
  {
    id: "selection-5",
    type: "free-response",
    question: "Does creating 2 reference objects with the same data make them equal to each other when checked by a boolean? Why?",
    correctAnswer: "No because it creates two places in the reference",
  },
  {
    id: "selection-6",
    type: "free-response",
    question: "How would you make an if statement in java?",
    correctAnswer: "if (booleanExpression)\n{\n\n}",
  },
  {
    id: "selection-7",
    type: "free-response",
    question: "How would you make an if-else statement in java?",
    correctAnswer: "if (booleanExpression)\n{\n\n}\nelse\n{\n\n}",
  },
  {
    id: "selection-8",
    type: "free-response",
    question: "How would you make an if-else-if-else statement in java?",
    correctAnswer: "if (booleanExpression)\n{\n\n}\nelse if (other booleanExpression)\n{\n\n}\nelse\n{\n\n}",
  },
  {
    id: "selection-9",
    type: "free-response",
    question: "How many else-if statements can you have in an if statement?",
    correctAnswer: "As many as you want",
  },
  {
    id: "selection-10",
    type: "free-response",
    question: "Are you required to have an else if statement or else statement each time?",
    correctAnswer: "No",
  },
  {
    id: "selection-11",
    type: "free-response",
    question: "Does the order matter for if statements and if so what is the order?",
    correctAnswer: "Yes, if, else if, else",
  },
  {
    id: "selection-12",
    type: "free-response",
    question: "What are the conditionals for ‘and’ in if statements in java?",
    correctAnswer: "&&",
  },
  {
    id: "selection-13",
    type: "free-response",
    question: "What are the conditionals for ‘or’ in if statements in java?",
    correctAnswer: "||",
  },
  {
    id: "selection-14",
    type: "free-response",
    question: "If there are two strings and you check if they equal each other using boolean [var name] = (string1 == string2); and they equal the same thing but labeled as new String, will it be true or false?",
    correctAnswer: "False because it created 2 new places in the reference and since the references aren’t equal, they aren’t equal. ",
  },
  {
    id: "selection-15",
    type: "free-response",
    question: "What is a short circuit evaluation",
    correctAnswer: "It checks if the first one is true and if it is, it just labels it as true and moves on instead of checking the second one. Also works with ‘and’ and it skipping the second check if the first one is false.",
  },
  {
    id: "selection-16",
    type: "free-response",
    question: "What is the rule for De Morgan's Laws?",
    correctAnswer: "Flip the conditional (from or to and, and to or) and flip the ! (remove it if it is there, add ! if it isn't there).",
  },
  {
    id: "selection-17",
    type: "free-response",
    question: "What does string.substring(a, b) do?",
    correctAnswer: "It takes the string within the string \"string\" such that $a$ includes the character at that index, $b$ doesn’t include the character at that index. ",
  },
  {
    id: "selection-18",
    type: "free-response",
    question: "What does string.substring(a) do?",
    correctAnswer: "It takes the string within the string \"string\" such that $a$ includes the character at that index all the way to the end.",
  },
  {
    id: "selection-19",
    type: "free-response",
    question: "What does string.charAt(index) do?",
    correctAnswer: "Gives the character at that index (index must be an integer) as an string.",
  },
  {
    id: "selection-20",
    type: "free-response",
    question: "What does string.indexOf(str) do?",
    correctAnswer: "Gives the first index of the \"str\" in string as an integer. -1 if not found.",
  },
  {
    id: "selection-21",
    type: "free-response",
    question: "What does string.equals(str) do?",
    correctAnswer: "Is a boolean expression that checks if the string equals another string.",
  },
  {
    id: "selection-22",
    type: "free-response",
    question: "Does an else if chain run if the first if is met?",
    correctAnswer: "No.",
  },
  {
    id: "selection-23",
    type: "free-response",
    question: "What happens when you do string.substring(a, a)?",
    correctAnswer: "Nothing prints.",
  },
  {
    id: "selection-24",
    type: "free-response",
    question: "What happens when there is no toString() in the object and it is called assuming the object exists?",
    correctAnswer: "It sends the default toString method from the Object class.",
  },
  {
    id: "selection-25",
    type: "free-response",
    question: "What prints when there is no toString()?",
    correctAnswer: "The reference to the location in memory",
  },
  {
    id: "selection-26",
    type: "free-response",
    question: "What is the result if you divide an int by and int and do not cast?",
    correctAnswer: "You get an unrounded int.",
    explanation: "Truncated means unrounded",
  },
  {
    id: "selection-27",
    type: "free-response",
    question: "This keyword will break a loop correctly only when also inside a method?",
    correctAnswer: "Return",
  },
  {
    id: "selection-28",
    type: "free-response",
    question: "This keyword skips to the next iteration of the loop?",
    correctAnswer: "Continue",
  },
  {
    id: "selection-29",
    type: "free-response",
    question: "Does $a<a$ evaluate in Java such that $a$ is any real number?",
    correctAnswer: "Yes, it does evaluate, treated as false.",
  },
];
