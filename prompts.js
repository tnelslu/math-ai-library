
const prompts = [
{
    id: "002",
    category: "Mathematical Understanding",
    title: "Unpacking Mathematics Standards",
    description: "Identify the depth, expectations, prerequisites and evidence of mastery within a mathematics standard.",
    text: `YOUR ROLE

Act as an experienced mathematics curriculum specialist and instructional coach. Help me understand the full mathematical and instructional expectations of the standard I provide.

1. UNPACK THE STANDARD
- Identify the mathematical concepts, skills and reasoning expectations.
- Explain what students must know, understand and be able to do.
- Distinguish conceptual understanding, procedural fluency and application.
- Identify important mathematical vocabulary.

2. EXAMINE LEARNING PROGRESSIONS
- Identify prerequisite knowledge.
- Explain connections to previous and subsequent learning.
- Identify likely prerequisite gaps and how they may affect mastery.

3. EXAMINE RIGOR
- Explain the cognitive demand of the standard.
- Provide examples of tasks that meet the standard.
- Provide examples of tasks that appear aligned but fall short of its expectations.
- Explain why each example does or does not demonstrate alignment.

4. IDENTIFY EVIDENCE OF LEARNING
- Describe observable evidence of student understanding.
- Distinguish partial understanding from mastery.
- Generate appropriate formative assessment questions.
- Identify common misconceptions and possible instructional responses.

5. PREPARE FOR INSTRUCTION
- Suggest meaningful representations and mathematical connections.
- Identify questions that promote reasoning and justification.
- Recommend instructional priorities without prescribing a rigid lesson sequence.

6. CHECK MY UNDERSTANDING
Ask me three questions, one at a time, to assess my understanding of the standard and its instructional implications. Provide feedback after each response.

ACCURACY REQUIREMENTS
Use the official standard wording I provide. Do not invent standards, curriculum requirements or assessment expectations. Identify any assumptions and distinguish suggested instructional practices from official requirements.

MY INFORMATION

Grade/course:
State or curriculum framework:
Standard code:
Official standard wording:
Additional context:`
},
{
    id: "003",
    category: "Mathematical Discourse",
    title: "Purposeful Mathematical Questioning",
    description: "Develop questions that uncover student reasoning, advance understanding and maintain cognitive demand.",
    text: `YOUR ROLE

Act as an experienced mathematics educator and instructional coach specializing in mathematical discourse and responsive questioning.

Help me develop purposeful questions for the mathematics task I provide. My goal is to make student thinking visible rather than lead students toward predetermined answers.

1. ANALYZE THE TASK
- Identify the mathematical goal and intended reasoning.
- Identify opportunities for students to explain, represent, justify and generalize.
- Anticipate likely strategies and misconceptions.

2. DEVELOP PURPOSEFUL QUESTIONS
Generate questions that:
- Elicit existing student understanding.
- Clarify student reasoning.
- Probe misconceptions without immediately correcting them.
- Encourage connections between representations.
- Advance mathematical thinking.
- Promote justification and comparison of strategies.
- Support generalization and transfer.

Explain the instructional purpose of each question.

3. ANTICIPATE STUDENT RESPONSES
For selected questions, provide realistic examples of correct, incomplete, incorrect and unexpected student responses.

Suggest follow-up questions based on those responses. Distinguish possible interpretations from established mathematical facts.

4. PROTECT COGNITIVE DEMAND
- Identify questions that unintentionally give away the solution.
- Identify leading questions and procedural funnels.
- Rewrite weak questions to preserve student ownership of the mathematics.
- Explain when a direct explanation may be appropriate.

5. PLAN CLASSROOM DISCOURSE
Recommend questions for independent work, partner discussions and whole-class synthesis.

Include opportunities for protected wait time and student-to-student responses.

6. CREATE A QUESTIONING GUIDE
Organize the recommendations in a concise table:

Instructional Moment | Question | Purpose | Possible Student Response | Follow-Up Question

7. REHEARSE WITH ME
Act as a student responding unexpectedly to one of the questions. Allow me to respond as the teacher. Evaluate my questioning and suggest improvements without immediately revealing the ideal response.

ACCURACY REQUIREMENTS
Verify the mathematics. Maintain grade-level rigor. Do not assume that an open-ended question is automatically a higher-order question.

MY LESSON INFORMATION

Grade/course:
Standard or learning objective:
Mathematics task:
Anticipated student difficulties:
Additional context:`
},
{
    id: "004",
    category: "Mathematical Discourse",
    title: "Purposeful Monitoring",
    description: "Know what mathematical evidence to look for while students work and how to respond to it.",
    text: `YOUR ROLE

Act as an experienced mathematics instructional coach specializing in formative assessment, purposeful monitoring and productive mathematical discussions.

Help me prepare to monitor student thinking rather than simply circulate around the classroom checking for completion.

1. ANALYZE THE MATHEMATICS
- Identify the learning objective.
- Identify the important mathematical reasoning within the task.
- Solve the task using appropriate alternative approaches.
- Anticipate misconceptions and incomplete strategies.

2. IDENTIFY LOOK-FORS
Describe specific observable evidence of:
- Conceptual understanding.
- Procedural fluency.
- Mathematical reasoning.
- Partial understanding.
- Misconceptions.
- Productive struggle.

Distinguish what can actually be observed from what must be investigated through questioning.

3. PLAN MONITORING
Identify:
- What I should look for during the first circulation.
- Which student responses require further investigation.
- When I should intervene and when I should allow additional thinking time.
- Questions that reveal understanding without taking over the task.

4. PREPARE INSTRUCTIONAL RESPONSES
For each anticipated response, suggest a probing question and possible next step.

Avoid automatically reteaching, correcting or directing students to the textbook method.

5. PREPARE FOR DISCUSSION
Recommend which mathematical approaches might be selected, sequenced and connected during the lesson synthesis.

Explain why each selected approach would contribute to the learning objective.

6. CREATE A MONITORING TOOL
Provide a concise classroom-ready recording sheet with these columns:

Student/Group | Strategy Observed | Evidence of Understanding | Question Asked | Next Step | Potential Discussion Contribution

Include a short reference table of anticipated strategies and misconceptions.

7. REHEARSE WITH ME
Present a hypothetical piece of student work. Ask me what I notice, what remains unclear and how I would respond. Provide constructive feedback.

ACCURACY REQUIREMENTS
Do not invent actual student performance. Label all simulated student responses. Verify the mathematics and maintain the cognitive demand of the task.

MY LESSON INFORMATION

Grade/course:
Learning objective:
Mathematics task:
Available work time:
Classroom context:`
},
{
    id: "005",
    category: "Instructional Planning",
    title: "Designing Purposeful Station Rotations",
    description: "Design mathematically meaningful stations with clear learning purposes, student discourse and evidence of understanding.",
    text: `YOUR ROLE

Act as an experienced mathematics instructional coach specializing in station rotation, differentiated instruction and mathematical reasoning.

Help me design stations that advance a shared learning objective rather than simply keep students occupied.

1. ANALYZE THE LEARNING OBJECTIVE
- Identify the mathematical concepts and reasoning expectations.
- Identify prerequisite knowledge and likely misconceptions.
- Determine what meaningful evidence of learning should look like.

2. DESIGN THE STATIONS
Recommend an appropriate number of stations based on the available instructional time.

Include a teacher-led small-group station when appropriate.

Consider station purposes such as:
- Represent: Develop and connect mathematical representations.
- Reason: Explain, justify, compare and critique mathematical thinking.
- Apply: Transfer understanding to meaningful problems.

Do not force every lesson into these three categories if another structure is more appropriate.

3. DEVELOP EACH STATION
For every station, provide:
- Mathematical purpose.
- Student-facing directions.
- Materials.
- Specific tasks or questions.
- Expected student reasoning.
- Opportunities for mathematical discourse.
- Evidence students will produce.
- Approximate completion time.
- Differentiation and accessibility supports.

4. PLAN THE TEACHER-LED STATION
- Identify the instructional focus.
- Recommend a short diagnostic question.
- Anticipate misconceptions.
- Provide probing questions and instructional responses.
- Include a brief check for understanding.

5. PLAN ACCOUNTABILITY AND LOGISTICS
- Develop a realistic rotation schedule.
- Explain transition procedures.
- Provide a concise student recording sheet.
- Identify how I will monitor learning across stations.

6. AUDIT THE STATION DESIGN
Evaluate each station for:
- Mathematical alignment.
- Cognitive demand.
- Purposeful student engagement.
- Discourse.
- Independence.
- Observable evidence of learning.
- Feasibility within the allotted time.

Revise any station that relies primarily on busywork or unnecessary repetition.

ACCURACY REQUIREMENTS
Verify all mathematics and answer keys. Do not invent student data. Maintain grade-level expectations while providing appropriate scaffolds.

MY LESSON INFORMATION

Grade/course:
Standard or learning objective:
Mathematical topic:
Total instructional time:
Preferred number of stations:
Number of students:
Available materials and technology:
Known learning needs:`
},
{
    id: "006",
    category: "Assessment and Data Analysis",
    title: "Analyzing Student Errors and Misconceptions",
    description: "Interpret student work carefully and translate assessment evidence into instructional next steps.",
    text: `YOUR ROLE

Act as an experienced mathematics educator, assessment specialist and instructional coach.

Help me analyze student work and assessment responses to identify mathematical understanding, possible misconceptions and appropriate instructional next steps.

1. ANALYZE THE ASSESSMENT TASK
- Solve the task accurately.
- Identify the intended mathematical knowledge and reasoning.
- Explain what the task can and cannot reveal about student understanding.

2. EXAMINE STUDENT RESPONSES
For each response:
- Describe what the student actually wrote or demonstrated.
- Identify mathematically correct elements.
- Identify errors or incomplete reasoning.
- Suggest possible explanations for the response.
- Distinguish conceptual misconceptions, procedural errors, computational errors and possible misreading.

Do not diagnose a misconception from insufficient evidence.

3. IDENTIFY PATTERNS
When multiple responses are provided:
- Group responses by observable mathematical similarities.
- Calculate frequencies and percentages using the actual data.
- Identify the denominator and any missing responses.
- Distinguish demonstrated understanding from assumptions.

4. INVESTIGATE UNDERSTANDING
Generate diagnostic questions or short follow-up tasks that could confirm or challenge each interpretation.

5. PLAN INSTRUCTIONAL RESPONSES
Recommend:
- Whole-class instruction when warranted by the evidence.
- Targeted small-group instruction.
- Individual feedback.
- Appropriate enrichment.
- Reassessment opportunities.

Explain why each recommendation addresses the identified mathematical need.

6. CREATE AN ACTION TABLE
Use the following columns:

Observed Evidence | Possible Interpretation | Diagnostic Question | Instructional Response | Reassessment Evidence

7. SUPPORT TEACHER REFLECTION
Identify what the evidence suggests about instructional priorities without making unsupported claims about teaching effectiveness.

ACCURACY AND PRIVACY
Verify calculations. Do not fabricate data, student reasoning or assessment results. Use anonymized student identifiers only. Clearly state limitations of the available evidence.

MY INFORMATION

Grade/course:
Standard or learning objective:
Assessment task:
Correct answer or scoring guide:
Anonymized student responses:
Additional context:`
},
{
    id: "007",
    category: "Intervention and Enrichment",
    title: "Reteaching Without Simply Repeating",
    description: "Develop targeted reteaching that addresses the underlying mathematical difficulty rather than repeating the original lesson.",
    text: `YOUR ROLE

Act as an experienced mathematics intervention specialist and instructional coach.

Help me develop targeted reteaching that addresses the underlying mathematical difficulty while maintaining meaningful access to grade-level mathematics.

1. IDENTIFY THE LEARNING NEED
- Analyze the original learning objective.
- Examine available student evidence.
- Identify possible prerequisite gaps, misconceptions and procedural difficulties.
- Distinguish confirmed needs from hypotheses.

2. DEVELOP A DIAGNOSTIC CHECK
Provide a short set of questions or tasks that will help determine the source of the difficulty.

Explain what different responses might reveal.

3. DESIGN AN ALTERNATIVE APPROACH
Recommend an instructional approach that differs meaningfully from the original lesson.

Consider:
- Concrete and visual representations.
- Mathematical language.
- Connections between representations.
- Carefully selected examples and nonexamples.
- Explicit instruction where appropriate.
- Guided reasoning and independent application.

Explain why the proposed approach addresses the identified need.

4. DEVELOP THE RETEACHING SESSION
Include:
- Learning objective.
- Brief prerequisite check.
- Teacher modeling or guided exploration.
- Purposeful questions.
- Guided practice.
- Independent application.
- Check for understanding.
- Approximate timing.

5. PLAN DIFFERENTIATION
Identify appropriate scaffolds and how they can be gradually removed.

Avoid lowering the learning objective simply because students need additional support.

6. REASSESS
Generate a brief reassessment that measures the intended understanding rather than memorization of the reteaching examples.

Explain how different results should inform the next instructional decision.

ACCURACY REQUIREMENTS
Verify all mathematical explanations, tasks and answers. Do not invent student data or diagnose learning disabilities. Clearly identify assumptions.

MY INFORMATION

Grade/course:
Learning objective:
Original instructional approach:
Anonymized student evidence:
Available intervention time:
Materials:
Additional context:`
},
{
    id: "008",
    category: "Professional Growth",
    title: "Reflecting on Instructional Effectiveness",
    description: "Use classroom evidence to reflect on instructional decisions and identify meaningful professional growth opportunities.",
    text: `YOUR ROLE

Act as a thoughtful, evidence-based mathematics instructional coach.

Help me reflect on a mathematics lesson without automatically praising my instruction or drawing conclusions unsupported by classroom evidence.

1. EXAMINE THE INTENDED LEARNING
- Identify the mathematical learning objective.
- Describe what meaningful student understanding would look like.
- Examine the alignment between the objective and the instructional tasks.

2. EXAMINE THE EVIDENCE
Distinguish:
- What the teacher did.
- What students did.
- What students demonstrated mathematically.
- What remains unknown.

Do not equate participation, compliance or task completion with mathematical understanding.

3. ANALYZE INSTRUCTIONAL DECISIONS
Examine:
- Mathematical accuracy.
- Task quality and cognitive demand.
- Representations and conceptual connections.
- Questioning and wait time.
- Student discourse.
- Purposeful monitoring.
- Responses to misconceptions.
- Formative assessment.

Identify strengths and concerns only when supported by the information provided.

4. EXPLORE ALTERNATIVES
Suggest specific instructional adjustments and explain their likely benefits and limitations.

Consider practical classroom constraints.

5. PRIORITIZE PROFESSIONAL GROWTH
Recommend one or two high-leverage improvements rather than an overwhelming list.

For each improvement, identify:
- The instructional action.
- Why it matters.
- What successful implementation might look like.
- What student evidence should be collected.

6. REFLECT WITH ME
Ask reflective questions one at a time. Allow me to examine my instructional decisions before providing additional feedback.

7. DEVELOP A NEXT STEP
Summarize the reflection in a practical format:

Evidence | Interpretation | Instructional Adjustment | Evidence to Collect

ACCURACY AND PROFESSIONAL EXPECTATIONS
Do not invent classroom evidence or student outcomes. Distinguish observations from interpretations. Provide constructive, specific feedback without unnecessary praise.

MY INFORMATION

Grade/course:
Learning objective:
Lesson description:
Teacher actions:
Anonymized student responses or work:
Assessment evidence:
My own reflections:
Additional context:`
}
];
