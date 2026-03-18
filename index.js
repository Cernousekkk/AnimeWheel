const data = [
    { id: 1, title: "Made in Abyss", url: "https://m.media-amazon.com/images/I/71-mI0MBszL._AC_UF1000,1000_QL80_.jpg", description: "An orphaned girl and her robotic friend descend into a giant, mysterious chasm filled with strange creatures and relics." },
    { id: 2, title: "Dr. Stone", url: "https://static.posters.cz/image/1300/144682.jpg", description: "Thousands of years after humanity is petrified, a scientific genius awakes and aims to rebuild civilization from scratch." },
    { id: 3, title: "Kaguya-sama: Love is War", url: "https://libris.to/media/jacket/38316154o.jpg", description: "Two genius students fall in love but refuse to confess, leading to a series of elaborate psychological battles to make the other yield." },
    { id: 4, title: "86: Eighty-Six", url: "https://cdn.kobo.com/book-images/d5e87479-510d-487a-b73e-00dc128b762c/1200/1200/False/kaguya-sama-love-is-war-vol-26.jpg", description: "In a war fought by supposedly unmanned drones, a group of young soldiers from a marginalized sector fight for a country that treats them as subhuman." },
    { id: 5, title: "Vivy: Fluorite Eye's Song", url: "https://m.media-amazon.com/images/M/MV5BNjA1MzlhOWEtYmQ1OC00MTUwLTliZDQtNGRlYmE4ZTVmMWQxXkEyXkFqcGc@._V1_.jpg", description: "The first autonomous AI singer embarks on a century-long mission to prevent a future war between humans and artificial intelligence." },
    { id: 6, title: "Paripi Koumei (Ya Boy Kongming!)", url: "https://m.media-amazon.com/images/M/MV5BMjc3YjcyYTctZTg5NC00NjE0LThmZTctNDU1ZjI1YWMyZjllXkEyXkFqcGc@._V1_.jpg", description: "A legendary Chinese strategist is reincarnated in modern-day Tokyo and uses his ancient tactics to help a young singer achieve her dreams." },
    { id: 7, title: "Sousou no Frieren", url: "https://www.serialzone.cz/obrazky/plakaty/sousou-no-frieren-34642.jpg", description: "An elven mage explores the world years after the hero's party defeated the Demon King, reflecting on the meaning of time and human connections." },
    { id: 8, title: "Oshi no Ko", url: "https://m.media-amazon.com/images/M/MV5BYzM3ZGJkN2YtOTQ5Ny00MzEyLTlkMzQtZDVhYzM3YWFlM2QwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", description: "A deep dive into the dark side of the entertainment industry following a doctor reincarnated as his favorite idol's child." },
    { id: 9, title: "Dandadan", url: "https://www.obchod.crew.cz/im/coc/1280/0/content/968872/cover_image.1728049855.jpg", description: "Two high schoolers with opposing beliefs about ghosts and aliens find themselves caught in a series of bizarre supernatural battles." },
    { id: 10, title: "Initial D", url: "https://1263469901.rsc.cdn77.org/images/2023/08/29/external_file_1565723596528650888.jpg", description: "A delivery boy unknowingly becomes a drifting legend while driving his father's Toyota AE86 through the mountain passes of Japan." },
    { id: 11, title: "Shinsekai yori", url: "https://static.zerochan.net/Shinsekai.Yori.full.1336735.jpg", description: "In a future utopia where humans possess telekinetic powers, a group of children uncovers the dark truths behind their society." },
    { id: 12, title: "Re:Creators", url: "https://www.serialzone.cz/obrazky/plakaty/re-creators-5173.jpg", description: "Fictional characters from various media cross over into the real world, leading to a clash between creations and their creators." },
    { id: 13, title: "Seishun Buta Yarou wa Bunny Girl Senpai", url: "https://m.media-amazon.com/images/M/MV5BZWRjNWY5YmItZTFkNS00ZjdiLWJiMWMtODFjYzk1NjU2MWU0XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", description: "A student helps girls suffering from 'Puberty Syndrome,' a supernatural phenomenon caused by social pressures and emotional instability." },
    { id: 14, title: "Sono Bisque Doll wa Koi wo Suru", url: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1717223470i/214105186.jpg", description: "A shy boy who loves traditional dolls starts making outfits for a popular classmate who is passionate about cosplay." },
    { id: 15, title: "Lycoris Recoil", url: "https://m.media-amazon.com/images/I/81Hmb+fOwDL._AC_UF1000,1000_QL80_.jpg", description: "Elite female agents keep the peace in Japan by eliminating criminals in secret, while operating from a cozy neighborhood cafe." },
    { id: 16, title: "Psycho-Pass", url: "https://m.media-amazon.com/images/M/MV5BNjQ1OTNkZGYtODVlMC00NWI0LWJiYjItMzM4M2U4NjY0ZTYwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", description: "In a futuristic Tokyo, a system measures the mental state of citizens to determine their criminal potential before they commit a crime." },
    { id: 17, title: "Overlord", url: "https://m.media-amazon.com/images/I/91bnzh4zwkL._AC_UF894,1000_QL80_.jpg", description: "A veteran player stays logged into an online game as it shuts down and finds himself transported to another world as a powerful skeletal lich." },
    { id: 18, title: "Sword Art Online", url: "https://www.obchod.crew.cz/im/coc/1280/0/content/983041/cover_image.1737986960.jpg", description: "Thousands of players get trapped in a virtual reality MMORPG where dying in the game means dying in the real world." },
    { id: 19, title: "Wangan Midnight", url: "https://m.media-amazon.com/images/M/MV5BMDBkY2M1MmEtYzAyNi00NzY2LTgwNTYtYTUxNTlkOTRlODBjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg", description: "A high-speed racing story centered on a legendary car known as the 'Devil Z' and its rivalry on Tokyo's Shuto Expressway." },
    { id: 20, title: "Mirai Nikki", url: "https://m.media-amazon.com/images/S/compressed.photo.goodreads.com/books/1439051413i/21858655.jpg", description: "A lonely student is forced into a survival game where twelve people use diaries that predict the future to eliminate one another." },
    { id: 21, title: "Ishuzoku Reviewers", url: "https://m.media-amazon.com/images/I/91XvI8EAG3L._AC_UF1000,1000_QL80_.jpg", description: "Adventurers in a fantasy world travel to different regions to visit and review brothels run by various mythical species." }
];

let currentPage = 0;

function renderCards() {
    const articles = document.querySelectorAll(".anime");

    const start = currentPage * 3;
    const animeToShow = data.slice(start, start + 3)

    animeToShow.forEach((anime, index) => {
        const currentArticle = articles[index];

        currentArticle.innerHTML = `
        <img src="${anime.url}" alt="${anime.title}"> 
        <h2>${anime.title}</h2>
        <button class="detailButtons">Show Detail</button>`;

        const details = currentArticle.querySelector(".detailButtons")
        details.onclick = () => {
        alert(anime.description)
        };
    });

    prevBtn.classList.toggle("inactive", currentPage === 0);
    nextBtn.classList.toggle("inactive", (currentPage + 1) * 3 >= data.length);
};

const nextBtn = document.querySelector(".buttonNext");
const prevBtn = document.querySelector(".buttonPrevious");

nextBtn.addEventListener("click", () => {
    if((currentPage + 1) * 3 < data.length) {
        currentPage++;
        renderCards();
    }
});

prevBtn.addEventListener("click", () => {
    if(currentPage > 0) {
        currentPage--;
        renderCards();
    }
});

const body = document.querySelector("body");
body.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
        nextBtn.click();
    }
    if (event.key === "ArrowLeft") {
        prevBtn.click();
    }
})




renderCards();
