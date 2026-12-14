import { Question } from '@/types/quiz';

// Topic: energy
// Math Enabled: false
// Questions: 14

export const energyQuestions: Question[] = [
  {
    id: "energy-1",
    type: "free-response",
    question: "When does work happen?",
    correctAnswer: "Work only happens when the net force isn’t 0",
    explanation: "",
  },
  {
    id: "energy-2",
    type: "free-response",
    question: "Work in the application of a force F to move an object some distance $r$ in the direction the force is applied. Work, $W$, is described by what equation?",
    correctAnswer: "$W = F_{\\text{object}}r\\cos \\theta$",
  },
  {
    id: "energy-3",
    type: "free-response",
    question: "What are the units for work?",
    correctAnswer: "$J$ for joules",
    explanation: "",
  },
  {
    id: "energy-4",
    type: "free-response",
    question: "How much work does a supermarket checkout attendant do on a can of soup they push 0.600 m horizontally with a force of 5.00 N?",
    correctAnswer: "$3.00 J$",
    explanation: "0.6*5",
  },
  {
    id: "energy-5",
    type: "free-response",
    question: "A 75-kilogram person climbs stairs, gaining 2.50 meters, in height. Find the work done by the person to accomplish this task.",
    correctAnswer: "$1.84 \\times 10^{3} J$",
    explanation: "$W = Fr = mgr = (75 kg)(9.81 m/s^2)(2.5)$",
  },
  {
    id: "energy-6",
    type: "free-response",
    question: "A boy is pulling a wagon with his sister on it. How much work is done by the boy pulling his sister 30 m in a wagon at 30$^{\\circ}$ from the ground with a force of 50 N?",
    correctAnswer: "1300 J",
    explanation: "",
  },
  {
    id: "energy-7",
    type: "parts",
    question: "Answer the following questions",
    parts: [{"label":"a","type":"free-response","question":"Calculate the work done on a 1500-kg elevator car by its cable to lift it 40.0 m at constant speed, assuming friction averages 100 N?","correctAnswer":"$6.00 \\times 10^{5}$ J","explanation":""},{"label":"b","type":"free-response","question":"What is the work done on the lift against the gravitational force in this process?","correctAnswer":"$-5.89 \\times 10^{5}$ J","explanation":""},{"label":"c","type":"free-response","question":"What is the work done on the lift by friction?","correctAnswer":"$-4.00 \\times 10^{3}$ J","explanation":""},{"label":"d","type":"free-response","question":"What is the total work done on the lift?","correctAnswer":"$0$","explanation":""}],
  },
  {
    id: "energy-8",
    type: "free-response",
    question: "What does $m \\times a \\times d$ mean?",
    correctAnswer: "Mass times acceleration times distance equals $W_{net} =$ net Work",
  },
  {
    id: "energy-9",
    type: "free-response",
    question: "What happens when work is positive?",
    correctAnswer: "You gain kinetic energy",
    explanation: "",
  },
  {
    id: "energy-10",
    type: "free-response",
    question: "What happens when work is negative?",
    correctAnswer: "You lose kinetic energy",
    explanation: "",
  },
  {
    id: "energy-11",
    type: "free-response",
    question: "Compare the kinetic energy of a 20,000-kilogram truck moving at 30.6 m/s with that of an 80.0-kilogram astronaut in orbit moving at 7640 m/s.",
    correctAnswer: "Astronaut has a higher kinetic energy",
    explanation: "$\\frac{1}{2}\\left(20000\\right)\\left(30.6\\right)^{2}-\\frac{1}{2}\\left(80\\right)\\left(7640\\right)^{2}$\nSince it is negative, that means the astronaut has a higher kinetic energy",
  },
  {
    id: "energy-12",
    type: "free-response",
    question: "How fast must a 3000 kg elephant move to have the same kinetic energy as a 65.0 kg sprinter running at 10 m/s?",
    correctAnswer: "$1.47$ m/s",
    explanation: "",
  },
  {
    id: "energy-13",
    type: "parts",
    question: "A crate with a mass of m is on a ramp that is inclined at an angle of 30° to the horizontal. A force with a magnitude of F directed parallel to the ramp is used to pull the crate with a constant speed up the ramp a distance of r. Express all answers algebraically (in terms of variables).",
    parts: [{"label":"a","type":"free-response","question":"What is the work done on the crate by the applied force F?","correctAnswer":"W = F * distance * cos(theta) = F * r * 1"},{"label":"b","type":"free-response","question":"What is the work done on the crate by the gravitational force exerted on the crate by Earth?","correctAnswer":"W = F_g * distance * cos(theta) = mg * r * cos(30+90)"},{"label":"c","type":"free-response","question":"What is the work done by the normal force, with a magnitude of Fn, exerted on the crate by the ramp?","correctAnswer":"W = F * distance * cos(theta) = mgcos(30) * r * cos(90)"},{"label":"d","type":"free-response","question":"What is the work done on the crate by the frictional force Fk?","correctAnswer":"W = F * distance * cos(theta) = F_(k) * distance * cos(180)"},{"label":"e","type":"free-response","question":"What is the total force acting on the crate?","correctAnswer":"F_net = F - (mgsin(30) + F_k) = 0"},{"label":"f","type":"free-response","question":"What is the work done on the crate by the total force?","correctAnswer":"W = F * distance * cos(theta) = F_net * r * 1 = 0"}],
    image: "/images/physics/energy1.png",
  },
  {
    id: "energy-14",
    type: "free-response",
    question: "What does this equation mean: $W_{net} = \\frac{1}{2}mv_{f}^{2} - \\frac{1}{2}mv_{i}^{2}$",
    correctAnswer: "This is the change in the kinetic energy of the object, also known as $W_{net} = \\Delta KE$, this is the work-energy theorem.",
  },
];
