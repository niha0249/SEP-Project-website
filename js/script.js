let gameIndex = 0;

fetch('json/games.json')
    .then(response => response.json())
    .then(data => {
        gameIndex = randomIntFrom(data.games[gameIndex].loanPeriodList.loanPeriods.length);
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