let lodeLessons = ()=>{
    fetch("https://openapi.programming-hero.com/api/levels/all") //promise of response
    .then(res => res.json()) // promise of json data
    .then(jso => displayLessons(jso.data))
}

function lodeLevelWord(id) {
    manageSpinner(true)
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    fetch(url)
        .then((res) => res.json())
        .then((json) => {
            removeActive()

            const clickBtn = document.getElementById(`lesson-btn-${id}`)
            clickBtn.classList.add('active')
        
            passDataSection(json.data)
            

        })
    
}

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const removeActive = () => {
    const classes =  document.querySelectorAll(".lesson-focus")
    classes.forEach(remove => {
        remove.classList.remove("active")
    })
    
}

const passDataSection = (words) => {
    const wordSection = document.getElementById("word_section");
    wordSection.innerHTML = "";

    if (words.length === 0) {
        wordSection.innerHTML = `
            <div class="px-8 py-7 bg-white text-center space-y-8 rounded-lg col-span-full">
                <img class="mx-auto" src="./assets/alert-error.png" alt="">
                <p class="font-bangla text-[#79716B]">
                    এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
                </p>
                <h2 class="font-semibold text-4xl font-bangla text-[#292524]">
                    নেক্সট Lesson এ যান।
                </h2>
            </div>

        `;
        manageSpinner(false)
        return;
    }
        
    words.forEach(w => {
        const divCreate = document.createElement("div");
        divCreate.innerHTML = `
            <div class="px-8 py-7 bg-white text-center space-y-4 rounded-lg">
                <h4 class="font-bold text-[min(4vh,32px)]">${w.word?w.word:'শব্দ পাওয়া যায়নি'}</h4>
                <p class="">
                    Meaning /Pronounciation
                </p>
                <p class="text-[min(4vh,30px)] font-semibold font-bangla">
                "${w.meaning ? w.meaning : 'অর্থ পাওয়া যায়নি' } / ${ w.pronunciation ? w.pronunciation:'Pronunciation পাওয়া যায়নি'}"
                </p>
                <div class="flex justify-between mt-8">
                    <div onclick="modalWord(${w.id})" class="bg-[#1a91ff1a] hover:bg-[#1d1c1c] px-3 py-2 rounded-lg text-[#374957] hover:text-white">
                        <i class="fa-solid fa-circle-info"></i>
                    </div>
                    <div onclick="pronounceWord('${w.word}')" class="bg-[#1a91ff1a] hover:bg-[#1d1c1c] px-3 py-2 rounded-lg text-[#374957] hover:text-white">
                        <i class="fa-solid fa-volume-high"></i>
                    </div>
                </div>
            </div>
        `

        wordSection.append(divCreate);
    })

    manageSpinner(false)
}


const displayLessons = (lessons) => {

    // 1.get the container & empty
    const levelContainer = document.getElementById("level-container");
    levelContainer.innerHTML = "";
  

    for(const lesson of lessons){
        const newDiv = document.createElement("div");
        newDiv.innerHTML = `
        <div class=" gap-3">
            <button id="lesson-btn-${lesson.level_no}" onclick="lodeLevelWord(${lesson.level_no})" class="btn btn-soft btn-primary font-semibold lesson-focus">
            <i class="fa-solid fa-book-open"></i>Lesson -${lesson.level_no}
            </button>
        </div>
        `
        levelContainer.append(newDiv)
    }
}

const modalWord = async(id) => {
    const res = await fetch(`https://openapi.programming-hero.com/api/word/${id}`)
    const data = await res.json()

    displayWordDetails(data.data)
    
}

function displayWordDetails(dataObj) {
    
    const createSynonymElement = (arr) => {
        const synonyms = arr.map(synonym => `<button class="btn">${synonym}</button>`)
        return synonyms.join(" ")
    }
    

    const detailsContainer = document.getElementById("modal-details-word");
    detailsContainer.innerHTML = `
                <h3 class="font-bold text-4xl">
                    ${dataObj.word} (<i class="fa-solid fa-microphone-lines"></i> :${dataObj.pronunciation})
                </h3>
                <div class="">
                    <h5 class="font-semibold text-2xl">
                        Meaning:
                    </h5>
                    <p class="font-medium text-2xl font-bangla">
                        ${dataObj.meaning}
                    </p>
                </div>
                <div class="">
                    <h5 class="font-semibold text-2xl">
                        Example:
                    </h5>
                    <p class="font-medium text-xl">
                        ${dataObj.sentence}
                    </p>
                </div>
                <div class="">
                    <h5 class="font-semibold text-2xl font-bangla">
                        সমার্থক শব্দ গুলো:
                    </h5>
                    <div class="">
                        ${createSynonymElement(dataObj.synonyms)}
                    </div>
                </div>
    
    `

    document.getElementById("word_modal").showModal()    
}


// spinner
function manageSpinner (spinner) {
    if (spinner) {
        document.getElementById("spinner").classList.remove("hidden")
        document.getElementById("word_section").classList.add("hidden")
    }else{
        document.getElementById("spinner").classList.add("hidden")
        document.getElementById("word_section").classList.remove("hidden")
    }
}

lodeLessons()



document.getElementById("btn-search").addEventListener("click", () => {
    removeActive()
    const input = document.getElementById("input-search")
    const searchValue = input.value.trim().toLowerCase()
    if (searchValue.length === 0) {
                const wordSection = document.getElementById("word_section");
                wordSection.innerHTML = `
                    <div class="col-span-full flex justify-center items-center">
                        <p class="">❌কোন কিছু লিখুন ।</p>
                    </div>
                `;
                return;
    }
    fetch("https://openapi.programming-hero.com/api/words/all")
        .then(res => res.json())
        .then(data => {
            const words = data.data;
            
            const searchResult = words.filter(word => {
                const vocabulary = word.word.toLowerCase().includes(searchValue);
                return vocabulary;               
            })
            if (searchResult.length === 0) {
                const wordSection = document.getElementById("word_section");
                wordSection.innerHTML =  `
                    <div class="col-span-full flex justify-center items-center">
                        <p class="">❌কোন ফলাফল খুঁজে পাওয়া যায়নি ।  অন্য শব্দ খুঁজার চেষ্টা করুন ।</p>
                    </div>
                `;
                return;
            }
            passDataSection(searchResult)
        })
    
})