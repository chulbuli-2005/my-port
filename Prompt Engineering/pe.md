What is prompt engineering:-
- prompt engineering is the practise of designing and refining the instrution(called prompts) given to an AI model to get better , more accurate and more useful output.

What is LLM:-
- LLM stands for large language model.
- it is an AI model trained on massive amount of next data to ->
1. understand language
2. predict the next word in a sentence
3. generate meaningful response
ex: google keyboard
Role of LLM in prompt engineering:-
- Prompt engineering -> how you talk
- LLM-> who you're talking to

- LLM's helps us to->
 
 1. read our prompt
 2. interpret our internet
 3. generate a good response based on our prompt.

 MODULE-01-> Introduction to LLM & prompting basics:-

 Dscriminative AI is a AI technique that helps us to clasify the data.
 - ex. 
 1. Email- spam or not spam
 2. face ID(face recognition)
 3. Netflix recomendatiion etc...

 Generative AI- >  

 - in generative AI , it not only classsify the data but it generate some new data through AI.
 - ex. 
 1. chatgpt(text generation/image)
 2. Midjourney(image generation) 
 3. Github copilot(code generation) etc...

 Evolution of-> RNN,LSTM & transformer

 1. RNN(Recurrent Neural Network)
  
  - An RNN is a type of neural network designed to process sequential data like....
    - text
    - speech
    - time series etc...
  - it process the data step by step.
  - it remember previous information using hidden state in RNN.

  prvious inf. -> RNN-> new inf.
  
  ex. sentence-> "I love AI"
  RNN reads it- "i" ->then"love" ->then"AI"
  (like keeping memory of previous word)

  The dis-advantages ae->
  1. it can't remember a long sentence bcz of short memory.
  2. struggle with reading long sentence.

2. LSTM:-
 - it stands for long-short term memory.
 - it is an improved version of RNN.
 How LSTM works->

- LSTM uses some gates to control info.
  - forget gate -> removes the useless data
  - input gate ->adds new data/info
  - output gate ->decides what the output

- basically it acts like a smart memory system.

Advantages->
- it solves RNN problems.
- works well for 
   - language translation.
   - speech recognition
   - time series prediction
3. Transformer->
- transformer is modern AI architecture that power LLM's(like chatgpt).

HOw it works->
- it uses self-attention for mechanism.
  (it allows to understand context,relation between words in a sequence)
- looks at all words at once, not step by step.
ex.. "The animal didn't  cross the road because it was tired"

- in this ex,the transformer understand "it" refers to animal using attention mechanism.

Advantages-
1. handle long context very well.
2. faster(processing is very fast)
3. give more accurate result than RNN/ LSTM.

feature           RNN          LSTM          Transformer
data processing   sequentiial  sequential    parallel
memory            short        long          very long
speed             slow         slow          fast
performance       basic        better        best

Prompt Engineering->
- by the help of transformer we can do the prompt engineering in a better way.
1. long context : transformer helps to memorize the long context given in the prompt.(it works on parallel data proessing)
2. contextual understanding : if we can put same word in different form then transformer also understand the word properly.
ex.. bank(river bank,financial bank)

- AI don't read our words,it read tokens
- we can't take one token as a  1 word,although "unvelievable" word can segrigate to different token.
ex. - words: "playing" -> play+ing
    - words: transformation -> trans+ form+ ation
- AI didn't understand words directly so we can segrigate different token to form prefix(re-,un-) and suffix(-ing,-ation,-ed) so that AI can recreate some words by recognize it properly.

TOken->
AI tools            approx token limit
chatgpt             ~128,000 to ~256,000 token(depending on version)
gemini              ~1,000,000 to ~2,000,000 tokens
claude              ~200,000 tokens(standard) upto ~1,000,000 token(enterprize)
perplexity          ~128,000 to ~200,000 tokens

context window of different LLMs:-
1. chatgpt-> excellent for long discussion,essays,emails,summarizaion within ~128k - ~256k tokens.
2. Gemini-> processing multiple books,large size docs at once,large codebase analysis in one snapshot,complex project tasks across long charts etc...
3. claude-> it ideal for large document reasoning/ scanning with more safely.
4. perplxity AI-> uses in various backend model.

Structure Prompting->
1. Role(person role)
2. context
3. Task(what action we perform)
4. Constraints(negative constraints)
5. output

we can take some scenario for prompting:-
use case -1: writing & content creation
simple prompt-> write a code email for google internship.
engineerring prompt-> "act as a carrier coach. write a personalized cold email to a recruiter at google for a data science internship.mention my proficiency in python & SQL.keep he tone professional but eager & limit it to 150 words."

use case 2:coding & technical task
simple prompt-> fix this code(some code)
E.prompt-> "act as a senior python developer.review the following code for a log-in logics,identify potential security vulnarabilities and logical erors.provide the corrected code with comments explaining each fix."
----------------------------------------------------------------------------------------------------------------------------

Module 2-> core prompting technique->
1. zero short prompting: "direct order"
 - in this prompting we didn't give any example to AI but we provide a small instruction and we think by the help of pre-trained knowledge,AI will provide the answers.
prompt-> classify the sentiment of this review: "the battery life of this laptop is amazing but the screen is a bit dull" 
output-> mixed/neutral

2. few short prompting: the "pattern maker"
 - we have face some prblem on zero shot prompting because sometimes it failed but we in few shot prompting, we have to give 3,4 eg. to understand the pattern of our prompt then it givesa good response.
ex: give the customer feedback in json format.
input/prompt->
example 1: i love the pizza ->{"sentiment": "positive", "label":1}
example 2: the delivery was late->{"sentiment": "negative" "label":0}
example 3: the food was okay->{"sentiment":"neutral" "label":0.5}

3. chain of thought(COT) : the "logial thinker"
 - this is the most imp.technique to solve complex problem.if we can put aything in AI, and we give prompt "think step by step" but AI will look in full sentence and create the logic then give the output. so ut's create a little "hallucination" /confusion.

use case->
- prompt-> "a farmer has 15 sheep.ALl but 8 die. How much are left? let's think step-by- step"
1. total sheep-15
2. all but 8 die means only 8 are left but rest sheep are die.
3. so only 8 sheeps are present.
final ans-8
4. Instruction prompting: framework
- in this prompting we can put step by step instruction so that it will give the required output.
- persona(role): "act as a senior python dev"
- constraints(limit): "don't use external libraries. keep code under 20 lines".
- specific instruction: "explain the code like i am 5 years old"
 
use case->writing professional email
prompt->"act as a politer HR manager. write a rejection email for a candidate who cleared the interview but we can't hire due to budget cuts. mention that we will keep their cv for future. costraints->keep it simple & empathetic.dont mention the exact budget amount" 
----------------------------------------------------------------------------------------------------------------
MODULE-03--> advanced prompt engineering framework->
1. ReACT Framework(reason+action)
- ReACT means reason +acting.
- before some time AI only think or AI only give the result but now in ReACT framework AI will work on the basis of a loop.
like it will think first then the resul then think again wheather it's right or wrong then again give the result.

use case-> Researching a market trend using AI with browsing capabilities(like chatgpt with search or perplexity)
prompt-> "solve the following task usig a though-action-observation loop. Task: analyze the current stock perfomance of NVIDIA compared to its competitors in last 7 days. Instruction: 1. start with a 'Thought'(what do we need to find?) 2.perform an action(search for the specific data) 3. provide an observation(summarize what we find) 4. repeat untill you can provide a final recomendation for a short-term investor"
2. Three of thoughts(TOT)
- "three of thoughts" is more efficient than "chain of thoughts",we can say TOT is a big brother of COT.
- in "COT" AI can think for only one line but in "TOT" it can segrigate one line into different branches/nodes like as a tree then think it separately.

use case--> in TOT the startegies are suppose will take A,B,C in these 3 branches of a line suppose we find B will work  better than C/A only take B as the resultant. 
prompt-> "imagine three different experts are brainstorming a solution to this problem: how can a small local bakery increases it's sales by 50% in 3 months with a budget of only $500?"


