let birthdays = JSON.parse(localStorage.getItem("birthdays") || "[]");
let editIndex = -1;

const modal = document.getElementById("modal");

function openModal(index = -1) {
    editIndex = index;
    modal.style.display = "flex";

    if (index > -1) {
        personName.value = birthdays[index].name;
        birthDate.value = birthdays[index].birthday;
        birthYear.value = birthdays[index].year || "";
    } else {
        personName.value = "";
        birthDate.value = "";
        birthYear.value = "";
    }
}

function closeModal() {
    modal.style.display = "none";
}

function saveBirthday() {

    const data = {
        name: personName.value.trim(),
        birthday: birthDate.value,
        year: birthYear.value
    };

    if (!data.name || !data.birthday) {
        alert("Fill required fields");
        return;
    }

    if (editIndex > -1)
        birthdays[editIndex] = data;
    else
        birthdays.push(data);

    localStorage.setItem(
        "birthdays",
        JSON.stringify(birthdays)
    );

    closeModal();
    render();
}

function deleteBirthday(i) {

    birthdays.splice(i, 1);

    localStorage.setItem(
        "birthdays",
        JSON.stringify(birthdays)
    );

    render();
}

function isToday(date) {

    const t = new Date();
    const d = new Date(date);

    return (
        t.getDate() == d.getDate() &&
        t.getMonth() == d.getMonth()
    );
}

function daysLeft(date) {

    const t = new Date();
    const d = new Date(date);

    let next = new Date(
        t.getFullYear(),
        d.getMonth(),
        d.getDate()
    );

    if (next < t)
        next.setFullYear(t.getFullYear() + 1);

    return Math.ceil(
        (next - t) /
        (1000 * 60 * 60 * 24)
    );
}

function toggleTheme() {

    document.body.classList.toggle("dark");

    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark")
            ? "dark"
            : "light"
    );
}

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}
function render() {

    const list = document.getElementById("list");
    list.innerHTML = "";

    const txt = search.value.toLowerCase();

    let todayCount = 0;
    let upcomingCount = 0;

    const filtered = birthdays.filter(person =>
        person.name.toLowerCase().includes(txt)
    );

    filtered.sort((a, b) =>
        daysLeft(a.birthday) - daysLeft(b.birthday)
    );

    filtered.forEach(person => {

        const age = person.year
            ? new Date().getFullYear() - parseInt(person.year)
            : "No Fill";

        const today = isToday(person.birthday);

        if (today)
            todayCount++;
        else
            upcomingCount++;

        const dateObj = new Date(person.birthday);

        const niceDate = dateObj.toLocaleDateString(
            "en-GB",
            {
                day: "2-digit",
                month: "long"
            }
        );

        const card = document.createElement("div");

        card.className = today
            ? "card today"
            : "card";

        card.innerHTML = `
            <h3>${person.name}</h3>

            <p>🎂 ${niceDate}</p>

            <p>📅 Birth Year: ${person.year || "No Fill"}</p>

            <p>🎈 Age: ${age}</p>

            <p>
            ${
                today
                ? "🎉 Birthday Today!"
                : "⏳ " + daysLeft(person.birthday) + " days left"
            }
            </p>

            <div class="actions">

                <button onclick="openModal(${birthdays.indexOf(person)})">
                    Edit
                </button>

                <button onclick="deleteBirthday(${birthdays.indexOf(person)})">
                    Delete
                </button>

            </div>
        `;

        list.appendChild(card);

    });

    total.textContent = birthdays.length;

    todayCountEl = document.getElementById("todayCount");
    todayCountEl.textContent = todayCount;

    upcoming.textContent = upcomingCount;
}

search.addEventListener(
    "input",
    render
);

window.onclick = function(e){

    if(e.target === modal){
        closeModal();
    }

};

render();