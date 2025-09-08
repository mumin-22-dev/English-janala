






const loadlessons=()=>{
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then(json => displayLessons(json.data))
};

const removeActive =() => {
   const lessonButtons = document.querySelectorAll(".lesson-btns")
   lessonButtons.forEach(btn=>btn.classList.remove("active"))
}

const loadLevelWord = (id) => {
 
 const url = `https://openapi.programming-hero.com/api/level/${id}`
 fetch(url)
 .then((res)=>res.json()) 
 .then((data) => {
   removeActive()
   const clickBtn = document.getElementById(`lesson-btn-${id}`)
   clickBtn.classList.add("active")
   displayLevelWord(data.data)
 }) 
}


const loadWordDetail = async(id) => {
   const url = `https://openapi.programming-hero.com/api/word/${id}`
   const res = await fetch(url)
   const details = await res.json()
   displayWordDetails(details.data)
}
const displayWordDetails = (word) => {
const detailsBox = document.getElementById("details-container")
detailsBox.innerHTML = `

<div class="space-y-2">
        <h2 class="text-2xl font-bold">${word.word} /  ${word.pronunciation}</h2>
        <p>Bangla Meaning</p>
        <h3 class="font-bangla text-xl font-bold">${word.meaning ? word.meaning : "not available"}</h3>
        <h3 class="text-xl font-semibold">Example</h3>
        <p class="text-xl text-gray-600">${word.sentence}</p>
        <p class="font-bangla text-xl font-semibold">সমার্থক শব্দ</p>
        <div class="">${word.synonyms}</div>
      </div>

`
document.getElementById("word_modal").showModal()
}

const displayLevelWord = (words) =>{
 const wordContainer = document.getElementById("word-container");
 wordContainer.innerHTML = "";


 if(words.length == 0){
  wordContainer.innerHTML = `
      <div class="text-center col-span-full">
      <img class="mx-auto" src="./assets/alert-error.png" alt="">
        <h2 class="text-xl font-bold text-gray-600 font-bangla">নেক্সট Lesson এ যান</h2>
        <h2 class="text-xl font-bangla  ">একটি Lesson Select করুন। এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</h2>
      </div>
  
  `

 }


 words.forEach(word => {
   const card = document.createElement("div")
   card.innerHTML = `
   
   <div class="bg-white text-center w-78 h-72 rounded-xl shadow-sm py-9 px-5 space-y-3 ">
         <h2 class="text-2xl font-bold ">${word.word ? word.word : "not available"}</h2>
         <p class="text-xl text-gray-500 " >Meaning/pronunciation</p>
         <h2 class="font-bangla text-xl font-semibold">"${word.meaning ? word.meaning : "not available"} / ${word.pronunciation}"</h2>
         <div class="flex justify-between">
          <button onclick="loadWordDetail(${word.id})" class="btn bg-sky-100 hover:bg-sky-300"><i class="fa-solid fa-circle-info"></i></button>
          <button class="btn bg-sky-100 hover:bg-sky-300"><i class="fa-solid fa-volume-high"></i></button>
         </div>
      </div>

   `
   wordContainer.appendChild(card)

 });

}

const displayLessons = (lessons) => {
 const levelContainer = document.getElementById("level-container");
 levelContainer.innerHTML = "";
 for(let lesson of lessons){
    console.log(lesson)
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
       <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})"  class="btn btn-outline btn-primary lesson-btns">
       <i class="fa-solid fa-book"></i> Lesson - ${lesson.level_no}
       </button>

    `
    levelContainer.appendChild(btnDiv);
 }
};
loadlessons();