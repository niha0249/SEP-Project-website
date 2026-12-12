let gameIndex = 0;

fetch('json/games.json')
    .then(response => response.json())
    .then(data => {
        gameIndex = randomIntFrom(data.games.length);
        // gameIndex = 2;
        document.getElementById("gameName").innerHTML = data.games[gameIndex].gameInfo.name;
        document.getElementById("players").innerHTML = data.games[gameIndex].gameInfo.minPlayers + " - " + data.games[gameIndex].gameInfo.maxPlayers;
        document.getElementById("playingTime").innerHTML = data.games[gameIndex].gameInfo.playingTime + " min";
        document.getElementById("releaseDate").innerHTML = data.games[gameIndex].gameInfo.releaseDate.day + "." 
        + data.games[gameIndex].gameInfo.releaseDate.month + "." + data.games[gameIndex].gameInfo.releaseDate.year;
        document.getElementById("status").innerHTML = data.games[gameIndex].status;
        if(data.games[gameIndex].partsMissing==false)
        {
            document.getElementById("partsMissing").innerHTML = "no";
        }   
        else 
        {
            document.getElementById("partsMissing").innerHTML = "yes"
        }
        document.getElementById("shelfLocation").innerHTML = data.games[gameIndex].shelfLocation;
        document.getElementById("timesLent").innerHTML = data.games[gameIndex].loanPeriodList.loanPeriods.length;
        
        if(data.games[gameIndex]["class-type"] == "CardGame")
        {
            document.getElementById("specialField").innerHTML = data.games[gameIndex].noOfDecks + " decks";
            document.getElementById("specialFieldLabel").innerHTML = "Number of decks";
            document.getElementById("gameType").innerHTML = "Card Game";
        }
        else if(data.games[gameIndex]["class-type"] == "OtherGame")
        {
            document.getElementById("specialField").innerHTML = data.games[gameIndex].otherNotes;
            document.getElementById("specialFieldLabel").innerHTML = "Other Notes"; 
            document.getElementById("gameType").innerHTML = "Other Game";
        }
        else if(data.games[gameIndex]["class-type"] == "BoardGame")
        {
            document.getElementById("specialField").innerHTML = data.games[gameIndex].noOfDice + " dice";
            document.getElementById("specialFieldLabel").innerHTML = "Number of dice";
            document.getElementById("gameType").innerHTML = "Board Game";
        }

        for(let i=0; i<data.games[gameIndex].loanPeriodList.loanPeriods.length; i++)
        {
            let dateString = "";
             dateString+= 
            "<tr>"
                + "<td>" + 
                data.games[gameIndex].loanPeriodList.loanPeriods[i].begin.hour + ":" +
                data.games[gameIndex].loanPeriodList.loanPeriods[i].begin.minutes + ", " +
                data.games[gameIndex].loanPeriodList.loanPeriods[i].begin.day + "." +
                data.games[gameIndex].loanPeriodList.loanPeriods[i].begin.month + "." +
                data.games[gameIndex].loanPeriodList.loanPeriods[i].begin.year +
                "</td>";
            if(data.games[gameIndex].loanPeriodList.loanPeriods[i].end)   {
                dateString += 
                    "<td>" + 
                    data.games[gameIndex].loanPeriodList.loanPeriods[i].end.hour + ":" +
                    data.games[gameIndex].loanPeriodList.loanPeriods[i].end.minutes + ", " +
                    data.games[gameIndex].loanPeriodList.loanPeriods[i].end.day + "." +
                    data.games[gameIndex].loanPeriodList.loanPeriods[i].end.month + "." +
                    data.games[gameIndex].loanPeriodList.loanPeriods[i].end.year +
                    "</td>" +
                "</tr>";
            }   else    {
                dateString +=
                "<td>" + 
                    "game still in use" +
                    "</td>" +
                "</tr>";
            }
            document.getElementById("loanTableBody").innerHTML += dateString;
        }
    })
    .catch(error => console.error('Error fetching JSON:', error));

function randomIntFrom(upperBound) {
    return Math.floor(Math.random()*(upperBound));
}