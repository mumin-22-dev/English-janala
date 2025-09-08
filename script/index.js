

const loadlessons=()=>{
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then(json => displayLessons(json.data))
};

const loadLevelWord = (id) => {
 
 const url = `https://openapi.programming-hero.com/api/level/${id}`
 fetch(url)
 .then((res)=>res.json()) 
 .then((data) => displayLevelWord(data.data)) 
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
          <button class="btn bg-sky-100 hover:bg-sky-300"><i class="fa-solid fa-circle-info"></i></button>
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
       <button onclick="loadLevelWord(${lesson.level_no})"  class="btn btn-outline btn-primary">
       <i class="fa-solid fa-book"></i> Lesson - ${lesson.level_no}
       </button>

    `
    levelContainer.appendChild(btnDiv);
 }
};
loadlessons();