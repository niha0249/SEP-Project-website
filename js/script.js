let gameIndex = 0;

// number of games to show on games page
const number_of_games = 5;

// one picture per game type as we dont store pictures in the java app where we export the json from
const images = {
    BoardGame: "images/board_game.jpg",
    CardGame: "images/card_game.jpg",
    OtherGame: "images/other_game.jpg"
}

// game types to show on the games page
const gameTypes = {
    BoardGame: "Board Game",
    CardGame: "Card Game",
    OtherGame: "Other Game"
}



// fetch json for the games page and game details + change fields based on the game type 
fetch('json/games.json')
    .then(response => response.json())
    .then(data => {

        // check if games or game details page
        if (document.getElementById("game_examples_container")) {
            showGames(data);
        }
        if (document.getElementById("gameName")) {
            showGameDetails(data);
        }
    })
    .catch(error => console.error('Error fetching JSON:', error));


// game page -> create the cards for each game based on the details fetched from the json file 
function showGames(data) {
    let container = document.getElementById("game_examples_container");

    for (let i = 0; i < data.games.length && i < number_of_games; i++) {
        let game = data.games[i];
        let gameType = game["class-type"];

        let card = document.createElement("article");
        card.className = "example";
        card.innerHTML =
            '<img class = "game_images" src = "' + images[gameType] + '" alt = "' + gameTypes[gameType] + '">' + "<h2>" + game.gameInfo.name + "</h2>" + '<p class="card_tags">' + '<span class = "card_tag">' + gameTypes[gameType] + "</span>" + '<span class = "card_tag">' + game.status + "</span>" + "</p>" + '<ul class = "card_info">' +
            "<li>Players: " + game.gameInfo.minPlayers + " - " + game.gameInfo.maxPlayers + "</li>" + "<li>Playing Time: " + game.gameInfo.playingTime + " min</li>" +
            "<li>Shelf: " + game.shelfLocation + "</li>" +
            "</ul>" +
            '<a class = "button" href = "game_details.html?index=' + i + '">View Details</a>';

        container.appendChild(card);
    }

}

// game details page -> if a game is chosen from game show details about that one, othwerwise show the details of a random game

function showGameDetails(data) {

    // check if a game is chosen via the url parameter "index" or if a random game should be chosen
    let params = new URLSearchParams(window.location.search);
    let chosen = params.get("index");

    if (chosen != null && chosen >= 0 && chosen < data.games.length) {
        gameIndex = Number(chosen);
    }
    else {
        gameIndex = randomIntFrom(data.games.length);
    }

    // fill the fields with the data of the chosen game from the json file
    document.getElementById("gameName").innerHTML = data.games[gameIndex].gameInfo.name;
    document.getElementById("players").innerHTML = data.games[gameIndex].gameInfo.minPlayers + " - " + data.games[gameIndex].gameInfo.maxPlayers;
    document.getElementById("playingTime").innerHTML = data.games[gameIndex].gameInfo.playingTime + " min";
    document.getElementById("releaseDate").innerHTML = data.games[gameIndex].gameInfo.releaseDate.day + "."
        + data.games[gameIndex].gameInfo.releaseDate.month + "." + data.games[gameIndex].gameInfo.releaseDate.year;
    document.getElementById("status").innerHTML = data.games[gameIndex].status;
    if (data.games[gameIndex].partsMissing == false) {
        document.getElementById("partsMissing").innerHTML = "no";
    }
    else {
        document.getElementById("partsMissing").innerHTML = "yes"
    }
    document.getElementById("shelfLocation").innerHTML = data.games[gameIndex].shelfLocation;
    document.getElementById("timesLent").innerHTML = data.games[gameIndex].loanPeriodList.loanPeriods.length;

    // change the special fields based on the game type
    if (data.games[gameIndex]["class-type"] == "CardGame") {
        document.getElementById("specialField").innerHTML = data.games[gameIndex].noOfDecks + " decks";
        document.getElementById("specialFieldLabel").innerHTML = "Number of decks";
        document.getElementById("gameType").innerHTML = "Card Game";
    }
    else if (data.games[gameIndex]["class-type"] == "OtherGame") {
        document.getElementById("specialField").innerHTML = data.games[gameIndex].otherNotes;
        document.getElementById("specialFieldLabel").innerHTML = "Other Notes";
        document.getElementById("gameType").innerHTML = "Other Game";
    }
    else if (data.games[gameIndex]["class-type"] == "BoardGame") {
        document.getElementById("specialField").innerHTML = data.games[gameIndex].noOfDice + " dice";
        document.getElementById("specialFieldLabel").innerHTML = "Number of dice";
        document.getElementById("gameType").innerHTML = "Board Game";
    }

    // logic to display minutes as two digits in case there is minutes < 10
    for (let i = 0; i < data.games[gameIndex].loanPeriodList.loanPeriods.length; i++) {

        if (data.games[gameIndex].loanPeriodList.loanPeriods[i].begin.minutes < 10) {
            data.games[gameIndex].loanPeriodList.loanPeriods[i].begin.minutes = "0" + data.games[gameIndex].loanPeriodList.loanPeriods[i].begin.minutes;
        }

        if (data.games[gameIndex].loanPeriodList.loanPeriods[i].end.minutes < 10) {
            data.games[gameIndex].loanPeriodList.loanPeriods[i].end.minutes = "0" + data.games[gameIndex].loanPeriodList.loanPeriods[i].end.minutes;
        }

        // create the table rows for each loan period of the chosen game
        let dateString = "";
        dateString +=
            "<tr>"
            + "<td>" +
            data.games[gameIndex].loanPeriodList.loanPeriods[i].begin.hour + ":" +
            data.games[gameIndex].loanPeriodList.loanPeriods[i].begin.minutes + ", " +
            data.games[gameIndex].loanPeriodList.loanPeriods[i].begin.day + "." +
            data.games[gameIndex].loanPeriodList.loanPeriods[i].begin.month + "." +
            data.games[gameIndex].loanPeriodList.loanPeriods[i].begin.year +
            "</td>";
        if (data.games[gameIndex].loanPeriodList.loanPeriods[i].end) {
            dateString +=
                "<td>" +
                data.games[gameIndex].loanPeriodList.loanPeriods[i].end.hour + ":" +
                data.games[gameIndex].loanPeriodList.loanPeriods[i].end.minutes + ", " +
                data.games[gameIndex].loanPeriodList.loanPeriods[i].end.day + "." +
                data.games[gameIndex].loanPeriodList.loanPeriods[i].end.month + "." +
                data.games[gameIndex].loanPeriodList.loanPeriods[i].end.year +
                "</td>" +
                "</tr>";
        } else {
            dateString +=
                "<td>" +
                "game still in use" +
                "</td>" +
                "</tr>";
        }
        document.getElementById("loanTableBody").innerHTML += dateString;
    }
}

// function to get a random integer from 0 to upperBound - 1
function randomIntFrom(upperBound) {
    return Math.floor(Math.random() * (upperBound));
}