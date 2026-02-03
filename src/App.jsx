import { use, useState } from 'react'
import clsx from 'clsx'
import { useWindowSize } from 'react-use'
import './App.css'

import { languages } from './languages'
import { getFarewellText, getNewWord } from './utils'
import { words } from './words'

import Confetti from 'react-confetti'
import Status from './components/Status'

function App() {
  const [count, setCount] = useState(0)
  const { width, height } = useWindowSize()

  // static values
  const letters = "abcdefghijklmnopqrstuvwxyz"
  
  // state values
  // const [allLanguages, setAllLanguages] = useState(languages)
  const [currentWord, setCurrentWord] = useState(() => getNewWord())
  const [guessedLetters, setGuessedLetters] = useState([])
  
  // derived values
  const wrongGuessCount = guessedLetters.filter(letter => !currentWord.includes(letter)).length
  
  const status = {
    isWon: (currentWord.split("").every(letter => guessedLetters.includes(letter))),
    isLost: wrongGuessCount >= languages.length - 1,
    wrongGuessMessage: wrongGuessCount > 0 ? getFarewellMessage(languages[wrongGuessCount - 1].name) : null
  }

  // elements
  const languageElements = languages.map((language, i) => (
    <div key={language.name} className="language-chip">
      <span
        style={{
          backgroundColor: language.backgroundColor,
          color: language.color
        }}
      >
        {language.name}
      </span>
      {i < wrongGuessCount ?
        <span className="dead">
          💀
        </span> : null
      }
    </div>
  ))

  const wordElements = currentWord.split("").map((letter, i) => {
    if (status.isLost) {
      return (
        <span
          className={guessedLetters.includes(letter) ? "" : "wrong-letter"}
          key={i}
        >
          {letter.toUpperCase()}
        </span>
      )
    } else {
      return (
        <span key={i}>
          {guessedLetters.includes(letter) ? letter.toUpperCase() : ""}
        </span>
      )
    }
  })

  const keyboardElements = letters.split("").map(letter => {
    const isGuessed = guessedLetters.includes(letter) ? "" : "not-guessed"
    const isCorrect = currentWord.includes(letter) ? "correct" : "incorrect"
    return (
      <button
        key={letter}
        className={clsx(isGuessed, isCorrect)}
        disabled={status.isWon || status.isLost}
        aria-label={`Letter ${letter}`}
        aria-disabled={guessedLetters.includes(letter)}
        onClick={() => guessLetter(letter)}
      >
        {letter.toUpperCase()}
      </button>
    )
  })


  function guessLetter(chosenLetter) {
    setGuessedLetters(prevLetters => (
      prevLetters.includes(chosenLetter) ? prevLetters : [...prevLetters, chosenLetter]
    ))
  }

  function newGame() {
    setCurrentWord(getNewWord())
    setGuessedLetters([])
  }

  function getFarewellMessage(language) {
    if (!currentWord.includes(guessedLetters.at(-1))) {
      return getFarewellText(language)
    }
  }

  return (
    <>
    {status.isWon && <Confetti
      width={width}
      height={height}
      recycle={false}
      numberOfPieces={1000}
    />}
    <div>
    </div>
      <div className="game-container">
        <header>
          <h2 className="title">Assembly: Endgame</h2>
          <p className="rules">
            Guess the word in under 8 attempts to keep the programming world safe from Assembly!
          </p>
        </header>
        <Status
          status={status}
        />
        <section className="languages">
          {languageElements}
        </section>
        <section className="answer">
          {wordElements}
        </section>
        {/* Visually hidden aria-live region for status updates */}
        <section className="sr-only" aria-live="polite" role="status">
          <p>
            Current word: {currentWord
              .split("")
              .map(letter => guessedLetters.includes(letter) ? letter + "." : "blank.").join(" ")
            }
          </p>
          {guessedLetters.length > 0 &&
            <p>
              {currentWord.includes(guessedLetters.at(-1)) ?
                `Correct! The letter ${guessedLetters.at(-1)} is in the word!` :
                `Incorrect. The letter ${guessedLetters.at(-1)} is not in the word.`  
              }
              You have {languages.length - wrongGuessCount - 1} attempts left
            </p>
          }
        </section>
        <section className="keyboard">
          {keyboardElements}
        </section>
        {status.isLost || status.isWon ?
          <button onClick={newGame} className="new-game">
            New Game
          </button> : null
        }
      </div>
    </>
  )
}

export default App

// <App /> will probably use flexbox for this since all elements are vertical
//    title
//    rules
// 
//    <Message/> shows when a language gets eliminated and when the game is won or lost or maybe even if a clicked/typed letter has already been guessed
// 
//    <ProgrammingLanguages /> Shows the programming languages, if the language is removed, it will show a skull on top of the language.
//
//    <GuessedWord /> Will show letters when letter buttons are clicked if they're in the word, might iterate on the word and create a span or div for reach letter with conditional rendering on it, e.g. {letterGuessed ? letter : ""} or something
//
//     <LetterButtons /> A-Z, Will show correctly and incorrectly guessed letters, will probably use grid for these
// 
//    New Game button show a new game button when the game is over (game won or lost)
// 
// /<App />


// probably need to save a list of possible words in state and choose a word from that list. or might need to call an api for the word list and set one of those words to state

// might need to save guessed letters to state or remove guessed letters from list of letters in state

// need to know if the game is over

// will probably need to set up an array of the alphabet and iterate on that to create buttons for each letter

// optionally might want to allow the user to type on the keyboard to guess instead of just clicking
