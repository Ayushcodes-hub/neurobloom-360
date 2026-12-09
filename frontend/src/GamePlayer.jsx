import { useMemo, useState } from 'react'

const GAME_COPY = {
  ATT01: ['Focus Quest', 'Find the exact target and ignore the other pictures.'],
  ATT02: ['Target Finder', 'Search the picture choices for the object named in the clue.'],
  ATT03: ['Sound Detective', 'Use the spoken clue or read it, then choose the matching picture.'],
  ATT04: ['Spot the Difference', 'Look closely at the clue and choose the picture that changed.'],
  ATT05: ['Visual Search', 'Follow the visual clue and find the matching object.'],
  LAN01: ['Story Builder', 'Choose what should happen next in this little story.'],
  LAN02: ['Picture Naming', 'Choose the name that matches the picture.'],
  LAN03: ['Word Match', 'Match the word with the picture clue.'],
  LAN04: ['Rhyming Garden', 'Find the word that rhymes with the clue.'],
  LAN05: ['Conversation Cards', 'Pick a friendly response to the everyday situation.'],
  MEM01: ['Memory Garden', 'Remember the picture clue and find it among the choices.'],
  MEM02: ['Sequence Builder', 'Work out which item comes next in the sequence.'],
  MEM03: ['Picture Recall', 'Recall the detail described in the picture clue.'],
  MEM04: ['Object Detective', 'Find the object that was shown in the clue.'],
  MEM05: ['Story Recall', 'Remember the story detail and choose the answer.'],
  PAT01: ['Pattern Explorer', 'Find the item that continues the pattern.'],
  PAT02: ['Shape Logic', 'Choose the shape that follows the rule.'],
  PAT03: ['Sorting Safari', 'Choose the item that belongs in the named group.'],
  PAT04: ['Rule Switch', 'Notice the sorting rule and choose the item that fits.'],
  PAT05: ['Puzzle World', 'Choose the piece that completes the simple puzzle.'],
  PLN01: ['Daily Routine Builder', 'Choose the next helpful step in a daily routine.'],
  PLN02: ['Step-by-Step Chef', 'Put the safe pretend cooking steps in order.'],
  PLN03: ['Path Planner', 'Choose the next turn to reach the destination.'],
  PLN04: ['Order the Story', 'Choose what should happen before or after.'],
  PLN05: ['Mission Planner', 'Choose a sensible next step to finish the mission.'],
  VIS01: ['Shape Rotator', 'Imagine the shape turned and choose its match.'],
  VIS02: ['Block Builder', 'Choose the block that completes the model.'],
  VIS03: ['Maze Explorer', 'Choose the direction that moves toward the goal.'],
  VIS04: ['Spatial Match', 'Choose the picture with the matching position.'],
  VIS05: ['Tangram Trail', 'Choose the shape that fits the outline.']
}

const SETS = {
  ATT: [
    ['Find the red circle', ['🔺 Triangle', '🔵 Blue circle', '🔴 Red circle', '🟩 Green square'], 2],
    ['Find the yellow star', ['⭐ Yellow star', '🌙 Moon', '❤️ Heart', '🔷 Blue diamond'], 0],
    ['Which picture shows a small cat?', ['🐘 Elephant', '🐱 Small cat', '🦒 Giraffe', '🐳 Whale'], 1],
    ['Find the green leaf', ['🍎 Apple', '🌻 Flower', '🍃 Green leaf', '🍋 Lemon'], 2],
    ['Choose the striped ball', ['⚽ Plain ball', '🏀 Orange ball', '🎾 Green ball', '🏉 Striped ball'], 3],
    ['Find the blue square', ['🟦 Blue square', '🟥 Red square', '🔵 Blue circle', '🟨 Yellow square'], 0]
  ],
  LAN: [
    ['Which word names this? 🐶', ['Dog', 'Sun', 'Tree', 'Cup'], 0],
    ['Which word rhymes with cat?', ['Tree', 'Hat', 'Sun', 'Dog'], 1],
    ['A bird can…', ['Swim in a cup', 'Fly in the sky', 'Drive a bus', 'Wear shoes'], 1],
    ['Choose a friendly greeting.', ['Good morning!', 'Go away!', 'No talking!', 'Stop now!'], 0],
    ['What comes after “Once upon a time…”?', ['The end', 'A story begins', 'Good night', 'A recipe'], 1],
    ['Which word matches 🍎?', ['Apple', 'Cloud', 'Shoe', 'Book'], 0]
  ],
  MEM: [
    ['Remember this clue: 🌻 🌻 🌻. Which flower did you see?', ['🌷 Tulip', '🌻 Sunflower', '🌹 Rose', '🌼 Daisy'], 1],
    ['The little bear had a blue hat. What colour was it?', ['Red', 'Green', 'Blue', 'Yellow'], 2],
    ['Remember: 🐟 🍎 ⭐. Which one was in the group?', ['🚗 Car', '🐟 Fish', '🌙 Moon', '🎈 Balloon'], 1],
    ['The story had two rabbits and one fox. How many rabbits?', ['One', 'Two', 'Three', 'Four'], 1],
    ['Which shape did you see: circle, square, circle, …?', ['Circle', 'Square', 'Triangle', 'Star'], 1],
    ['A yellow kite flew over the park. What colour was the kite?', ['Purple', 'Blue', 'Yellow', 'Pink'], 2]
  ],
  PAT: [
    ['What comes next? 🔴 🔵 🔴 🔵 …', ['🔴 Red', '🟢 Green', '⭐ Star', '🟡 Yellow'], 0],
    ['Complete the pattern: ⭐ ⭐ 🌙 ⭐ ⭐ …', ['🌙 Moon', '❤️ Heart', '☀️ Sun', '⭐ Star'], 0],
    ['Which one is different?', ['🍎 Apple', '🍌 Banana', '🥕 Carrot', '🍇 Grapes'], 2],
    ['Which shape has three sides?', ['Circle', 'Square', 'Triangle', 'Oval'], 2],
    ['Big, small, big, small… what comes next?', ['Small', 'Big', 'Tiny', 'Round'], 1],
    ['Which item belongs with the animals?', ['🐶 Dog', '🚲 Bicycle', '📘 Book', '🥄 Spoon'], 0]
  ],
  PLN: [
    ['What should you do before putting on shoes?', ['Put on socks', 'Go to sleep', 'Eat dinner', 'Brush your hair'], 0],
    ['What is a sensible first step before a pretend picnic?', ['Pack a blanket', 'Wash the dishes after', 'Go home', 'Turn off the lights'], 0],
    ['To reach the park gate, the path says go forward then turn left. What is the first move?', ['Turn right', 'Go forward', 'Go backward', 'Stop forever'], 1],
    ['What comes first in a morning routine?', ['Go to bed', 'Wake up', 'Eat dinner', 'Put on pyjamas'], 1],
    ['You want to draw a picture. What do you need first?', ['Paper and crayons', 'A frying pan', 'A pillow', 'A toothbrush'], 0],
    ['After washing your hands, what can you do?', ['Dry them', 'Paint the wall', 'Put on shoes first', 'Go swimming'], 0]
  ],
  VIS: [
    ['Which shape is the same after a turn? 🔺', ['🔺 Triangle', '🟦 Square', '⚪ Circle', '⭐ Star'], 0],
    ['Which block completes a row? 🟥 🟥 ⬜', ['🟦 Blue', '🟥 Red', '🟩 Green', '🟨 Yellow'], 1],
    ['The arrow points up ⬆️. Which points down?', ['⬅️', '➡️', '⬇️', '⬆️'], 2],
    ['Which picture is on the right?', ['🐻 Bear', '🐸 Frog', '🐰 Rabbit', '🐼 Panda'], 1],
    ['Which two shapes fit together to make a square?', ['Two triangles', 'Two circles', 'Two stars', 'Two ovals'], 0],
    ['Which object is taller?', ['🖍️ Crayon', '🌳 Tree', '🧸 Teddy', '🍄 Mushroom'], 1]
  ]
}

function makeRounds(code, difficulty) {
  const group = code.slice(0, 3)
  const source = SETS[group] || SETS.ATT
  const offset = Math.max(0, Number.parseInt(code.slice(-2), 10) - 1) % source.length
  const count = difficulty === 'advanced' || difficulty === 'hard' ? 6 : 5
  return Array.from({ length: count }, (_, index) => {
    const item = source[(offset + index) % source.length]
    return { prompt: item[0], options: item[1], answer: item[2] }
  })
}

export default function GamePlayer({ client, assignment, game, childId, onExit }) {
  const [sessionId, setSessionId] = useState('')
  const [roundIndex, setRoundIndex] = useState(0)
  const [correct, setCorrect] = useState(0)
  const [attempts, setAttempts] = useState(0)
  const [hints, setHints] = useState(0)
  const [choice, setChoice] = useState(null)
  const [feedback, setFeedback] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [finished, setFinished] = useState(false)
  const [startedAt, setStartedAt] = useState(null)

  const rounds = useMemo(() => makeRounds(game.game_code, assignment.difficulty), [game.game_code, assignment.difficulty])
  const current = rounds[roundIndex]
  const copy = GAME_COPY[game.game_code] || [game.name, game.instructions]

  async function begin() {
    setBusy(true)
    setError('')
    try {
      if (!childId) throw new Error('Please select a child profile before starting this activity.')
      const { data, error: rpcError } = await client.rpc('start_child_game_session', {
        target_assignment: assignment.id,
        target_child: childId
      })
      if (rpcError) throw rpcError
      setSessionId(data)
      setStartedAt(Date.now())
    } catch (err) {
      setError(err.message || 'Could not start this activity. Please ask your parent to check the release.')
    } finally {
      setBusy(false)
    }
  }

  async function finish(status = 'completed') {
    if (!sessionId) return
    setBusy(true)
    setError('')
    try {
      const duration = Math.max(1, Math.round((Date.now() - startedAt) / 1000))
      const { data, error: rpcError } = await client.rpc('finish_child_game_session', {
        target_session: sessionId,
        target_child: childId,
        final_attempts: attempts,
        final_correct_responses: correct,
        final_hints_used: hints,
        final_duration_seconds: duration,
        final_status: status
      })
      if (rpcError) throw rpcError
      if (!data) throw new Error('This session could not be saved. Please ask your parent to check the activity access.')
      setFinished(true)
    } catch (err) {
      setError(err.message || 'Your progress could not be saved. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  function answer(index) {
    if (choice !== null || busy) return
    setChoice(index)
    setAttempts(value => value + 1)
    if (index === current.answer) {
      setCorrect(value => value + 1)
      setFeedback('That’s right! Great noticing! 🌟')
    } else {
      setFeedback('Nice try. You can learn from every try!')
    }
  }

  function next() {
    if (roundIndex + 1 >= rounds.length) {
      finish('completed')
      return
    }
    setRoundIndex(value => value + 1)
    setChoice(null)
    setFeedback('')
  }

  async function leave() {
    if (sessionId && !finished) await finish('abandoned')
    onExit()
  }

  return (
    <section className="game-player" aria-label={`${game.name} game`}>
      <div className="game-player-top">
        <button type="button" className="game-back" onClick={leave} disabled={busy}>← Back to activities</button>
        <span className="game-player-tag">{game.skill_category} · {assignment.difficulty || 'beginner'}</span>
      </div>
      <div className="game-player-card">
        {!sessionId && !finished ? (
          <>
            <div className="game-player-mascot">🎮</div>
            <p className="game-player-kicker">YOUR NEXT ADVENTURE</p>
            <h2>{game.name}</h2>
            <p>{copy[1] || game.description}</p>
            <p className="game-player-instructions">{assignment.instructions || game.instructions}</p>
            {error && <p className="game-player-error" role="alert">{error}</p>}
            <button className="game-start" type="button" onClick={begin} disabled={busy}>{busy ? 'Getting ready…' : 'Let’s play!'}</button>
          </>
        ) : finished ? (
          <>
            <div className="game-player-mascot">🏆</div>
            <p className="game-player-kicker">ADVENTURE COMPLETE</p>
            <h2>You did it!</h2>
            <p>You got {correct} out of {rounds.length} questions right. Every try helps you learn.</p>
            <button className="game-start" type="button" onClick={onExit}>Back to my activities</button>
          </>
        ) : (
          <>
            <div className="game-progress-row"><span>Challenge {roundIndex + 1} of {rounds.length}</span><span>{correct} stars ⭐</span></div>
            <div className="game-progress"><span style={{ width: `${((roundIndex + 1) / rounds.length) * 100}%` }} /></div>
            <p className="game-player-kicker">{copy[0]}</p>
            <h2>{current.prompt}</h2>
            {game.game_code === 'ATT03' && typeof window !== 'undefined' && 'speechSynthesis' in window && (
              <button type="button" className="game-hint" onClick={() => { const utterance = new SpeechSynthesisUtterance(current.prompt); window.speechSynthesis.cancel(); window.speechSynthesis.speak(utterance) }}>🔊 Read clue aloud</button>
            )}
            <div className="game-options">
              {current.options.map((option, index) => (
                <button
                  key={`${roundIndex}-${index}`}
                  type="button"
                  className={`game-option ${choice === index ? (index === current.answer ? 'correct' : 'incorrect') : ''}`}
                  onClick={() => answer(index)}
                  disabled={choice !== null || busy}
                >{option}</button>
              ))}
            </div>
            {feedback && <p className="game-feedback" aria-live="polite">{feedback}</p>}
            {error && <p className="game-player-error" role="alert">{error}</p>}
            <div className="game-actions">
              <button type="button" className="game-hint" onClick={() => { setHints(value => value + 1); setFeedback(`Hint: ${game.safety_notes ? 'Take your time and look carefully.' : 'Take your time and look carefully.'}`) }} disabled={busy}>Need a hint?</button>
              <button type="button" className="game-start" onClick={next} disabled={choice === null || busy}>{roundIndex + 1 === rounds.length ? 'Finish adventure' : 'Next challenge'}</button>
            </div>
          </>
        )}
      </div>
      <p className="game-player-note">Take your time. You can pause whenever you need. This is a learning activity, not a test.</p>
    </section>
  )
}
