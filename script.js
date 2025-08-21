function singSong() {
      let lyrics = ""; // this holds the whole song

      for (let index = 99; index > 0; index--) {
        if (index > 1) {
          lyrics += `${index} bottles of beer on the wall, ${index} bottles of beer.\n`;
          lyrics += `Take one down and pass it around, ${index - 1} ${index - 1 === 1 ? "bottle" : "bottles"} of beer on the wall.\n\n`;
        } else {
          lyrics += `${index} bottle of beer on the wall, ${index} bottle of beer.\n`;
          lyrics += `Take one down and pass it around, no more bottles of beer on the wall.\n\n`;
        }
      }

      lyrics += "No more bottles of beer on the wall, no more bottles of beer.\n";
      lyrics += "Go to the store and buy some more, 99 bottles of beer on the wall.";

      // show in the page
      document.getElementById("song").textContent = lyrics;
    }