const skills = [
["Serving","Starts the game; hitting the ball over the net from behind the baseline."],
["Passing (Forearm Pass/Bumping)","Receiving the ball with your forearms to keep it in play and send it to the setter."],
["Setting","An overhead fingertip pass that places the ball perfectly for a teammate to spike."],
["Spiking","Jumping and hitting the ball forcefully with one hand over the net toward the opponent's court to score a point."],
["Blocking","Jumping near the net with raised hands to stop or deflect an opponent's attack from crossing into their side of the court."],
["Digging","Receiving and controlling a hard-hit ball, especially a spike, preventing it from touching the floor and keeping the play alive."],
["Footwork","Moving your feet properly and quickly to reach the ball and maintain balance while playing."],
["Ready Position","Keeping your knees bent, body low, and arms ready so you can react quickly to the ball."],
["Ball Control","Maintaining control of the ball through proper touches, allowing you to pass, set, or return it accurately."],
["Communication","Calling the ball, giving signals, and communicating with teammates to avoid confusion and work together."],
["Court Awareness","Knowing where you are on the court, where your teammates are, and where the ball is going."],
["Serve Reception","Receiving the opponent's serve properly and directing the ball to the setter to begin an attack."],
["Transition","Quickly changing from defense to offense or offense to defense during the game, depending on what happens during the play."],
["Rolling and Diving","Techniques used to reach difficult balls and prevent them from touching the floor."],
["Jumping","Using your legs to jump higher when performing skills such as spiking and blocking, and reaching the ball higher."]
];
document.getElementById("skillsGrid").innerHTML = skills.map((s,i)=>`<article class="skill-card"><span class="skill-num">${String(i+1).padStart(2,"0")}</span><div><h3>${s[0]}</h3><p>${s[1]}</p></div></article>`).join("");

const officials = [
["First Referee (1st Referee)","The head official of the match.",["Stands on the referee platform beside the net.","Checks and approves playing conditions; conducts the coin toss.","Makes final decisions on most faults and calls violations.","Controls the match and can overrule other officials when necessary."]],
["Second Referee (2nd Referee)","Assists the first referee.",["Stands on the opposite side of the first referee.","Checks player positions and rotations; watches net and center-line violations.","Monitors substitutions, time-outs, and libero replacements.","Watches faults on their side of the net and communicates with the first referee."]],
["Scorer","Keeps the official match records.",["Records the score and starting line-ups.","Records substitutions, time-outs, serving order, and player sanctions.","Checks the end of each set and informs referees about scoring or rotation errors."]],
["Assistant Scorer","Assists the scorer, especially with libero replacements.",["Tracks libero replacements.","Checks whether libero replacements are legal.","Helps maintain accurate match records."]],
["Line Judges","Help monitor the court boundaries.",["Watch the boundary lines and signal whether the ball is IN or OUT.","Signal when the ball touches a player before going out.","Watch antenna violations, balls crossing outside the crossing space, and foot faults during service."]]
];
document.getElementById("officialList").innerHTML = officials.map(o=>`<article class="official-card"><h3>${o[0]}</h3><p>${o[1]}</p><ul>${o[2].map(d=>`<li>${d}</li>`).join("")}</ul></article>`).join("");

const menuToggle=document.getElementById("menuToggle"), nav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",nav.classList.contains("open"));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));

const questions=[
{q:"Who invented volleyball in 1895?",a:["Alfred T. Halstead","William G. Morgan","Elwood S. Brown","James Naismith"],c:1,why:"William G. Morgan invented the game originally called Mintonette."},
{q:"What was volleyball originally called?",a:["Netball","Mintonette","Handball","Volley Game"],c:1,why:"The original name of volleyball was Mintonette."},
{q:"In what year was volleyball introduced to the Philippines?",a:["1895","1900","1910","1916"],c:2,why:"Elwood S. Brown helped introduce volleyball to the Philippines in 1910."},
{q:"Which skill starts the game?",a:["Setting","Blocking","Serving","Digging"],c:2,why:"Serving starts the game by hitting the ball over the net from behind the baseline."},
{q:"How many players from each team are on the court at a time?",a:["4","5","6","7"],c:2,why:"Each team has six players on the court at a time."},
{q:"What is the maximum number of team hits to return the ball?",a:["2","3","4","5"],c:1,why:"A team is allowed a maximum of three hits. A block does not count as one of the three hits."},
{q:"Which official is the head official of the match?",a:["Scorer","Line Judge","Second Referee","First Referee"],c:3,why:"The first referee is the head official and makes final decisions on most faults."},
{q:"How many sets must a team win to win a standard best-of-five match?",a:["1","2","3","5"],c:2,why:"The first team to win three sets wins the match."}
];
let quizIndex=0,score=0,answered=false;
const quizCard=document.getElementById("quizCard");
function renderQuestion(){
  answered=false;const q=questions[quizIndex];
  quizCard.innerHTML=`<div class="quiz-top"><span>QUESTION ${quizIndex+1} OF ${questions.length}</span><span>SCORE: ${score}</span></div><div class="quiz-progress-track" aria-label="Quiz progress"><div class="quiz-progress-fill" style="width:${((quizIndex+1)/questions.length)*100}%"></div></div><h3 class="quiz-question">${q.q}</h3><div class="quiz-options">${q.a.map((a,i)=>`<button class="quiz-option" data-index="${i}">${String.fromCharCode(65+i)}. ${a}</button>`).join("")}</div><p class="quiz-feedback" id="quizFeedback"></p><button class="quiz-next" id="quizNext" hidden>${quizIndex===questions.length-1?"See my result":"Next question →"}</button>`;
  quizCard.querySelectorAll(".quiz-option").forEach(btn=>btn.addEventListener("click",()=>chooseAnswer(Number(btn.dataset.index))));
  document.getElementById("quizNext").addEventListener("click",nextQuestion);
}
function chooseAnswer(choice){
  if(answered)return;answered=true;const q=questions[quizIndex],buttons=quizCard.querySelectorAll(".quiz-option");
  buttons.forEach((b,i)=>{b.disabled=true;if(i===q.c)b.classList.add("correct");else if(i===choice)b.classList.add("wrong");});
  if(choice===q.c)score++;
  document.getElementById("quizFeedback").textContent=(choice===q.c?"Correct! ":"Not quite. ")+q.why;
  document.getElementById("quizNext").hidden=false;
}
function nextQuestion(){
  quizIndex++;
  if(quizIndex<questions.length){renderQuestion();return;}
  const percent=Math.round(score/questions.length*100);
  quizCard.innerHTML=`<div class="quiz-placeholder"><span>${percent>=75?"🏆":"🏐"}</span><h3>Quiz completed!</h3><div class="quiz-result-score">${percent}%</div><p>You scored <strong>${score} out of ${questions.length}</strong>. ${percent>=75?"Great job! You know your volleyball basics.":"Keep reviewing the lessons and try again."}</p><button class="quiz-next" id="retryQuiz">Try again ↻</button></div>`;
  document.getElementById("retryQuiz").addEventListener("click",startQuiz);
}
function startQuiz(){quizIndex=0;score=0;renderQuestion();}
document.getElementById("startQuiz").addEventListener("click",()=>{startQuiz();document.getElementById("quiz").scrollIntoView({behavior:"smooth"});});

// Local search: suggestions jump to the matching lesson section.
const searchInput = document.getElementById("searchInput");
const searchForm = document.getElementById("siteSearch");
const searchSuggestions = document.getElementById("searchSuggestions");
const searchableSections = [
  {title:"History of Volleyball", section:"history", keywords:"origin william g morgan mintonette 1895 1896 timeline philippines elwood brown 1910 far eastern games 1913 setting spiking 1916 importance original rules"},
  {title:"Fundamental Skills", section:"skills", keywords:"serving passing forearm bumping setting spiking blocking digging footwork ready position ball control communication court awareness serve reception transition rolling diving jumping"},
  {title:"Volleyball Officiating", section:"officials", keywords:"first referee second referee scorer assistant scorer line judges duties officials ball handling catch lift double contact four hits net touch centerline reaching over"},
  {title:"Basic Rules of Volleyball", section:"rules", keywords:"six players scoring points sets best of five 25 15 two point lead maximum three hits ball in ball out"},
  {title:"Knowledge Check", section:"quiz", keywords:"quiz questions test review score answers practice"}
];
let activeSearchItems = [];
function getSearchMatches(query) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return searchableSections.filter(item => {
    const text = (item.title + " " + item.keywords).toLowerCase();
    return text.includes(q) || q.split(/\\s+/).some(word => word.length > 2 && text.includes(word));
  });
}
function showSearchSuggestions(query) {
  if (!query.trim()) { searchSuggestions.hidden = true; searchSuggestions.innerHTML = ""; return; }
  activeSearchItems = getSearchMatches(query);
  if (!activeSearchItems.length) {
    searchSuggestions.innerHTML = '<div class="search-empty">No matching lesson found. Try another keyword.</div>';
  } else {
    searchSuggestions.innerHTML = activeSearchItems.map((item,index) =>
      `<button class="search-suggestion" type="button" data-result="${index}"><strong>${item.title}</strong><small>Go to this lesson section →</small></button>`
    ).join("");
    searchSuggestions.querySelectorAll("[data-result]").forEach(button =>
      button.addEventListener("click", () => goToSearchResult(Number(button.dataset.result)))
    );
  }
  searchSuggestions.hidden = false;
}
function goToSearchResult(index) {
  const item = activeSearchItems[index];
  if (!item) return;
  searchSuggestions.hidden = true;
  searchInput.value = item.title;
  const target = document.getElementById(item.section);
  target.scrollIntoView({behavior:"smooth",block:"start"});
  target.classList.add("search-highlight");
  window.setTimeout(() => target.classList.remove("search-highlight"),1800);
}
searchInput.addEventListener("input", () => showSearchSuggestions(searchInput.value));
searchForm.addEventListener("submit", event => {
  event.preventDefault();
  activeSearchItems = getSearchMatches(searchInput.value);
  if (activeSearchItems.length) goToSearchResult(0);
  else showSearchSuggestions(searchInput.value);
});
document.addEventListener("click", event => {
  if (!event.target.closest(".search-wrap")) searchSuggestions.hidden = true;
});
searchInput.addEventListener("keydown", event => {
  if (event.key === "Escape") searchSuggestions.hidden = true;
});


// Floating back-to-top control appears after scrolling.
const floatingTop = document.getElementById("floatingTop");
window.addEventListener("scroll", () => {
  floatingTop.classList.toggle("visible", window.scrollY > 450);
});
floatingTop.addEventListener("click", () => {
  window.scrollTo({top: 0, behavior: "smooth"});
});
