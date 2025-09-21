import * as React from 'react';
import './index.css';

export function App() {
  const [text, setText] = React.useState(
    'I Am Fear Incarnate. I Am The Terror Of Gotham. I Am The Scarecrow!'
  );
  const [highlightedWordIndex, setHighlightedWordIndex] = React.useState(-1);
  const [isReading, setIsReading] = React.useState(false);
  const words = text.split(' ');

  React.useEffect(() => {
    let interval: any | null = null;
    if (isReading) {
      interval = setInterval(() => {
        setHighlightedWordIndex((prevIndex) => {
          if (prevIndex >= words.length - 1) {
            setIsReading(false);
            return -1;
          }
          return prevIndex + 1;
        });
      }, 200);
    } else if (!isReading && highlightedWordIndex !== -1) {
      clearInterval(interval as any);
    }
    return () => clearInterval(interval as any);
  }, [isReading, words.length]);

  const handleToggleReading = () => {
    setIsReading(!isReading);
  };

  const handleReset = () => {
    setIsReading(false);
    setHighlightedWordIndex(-1);
  };

  return (
    <>
      <div className="container">
        <h1>Text Highlighter</h1>
        <p>
          {words.map((word, index) => (
            <span
              key={index}
              className={index === highlightedWordIndex ? 'highlight' : ''}
            >
              {word}{' '}
            </span>
          ))}
        </p>
        <div className="controls">
          <button onClick={handleToggleReading}>
            {isReading ? 'Pause' : 'Start Reading'}
          </button>
          <button onClick={handleReset} disabled={isReading}>
            Reset
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
