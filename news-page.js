const newsList = document.getElementById("news-list");
const newsView = document.getElementById("news-view");
const loadMoreBtn = document.getElementById("newsLoadMoreBtn");

let visibleNews = 3;

//чортування по даті часу

newsData.sort((a, b) => {
    return new Date(`${b.date} ${b.time}`) - new Date(`${a.date} ${a.time}`);
});

//рендер новин

function renderNews(){

    newsList.innerHTML = "";

    newsData.slice(0, visibleNews).forEach((news, index) => {

        const item = document.createElement("div");
        item.classList.add("news-item");

        item.innerHTML = `
            <div>
                ${news.important ? `<strong>${news.title}</strong>` : news.title}
            </div>

            <div class="news-date">
                ${news.date} | ${news.time}
            </div>
        `;

        item.addEventListener("click", () => {
            openNews(news);
        });

        newsList.appendChild(item);
    });
}

//відкриття

function openNews(news){

    newsView.innerHTML = `
        <img src="${news.image}" alt="">

        <h1>${news.title}</h1>

        <p>
            <b>${news.date}</b> | ${news.time}
        </p>

        <p>${news.text}</p>
    `;


    if(window.innerWidth <= 768){
        newsView.scrollIntoView({
            behavior: "smooth"
        });
    }
}

//заванатжити більшк

loadMoreBtn.addEventListener("click", () => {

    visibleNews += 2;

    if(visibleNews >= newsData.length){
        loadMoreBtn.style.display = "none";
    }

    renderNews();
});


renderNews();
openNews(newsData[0]);
