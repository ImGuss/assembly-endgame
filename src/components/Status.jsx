import clsx from "clsx"

function Status(props) {
  const { status } = props
  const classes = {
    "game-status": "game-status",
    won: status.isWon,
    lost: status.isLost,
    wrong: !status.isWon && !status.isLost && status.wrongGuessMessage,
    "no-guesses":
      status.isWon &&
      status.isLost &&
      status.wrongGuessMessage === null
  }
  return (
    <section aria-live="polite" role="status" className={clsx(classes)}>
      {status.isWon && <p className="win-lose">You Win!</p>}
      {status.isLost && <p className="win-lose">Game Over!</p> }
      {status.wrongGuessMessage && !status.isWon && !status.isLost &&
        <p>{status.wrongGuessMessage}</p>
      }
      {status.isWon && <p>Well done! 🎉</p>}
      {status.isLost && <p>You lose! Better start learning Assembly 😭</p>}
    </section>
  )
}

export default Status