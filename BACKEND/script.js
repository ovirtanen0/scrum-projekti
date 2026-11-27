const searchbar = document.getElementById("searchbar")

searchbar.addEventListener('change', (event) => {
    const query = encodeURIComponent(searchbar.value.trim())
    window.location.href = `/${query}`
})

console.log("test")

async function haku() {

    const tietokanta = await fetch('http://localhost:3000/api/lb');

    const pelaajat = await tietokanta.json();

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

    const ranking = document.getElementById('all').value;
    console.log(ranking);
haku();

setInterval(5000, haku);