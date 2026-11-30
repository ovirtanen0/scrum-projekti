const searchbar = document.getElementById("searchbar")

searchbar.addEventListener('change', (event) => {
    const query = encodeURIComponent(searchbar.value.trim())
    window.location.href = `/SEARCHQUERY/${query}`
})

function leaderboardOrganize(pelaajat) {
    const table = document.getElementById('tables');
    for (let i = 0; i < 5; i++) {
        const rivi = table.insertRow();

        rivi.insertCell().textContent = "#" + (i + 1);
        rivi.insertCell().textContent = pelaajat[i].username;
        rivi.insertCell().textContent = pelaajat[i].level;
        rivi.insertCell().textContent = pelaajat[i].kills;
        rivi.insertCell().textContent = pelaajat[i].favorite_weapon;
    }
}


async function haku() {
    const tietokanta = await fetch('http://localhost:3000/api/players');
    const pelaajat = await tietokanta.json();
    leaderboardOrganize(pelaajat);
}

haku();