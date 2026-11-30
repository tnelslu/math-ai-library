
const quickPrompts = [
{
    id: "Q01",
    category: "Mathematical Understanding",
    title: "Show Me Another Way",
    description: "Explore alternative mathematical solution strategies.",
    text: `Solve the mathematics problem below using different mathematically valid strategies where appropriate. Explain why each strategy works, identify connections between the approaches, and explain which strategies are appropriate for my grade level. Include unconventional but valid approaches students might use. Verify all calculations.

Grade/course:
Mathematics problem:`
},
{
    id: "Q02",
    category: "Mathematical Understanding",
    title: "Explain the Why",
    description: "Understand the mathematics behind a rule or procedure.",
    text: `Explain why the mathematical rule or procedure below works. Go beyond describing the steps. Use appropriate examples, visual representations and mathematical reasoning. Identify common explanations that may be misleading or incomplete. Help me explain the concept accurately at my students' grade level.

Grade/course:
Rule, procedure or concept:`
},
{
    id: "Q03",
    category: "Mathematical Understanding",
    title: "What Might My Students Do?",
    description: "Quickly anticipate student strategies and misconceptions.",
    text: `Analyze the mathematics task below. Anticipate correct, partially correct, incorrect and unexpected student approaches. Show examples of what students might write or say. Explain possible reasoning behind each response and provide a probing question to investigate their understanding. Do not treat hypothetical student reasoning as established fact.

Grade/course:
Mathematics task:`
},
{
    id: "Q04",
    category: "Instructional Planning",
    title: "Create a Purposeful Do Now",
    description: "Activate relevant prerequisite knowledge before a lesson.",
    text: `Create a 5-7 minute mathematics Do Now that activates prerequisite knowledge for the upcoming lesson. Include three purposeful questions, accurate answers, anticipated difficulties and a brief explanation of how each question connects to the lesson objective. Avoid unrelated review or unnecessary repetition.

Grade/course:
Upcoming lesson objective:`
},
{
    id: "Q05",
    category: "Instructional Planning",
    title: "Improve This Mathematics Task",
    description: "Strengthen an existing task without losing its mathematical purpose.",
    text: `Analyze the mathematics task below for alignment, cognitive demand and opportunities for student reasoning. Suggest specific revisions that strengthen conceptual understanding, mathematical discourse and meaningful application. Preserve the intended learning objective. Provide the revised task and an accurate answer key.

Grade/course:
Learning objective:
Original task:`
},
{
    id: "Q06",
    category: "Instructional Planning",
    title: "Build a Meaningful Station",
    description: "Create one focused mathematics learning station.",
    text: `Design a mathematics station aligned with the learning objective below. Include a clear mathematical purpose, student-facing directions, appropriate tasks, opportunities for reasoning or discourse, materials, expected responses and evidence of learning. Make the station realistic for the available time. Avoid busywork.

Grade/course:
Learning objective:
Station duration:
Available materials:`
},
{
    id: "Q07",
    category: "Mathematical Discourse",
    title: "Ask Better Questions",
    description: "Generate questions that reveal and advance student thinking.",
    text: `Generate purposeful mathematical questions for the task below. Include questions that elicit reasoning, clarify understanding, probe misconceptions, connect representations and promote justification. Explain the purpose of each question. Avoid leading questions that reveal the solution or reduce cognitive demand.

Grade/course:
Mathematics task:`
},
{
    id: "Q08",
    category: "Mathematical Discourse",
    title: "What Should I Look For?",
    description: "Prepare for purposeful monitoring during student work.",
    text: `Identify what I should look for while monitoring students completing the mathematics task below. Include anticipated strategies, observable evidence of understanding, possible misconceptions and probing questions. Present the information in a concise table. Distinguish observable evidence from assumptions about student thinking.

Grade/course:
Learning objective:
Mathematics task:`
},
{
    id: "Q09",
    category: "Mathematical Discourse",
    title: "Get Students Talking",
    description: "Create meaningful opportunities for student-to-student discourse.",
    text: `Suggest three meaningful mathematical discourse opportunities for the lesson below. Include student-facing discussion prompts, appropriate sentence stems and a structure for student-to-student interaction. Explain how each opportunity advances the mathematics. Include protected thinking time and avoid discussion for its own sake.

Grade/course:
Lesson topic or task:`
},
{
    id: "Q10",
    category: "Assessment and Data Analysis",
    title: "Create an Exit Ticket",
    description: "Gather focused evidence of mathematical understanding.",
    text: `Create a 3-5 minute exit ticket aligned with the learning objective below. Include two or three purposeful questions that reveal mathematical understanding rather than task completion alone. Provide accurate answers, scoring guidance, anticipated errors and suggested instructional next steps based on student responses.

Grade/course:
Learning objective:`
},
{
    id: "Q11",
    category: "Assessment and Data Analysis",
    title: "Investigate This Student Error",
    description: "Examine possible reasoning behind an incorrect response.",
    text: `Analyze the anonymized student response below. Identify what is mathematically correct, what is incorrect and what remains unclear. Suggest possible explanations for the error without assuming the student's reasoning. Provide two diagnostic questions and an appropriate instructional next step. Verify the mathematics.

Grade/course:
Original problem:
Anonymized student response:`
},
{
    id: "Q12",
    category: "Assessment and Data Analysis",
    title: "What Does This Data Tell Me?",
    description: "Identify instructional priorities from assessment evidence.",
    text: `Analyze the anonymized mathematics assessment results below. Identify meaningful patterns, strengths and learning needs. Verify calculations and denominators. Distinguish what the data demonstrates from possible interpretations. Recommend specific instructional next steps and reassessment opportunities. Do not invent missing data.

Grade/course:
Assessment focus:
Anonymized results:`
},
{
    id: "Q13",
    category: "Intervention and Enrichment",
    title: "Teach It a Different Way",
    description: "Find an alternative approach for students who are struggling.",
    text: `Suggest an alternative way to teach the mathematics concept below to students who did not demonstrate understanding after the original lesson. Identify possible sources of difficulty, use appropriate representations, and provide a short instructional sequence with probing questions and a check for understanding. Maintain the intended mathematical expectations.

Grade/course:
Mathematical concept:
Original teaching approach:
Observed difficulties:`
},
{
    id: "Q14",
    category: "Intervention and Enrichment",
    title: "Plan a Teacher-Led Small Group",
    description: "Create a focused small-group instructional experience.",
    text: `Design a targeted teacher-led mathematics small-group session for the learning need below. Include a brief diagnostic question, a focused instructional task, purposeful questioning, guided practice and an independent check for understanding. Provide accurate solutions and explain how student responses should inform my next decision.

Grade/course:
Learning need:
Available time:
Anonymized student evidence:`
},
{
    id: "Q15",
    category: "Intervention and Enrichment",
    title: "Challenge My Proficient Students",
    description: "Extend mathematical reasoning rather than assigning more work.",
    text: `Create three meaningful enrichment tasks for students who have demonstrated proficiency with the learning objective below. Include opportunities for generalization, justification, unfamiliar applications or mathematical connections. Provide accurate solutions and evidence of deeper understanding. Avoid simply increasing the number or size of calculations.

Grade/course:
Learning objective:
Available time:`
},
{
    id: "Q16",
    category: "Professional Growth",
    title: "Reflect on Today's Lesson",
    description: "Identify an evidence-based instructional next step.",
    text: `Help me reflect on the mathematics lesson described below. Distinguish teacher actions, student actions, demonstrated mathematical understanding and what remains unknown. Identify evidence-supported strengths and concerns. Recommend one high-leverage instructional adjustment and explain what evidence I should collect next. Do not invent student outcomes.

Learning objective:
Lesson description:
Evidence of student learning:`
},
{
    id: "Q17",
    category: "Professional Growth",
    title: "Rehearse an Instructional Moment",
    description: "Practice responding to unexpected student thinking.",
    text: `Act as a mathematics student working on the task below. Present one realistic misconception, incomplete solution or unexpected strategy at a time. Allow me to respond as the teacher before providing feedback. Evaluate my mathematical accuracy, questioning, interpretation of student thinking and ability to maintain cognitive demand.

Grade/course:
Mathematics task:`
},
{
    id: "Q18",
    category: "Professional Growth",
    title: "Challenge My Instructional Decision",
    description: "Critically examine the reasoning behind a teaching decision.",
    text: `Act as a thoughtful mathematics instructional coach. Examine the instructional decision below. Identify its potential benefits, limitations, assumptions and unintended consequences. Consider alternative approaches and explain their trade-offs. Ask me reflective questions when necessary. Do not automatically agree with my decision or invent evidence of student learning.

Grade/course:
Instructional context:
My proposed decision:`
}
];
