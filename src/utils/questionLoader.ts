/**
 * CENTRALIZED QUESTION LOADER
 * 
 * This utility provides all questions for the main site.
 * ALL places that load questions should use this instead of importing directly.
 * 
 * This ensures consistent behavior across:
 * - Quiz.tsx (taking quizzes)
 * - ViewAllQuestions.tsx (viewing all questions)
 * - CourseChallengePresetBuilder.tsx (building custom practice)
 * - CourseChallenge.tsx (cram mode)
 */

import { Question } from '@/types/quiz';

// ============================================
// REAL DATA IMPORTS
// ============================================
// AP Precalc
import { polynomialQuestions } from '@/data/apprecalc/polynomial-questions';
import { rationalQuestions } from '@/data/apprecalc/rational-questions';
import { exponentialQuestions } from '@/data/apprecalc/exponential-questions';
import { logarithmicQuestions } from '@/data/apprecalc/logarithmic-questions';
import { trigonometricQuestions } from '@/data/apprecalc/trigonometric-questions';
import { polarQuestions } from '@/data/apprecalc/polar-questions';
import { parametricQuestions } from '@/data/apprecalc/parametric-questions';
import { vectorsMatricesQuestions } from '@/data/apprecalc/vectorsMatrices-questions';
import { rulesQuestions } from '@/data/apprecalc/rules-questions';

// AP Calc AB
import { limitsQuestions } from '@/data/apcalcab/limits-questions';
import { derivativeQuestions } from '@/data/apcalcab/derivative-questions';
import { differentiationQuestions } from '@/data/apcalcab/differentiation-questions';
import { contextualdifferentiationQuestions } from '@/data/apcalcab/contextualdifferentiation-questions';
import { analyticaldifferentiationQuestions } from '@/data/apcalcab/analyticaldifferentiation-questions';
import { integralsABQuestions } from '@/data/apcalcab/integrals-questions';
import { differentialABQuestions } from '@/data/apcalcab/differential-questions';
import { integrationABQuestions } from '@/data/apcalcab/integration-questions';

// AP Calc BC
import { integralsQuestions } from '@/data/apcalcbc/integrals-questions';
import { differentialQuestions } from '@/data/apcalcbc/differential-questions';
import { integrationQuestions } from '@/data/apcalcbc/integration-questions';
import { parametricpolarQuestions } from '@/data/apcalcbc/parametricpolar-questions';
import { sequencesseriesQuestions } from '@/data/apcalcbc/sequencesseries-questions';

//AP Chem
import { basicsQuestions } from '@/data/apchem/basics-questions';
import { atomic1Questions } from '@/data/apchem/atomic-questions';
import { thermochemQuestions } from '@/data/apchem/thermochem-questions';
import { compounds1Questions } from '@/data/apchem/compounds-questions';
import { kineticsQuestions } from '@/data/apchem/kinetics-questions';
//import { equilibriumQuestions } from '@/data/apchem/equilibrium-questions';
//import { acidsbasesQuestions } from '@/data/apchem/acidsbases-questions';
//import { thermodynamicsQuestions } from '@/data/apchem/thermodynamics-questions';

// Physics
import { kinematicsQuestions } from '@/data/physics/kinematics-questions';
import { dynamicsQuestions } from '@/data/physics/dynamics-questions';
import { energyQuestions } from '@/data/physics/energy-questions';
//import { momentumQuestions } from '@/data/physics/momentum-questions';
//import { electrostaticsQuestions } from '@/data/physics/electrostatics-questions';
//import { circuitsQuestions } from '@/data/physics/circuits-questions';
//import { wavesQuestions } from '@/data/physics/waves-questions';

// Biology
import { biochemistryQuestions } from '@/data/biology/biochemistry-questions';
import { cellstructureQuestions } from '@/data/biology/cellstructure-questions';
import { cellenergeticsQuestions } from '@/data/biology/cellenergetics-questions';
import { cellgrowthQuestions } from '@/data/biology/cellgrowth-questions';
import { geneticsQuestions } from '@/data/biology/genetics-questions';
import { molecularQuestions } from '@/data/biology/molecular-questions';
import { evolutionQuestions } from '@/data/biology/evolution-questions';
import { ecologyQuestions } from '@/data/biology/ecology-questions';

// Chemistry
import { metricQuestions } from '@/data/chemistry/metric-questions';
import { atomicQuestions } from '@/data/chemistry/atomic-questions';
import { compoundsQuestions } from '@/data/chemistry/compounds-questions';
import { gasesQuestions } from '@/data/chemistry/gases-questions';
import { solutionsQuestions } from '@/data/chemistry/solutions-questions';
import { reactionsQuestions } from '@/data/chemistry/reactions-questions';
import { stoichiometryQuestions } from '@/data/chemistry/stoichiometry-questions';
import { acidbasesQuestions } from '@/data/chemistry/acidbases-questions';

// US History
import { antebellumQuestions } from '@/data/ushistory/antebellum-questions';
import { civilwarQuestions } from '@/data/ushistory/civilwar-questions';
import { reconstructionQuestions } from '@/data/ushistory/reconstruction-questions';


// World History
import { religionsQuestions } from '@/data/worldhistory/religions-questions';
import { islamQuestions } from '@/data/worldhistory/islam-questions';
import { renaissanceQuestions } from '@/data/worldhistory/renaissance-questions';
import { protestantQuestions } from '@/data/worldhistory/protestant-questions';
import { eastasiaQuestions } from '@/data/worldhistory/eastasia-questions';
import { japanQuestions } from '@/data/worldhistory/japan-questions';
import { indiaQuestions } from '@/data/worldhistory/india-questions';
import { africaQuestions } from '@/data/worldhistory/africa-questions';

// Practice
import { unit1Questions } from '@/data/practice/unit1-questions';

//AP CSP
import { creativeQuestions } from '@/data/apcsp/creative-questions';
import { dataQuestions } from '@/data/apcsp/data-questions';
import { algorithmsQuestions } from '@/data/apcsp/algorithms-questions';
import { systemsQuestions } from '@/data/apcsp/systems-questions';
import { computingQuestions } from '@/data/apcsp/computing-questions';

// AP CSA
import { objectsQuestions } from '@/data/apcsa/objects-questions';
import { selectionQuestions } from '@/data/apcsa/selection-questions';
//import { classQuestions } from '@/data/apcsa/class-questions';
//import { dataQuestions } from '@/data/apcsa/data-questions';

//Machine Learning
import { machinelearningQuestions } from '@/data/machinelearning/machinelearning-questions';

//World History Kohl
import { chineseQuestions } from '@/data/worldhistorykohl/chinese-history-shang-song-questions';
import { chinese2Questions } from '@/data/worldhistorykohl/chinese-history-yuan-modern-china-questions';

// Temporary

//Drivers Ed
import { drivers1Questions } from '@/data/drivers/unit1-questions';
import { drivers2Questions } from '@/data/drivers/unit2-questions';
import { drivers3Questions } from '@/data/drivers/unit3-questions';
import { drivers4Questions } from '@/data/drivers/unit4-questions';
import { drivers5Questions } from '@/data/drivers/unit5-questions';
import { drivers6Questions } from '@/data/drivers/unit6-questions';


/**
 * Map of question keys to question arrays
 */
const questionMap: Record<string, Question[]> = {
  //precalc
  'precalc-polynomial': polynomialQuestions,
  'precalc-rational': rationalQuestions,
  'precalc-exponential': exponentialQuestions,
  'precalc-logarithmic': logarithmicQuestions,
  'precalc-trigonometric': trigonometricQuestions,
  'precalc-polar': polarQuestions,
  'precalc-parametric': parametricQuestions,
  'precalc-vectorsMatrices': vectorsMatricesQuestions,
  'precalc-rules': rulesQuestions,

  //calcab
  'calcab-limits': limitsQuestions, 
  'calcab-derivative': derivativeQuestions,
  'calcab-differentiation': differentiationQuestions,
  'calcab-contextualdifferentiation': contextualdifferentiationQuestions,
  'calcab-analyticaldifferentiation': analyticaldifferentiationQuestions,
  'calcab-integrals': integralsABQuestions,
  'calcab-differential': differentialABQuestions,
  'calcab-integration': integrationABQuestions,

  //calcbc
  'calcbc-limits': limitsQuestions, 
  'calcbc-derivative': derivativeQuestions,
  'calcbc-differentiation': differentiationQuestions,
  'calcbc-contextualdifferentiation': contextualdifferentiationQuestions,
  'calcbc-analyticaldifferentiation': analyticaldifferentiationQuestions,
  'calcbc-integrals': integralsQuestions,
  'calcbc-differential': differentialQuestions,
  'calcbc-integration': integrationQuestions,
  'calcbc-parametricpolar': parametricpolarQuestions,
  'calcbc-sequencesseries': sequencesseriesQuestions,

  //apchem
  'apchem-basics': basicsQuestions,
  'apchem-atomic': atomic1Questions,
  'apchem-thermochem': thermochemQuestions,
  'apchem-compounds': compounds1Questions,
  'apchem-kinetics': kineticsQuestions,
  //'apchem-equilibrium': equilibriumQuestions,
  //'apchem-acidsbases': acidsbasesQuestions,
  //'apchem-thermodynamics': thermodynamicsQuestions,

  //physics
  'physics-kinematics': kinematicsQuestions,
  'physics-dynamics': dynamicsQuestions,
  'physics-energy': energyQuestions,
  //'physics-momentum': momentumQuestions,
  //'physics-electrostatics': electrostaticsQuestions,
  //'physics-circuits': circuitsQuestions,
  //'physics-waves': wavesQuestions,

  //bio
  'biology-biochemistry': biochemistryQuestions,
  'biology-cellstructure': cellstructureQuestions,
  'biology-cellenergetics': cellenergeticsQuestions,
  'biology-cellgrowth': cellgrowthQuestions,
  'biology-genetics': geneticsQuestions,
  'biology-molecular': molecularQuestions,
  'biology-evolution': evolutionQuestions,
  'biology-ecology': ecologyQuestions,

  //chem
  'chemistry-metric': metricQuestions,
  'chemistry-atomic': atomicQuestions,
  'chemistry-compounds': compoundsQuestions,
  'chemistry-gases': gasesQuestions,
  'chemistry-solutions': solutionsQuestions,
  'chemistry-reactions': reactionsQuestions,
  'chemistry-stoichiometry': stoichiometryQuestions,
  'chemistry-acidbases': acidbasesQuestions,

  //ushistory
  'ushistory-antebellum': antebellumQuestions,
  'ushistory-civilwar': civilwarQuestions,
  'ushistory-reconstruction': reconstructionQuestions,
  
  //worldhistory
  'world-history-religions': religionsQuestions,
  'world-history-islam': islamQuestions,
  'world-history-renaissance': renaissanceQuestions,
  'world-history-protestant': protestantQuestions,
  'world-history-eastasia': eastasiaQuestions,
  'world-history-japan': japanQuestions,
  'world-history-india': indiaQuestions,
  'world-history-africa': africaQuestions,

  //practice
  'practice-unit1': unit1Questions,

  //apcsp
  'apcsp-creative': creativeQuestions,
  'apcsp-data': dataQuestions,
  'apcsp-algorithms': algorithmsQuestions,
  'apcsp-systems': systemsQuestions,
  'apcsp-computing': computingQuestions,

  //apcsa
  'apcsa-objects': objectsQuestions,
  'apcsa-selection': selectionQuestions,
  //'apcsa-class': classQuestions,
  //'apcsa-data': dataQuestions,

  //machinelearning
  'machinelearning-machinelearning': machinelearningQuestions,

  //whkohl
  'worldhistorykohl-chinese': chineseQuestions,
  'worldhistorykohl-chinese2': chinese2Questions,

  //driversed - useless
  'drivers-drivers1': drivers1Questions,
  'drivers-drivers2': drivers2Questions,
  'drivers-drivers3': drivers3Questions,
  'drivers-drivers4': drivers4Questions,
  'drivers-drivers5': drivers5Questions,
  'drivers-drivers6': drivers6Questions,
};

/**
 * Centralized unit lists for each subject.
 * Used by CourseChallenge.tsx, CourseChallengePresetBuilder.tsx, and anywhere else that needs unit lists.
 * 
 * HOW TO ADD A NEW UNIT/TOPIC:
 * 1. Add the import and questionMap entry above
 * 2. Add the unit to the appropriate subject array below
 * 3. That's it — CourseChallenge pages will automatically pick it up
 */
const subjectUnits: Record<string, { id: string; name: string }[]> = {
  precalc: [
    { id: 'polynomial', name: 'Unit 1A - Polynomial Functions' },
    { id: 'rational', name: 'Unit 1B - Rational Functions' },
    { id: 'exponential', name: 'Unit 2A - Exponential Functions' },
    { id: 'logarithmic', name: 'Unit 2B - Logarithmic Functions' },
    { id: 'trigonometric', name: 'Unit 3A - Trigonometric Functions' },
    { id: 'polar', name: 'Unit 3B - Polar Functions' },
    { id: 'parametric', name: 'Unit 4A - Parametric Functions' },
    { id: 'vectorsMatrices', name: 'Unit 4B - Vectors and Matrices' },
    { id: 'rules', name: 'All the rules in Precalc' },
  ],
  calcab: [
      { id: 'limits', name: 'Unit 1 - Limits' },
      { id: 'derivative', name: 'Unit 2 - Derivatives' },
      { id: 'differentiation', name: 'Unit 3 - Differentiation' },
      { id: 'contextualdifferentiation', name: 'Unit 4 - Contextual Differentiation' },
      { id: 'analyticaldifferentiation', name: 'Unit 5 - Analytical Differentiation' },
      { id: 'integrals', name: 'Unit 6 - Integrals' },
      { id: 'differential', name: 'Unit 7 - Differential' },
      { id: 'integration', name: 'Unit 8 - Integration' },
    ],
  calcbc: [
      { id: 'limits', name: 'Unit 1 - Limits' },
      { id: 'derivative', name: 'Unit 2 - Derivatives' },
      { id: 'differentiation', name: 'Unit 3 - Differentiation' },
      { id: 'contextualdifferentiation', name: 'Unit 4 - Contextual Differentiation' },
      { id: 'analyticaldifferentiation', name: 'Unit 5 - Analytical Differentiation' },
      { id: 'integrals', name: 'Unit 6 - Integrals' },
      { id: 'differential', name: 'Unit 7 - Differential' },
      { id: 'integration', name: 'Unit 8 - Integration' },
      { id: 'parametricpolar', name: 'Unit 9 - Parametric and Polar' },
      { id: 'sequencesseries', name: 'Unit 10 - Sequences and Series' },
    ],
  apchem: [
      { id: 'basics', name: 'Intro to AP Chem' },
      { id: 'atomic', name: 'Atomic Structure and Properties' },
      { id: 'thermochem', name: 'Thermochemistry' },
      { id: 'compounds', name: 'Compounds, Bonding, and Mixtures' },
      { id: 'kinetics', name: 'Kinetics' },
      //{ id: 'equilibrium', name: 'Equilibrium' },
      //{ id: 'acidsbases', name: 'Acids and Bases' },
      //{ id: 'thermodynamics', name: 'Thermodynamics and Electrochemistry' },
  ],
  physics: [
      { id: 'kinematics', name: 'Kinematics' },
      { id: 'dynamics', name: 'Dynamics' },
      { id: 'energy', name: 'Energy' },
  //    { id: 'momentum', name: 'Momentum' },
  //    { id: 'electrostatics', name: 'Electrostatics' },
  //    { id: 'circuits', name: 'Electric Circuits' },
  //    { id: 'waves', name: 'Waves' },
  ],
  biology: [
    { id: 'biochemistry', name: 'Unit 1 - Biochemistry' },
    { id: 'cellstructure', name: 'Unit 2 - Cell Structure & Function' },
    { id: 'cellenergetics', name: 'Unit 3 - Cell Energetics' },
    { id: 'cellgrowth', name: 'Unit 4 - Cell Growth & Division' },
    { id: 'genetics', name: 'Unit 5 - Genetics' },
    { id: 'molecular', name: 'Unit 6 - Molecular Biology' },
    { id: 'evolution', name: 'Unit 7 - Evolution' },
    { id: 'ecology', name: 'Unit 8 - Ecology' },
  ],
  chemistry: [
    { id: 'metric', name: 'Unit 1 - Metric Conversions' },
    { id: 'atomic', name: 'Unit 2 - Atomic Structure' },
    { id: 'compounds', name: 'Unit 3 - Compounds' },
    { id: 'gases', name: 'Unit 4 - Gases' },
    { id: 'solutions', name: 'Unit 5 - Solutions' },
    { id: 'reactions', name: 'Unit 6 - Reactions' },
    { id: 'stoichiometry', name: 'Unit 7 - Stoichiometry' },
    { id: 'acidbases', name: 'Unit 8 - Acids & Bases' },
  ],
  'world-history': [
    { id: 'religions', name: 'Unit 1 - Religions' },
    { id: 'islam', name: 'Unit 2 - Islam' },
    { id: 'renaissance', name: 'Unit 3 - Renaissance' },
    { id: 'protestant', name: 'Unit 4 - Protestant' },
    { id: 'eastasia', name: 'Unit 5 - East Asia' },
    { id: 'japan', name: 'Unit 6 - Japan' },
    { id: 'india', name: 'Unit 7 - India' },
    { id: 'africa', name: 'Unit 8 - Africa' },
  ],
  apcsp: [
    { id: 'creative', name: 'Creative Development' },
    { id: 'data', name: 'Data' },
    { id: 'algorithms', name: 'Algorithms and Programming' },
    { id: 'systems', name: 'Computer Systems and Networks' },
    { id: 'computing', name: 'Impact of Computing' },
  ],
  apcsa: [
    { id: 'objects', name: 'Using Objects and Methods' },
    { id: 'selection', name: 'Selection and Iteration' },
    //{ id: 'class', name: 'Class Creation' },
    //{ id: 'data', name: 'Data Collection' },
  ],
  machinelearning: [
    { id: 'machinelearning', name: 'Machine Learning' },
  ],
  temporary: [
    //{ id: 'precalc3b', name: 'AP Precalc 3B' },
  ],
  worldhistorykohl: [
    { id: 'chinese', name: 'Chinese Shang - Song' },
    { id: 'chinese2', name: 'Chinese Yuan - Modern' },
  ],
  ushistory: [
    {id: 'antebellum', name: 'Antebellum'},
    {id: 'civilwar', name: 'Civil War'},
    {id: 'reconstruction', name: 'Reconstruction'},
  ],
  drivers: [
    { id: 'drivers1', name: 'Unit 1' }, 
    { id: 'drivers2', name: 'Unit 2' },
    { id: 'drivers3', name: 'Unit 3' },
    { id: 'drivers4', name: 'Unit 4' },
    { id: 'drivers5', name: 'Unit 5' },
    { id: 'drivers6', name: 'Unit 6' },
  ],
};

/**
 * Subject display names for titles
 */
const subjectTitles: Record<string, string> = {
  precalc: 'AP Precalculus',
  calcab: 'AP Calc AB',
  calcbc: 'AP Calc BC',
  apchem: 'AP Chem',
  physics: 'Physics',
  biology: 'Biology',
  chemistry: 'Chemistry',
  ushistory: 'US History',
  'world-history': 'World History',
  apcsp: 'AP CSP',
  apcsa: 'AP CSA',
  temporary: 'Temporary Practice',
  worldhistorykohl: 'World History (Kohl)',
  drivers: 'Drivers Ed',
  machinelearning: 'Intro to Machine Learning'
};

/**
 * Get units for a subject (used by CourseChallenge pages)
 */
export const getSubjectUnits = (subject: string): { id: string; name: string }[] => {
  return subjectUnits[subject] || [];
};

/**
 * Get display title for a subject
 */
export const getSubjectTitle = (subject: string): string => {
  return subjectTitles[subject] || 'Course';
};

/**
 * Get questions for a specific topic
 */
export const getQuestions = (questionKey: string): Question[] => {
  return questionMap[questionKey] || [];
};

/**
 * Get a complete question map with all topics
 */
export const getQuestionMap = (): Record<string, Question[]> => {
  return { ...questionMap };
};

// Export the map for direct access if needed
export { questionMap };
