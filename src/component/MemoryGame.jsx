import { use, useEffect, useState } from "react";
function MemoryGame() {
  const [gridSize, setGridSize] = useState(4);
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [solved, setSolved] = useState([]);
  const [disabled, setDisabled] = useState(false);
  const [won, setWon] = useState(false);

  const handleGridSizeChange = (e) => {
    const size = parseInt(e.target.value);
    if (size >= 2 && size <= 15) return setGridSize(size); //doubt
  };

  const initialGame = () => {
    // how many cards
    const totalCards = gridSize * gridSize; //if gride size=4 then, 4*4 = 16
    const pairCount = Math.floor(totalCards / 2); //Math.floor() it takes lowest decimal value
    const numbers = [...Array(pairCount).keys()].map((n) => n + 1); //Array(pc) this will create an empty array of numbers size ie 8 // keys starts from zero till needed(as pairCount), it will provide us numbers starting from 0 to 7, but we need 1 to 8 therefore we added .map() it will give us that.
    const shuffledCards = [...numbers, ...numbers]
      .sort(() => Math.random() - 0.5)
      .slice(0, totalCards) // we want our random numbers starting from 0 till totalCards.
      .map((number, index) => ({ id: index, number })); // doubt
    setCards(shuffledCards);
    setFlipped([]);
    setSolved([]);
    setWon(false);
  };
  useEffect(() => {
    // if something changes , run some code, in this if the gridSize changes run initialGame()
    initialGame();
  }, [gridSize]); // whenever the grid size changes, it will call initialGame() that will shuffle the cards and start a brand new game

  const checkMatch = (secondId) => {
    const [fisrtId] = flipped;
    if (cards[fisrtId].number === cards[secondId].number) {
      setSolved([...solved, fisrtId, secondId]);
      setFlipped([]);
      setDisabled(false);
    } else {
      setTimeout(() => {
        setFlipped([]);
        setDisabled(false);
      }, 1000);
    }
  };

  const handleClick = (id) => {
    // if the board is disabled or someone has won the match then simply return
    if (disabled || won) return;

    // if the card is empty then store the number with the id
    if (flipped.length === 0) {
      setFlipped([id]); // stored.
      return;
    }
    if (flipped.length === 1) {
      setDisabled(true);
      if (id !== flipped[0]) {
        setFlipped([...flipped, id]);
        //check match logic
        checkMatch(id);
      } else {
        setFlipped([]);
        setDisabled(false);
      }
    }
  };
  const isFlipped = (id) => {
    return flipped.includes(id) || solved.includes(id);
  };
  const isSolved = (id) => {
    return  solved.includes(id);
  };

  useEffect(()=>{
    if(solved.length === cards.length && cards.length > 0){
      setWon(true)
    }

  },[solved ,cards])

  return (
    <>
      <div className="flex flex-col items-center justify-center p-4 bg-grey-100 ">
        <h1 className="text-3xl font-bold mb-6">Think-Pair</h1>

        {/* input */}
        <div className="mb-4">
          <label className="mr-2" htmlFor="grideSize">
            Grid Size: (max:10){" "}
          </label>
          <input
            className=" border-2 border-gray-300 rounded-md px-2 py-1"
            type="number"
            id="grideSize"
            min="2"
            max="20"
            value={gridSize}
            onChange={handleGridSizeChange}
          />
        </div>

        {/* Game Board */}
        <div
          className={`grid gap-2 mb-4 w-96 `}
          style={{
            gridTemplateColumns: `repeat(${gridSize},minmax(0,1fr))`,
            width: `min(100% ,${gridSize * 5.5}rem)`,
          }}
        >
          {cards.map((cards) => {
            return (
              <div
                onClick={() => {
                  handleClick(cards.id);
                }}
                key={cards.id}
                className={`aspect-square flex items-center justify-center  text-xl font-bold cursor-pointer  transition-all duration-75 
                  ${
                    isFlipped(cards.id)
                      ? isSolved(cards.id)
                        ? "bg-green-500 text-white"
                        : "bg-blue-500"
                      : "bg-gray-300 text-gray-500 "
                  }
                  `}
              >
                {isFlipped(cards.id) ? cards.number : "?"}
              </div>
            );
          })}
        </div>

        {/* Result */}
        {won && <div className="result text-5xl font-bold animate-bounce text-green-500 m-7">You Won!</div>}

        {/* Reset/Play again btn */}
        <div className="button">
          <button className={` mt-4 px-4 py-2 text-white rounded cursor-pointer font-bold  ${
          won? "bg-green-500" : "bg-gray-500 text-gray-500"
          }`}
          onClick={initialGame}
          >
            {won? "Play again" : "Reset the game"}
          </button>
        </div>
      </div>
    </>
  );
}

export default MemoryGame;
