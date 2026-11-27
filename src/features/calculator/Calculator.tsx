import { useCalculator } from "./useCalculator";
import { useHistory } from "../history/useHistory";
import { usePreferences } from "../preferences/usePreferences";
import { translations } from "../../i18n/translations";
import { useState } from "react";

interface CalculatorButtonProps {
  label: string;
  ariaLabel?: string;
  className?: string;
  onClick: () => void;
}

function CalculatorButton({
  label,
  ariaLabel,
  className = "",
  onClick,
}: CalculatorButtonProps) {
  return (
    <button
      type="button"
      className={`calculator-button ${className}`}
      aria-label={ariaLabel ?? label}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export function Calculator() {
  const history = useHistory();
  const preferences = usePreferences();
  const labels = translations[preferences.language];
  const [copyStatus, setCopyStatus] = useState("");
  const calculator = useCalculator(history.add);

  const copyResult = async () => {
    if (!calculator.result) return;
    try {
      await navigator.clipboard.writeText(calculator.result);
      setCopyStatus(labels.copied);
    } catch {
      setCopyStatus(labels.copyFailed);
    }
  };

  return (
    <section className="calculator" aria-label="Calculator">
      <div className="preference-row">
        <label>
          {labels.theme}
          <select
            value={preferences.theme}
            onChange={(event) =>
              preferences.setTheme(event.target.value as "light" | "dark")
            }
          >
            <option value="light">{labels.light}</option>
            <option value="dark">{labels.dark}</option>
          </select>
        </label>
        <label>
          {labels.language}
          <select
            value={preferences.language}
            onChange={(event) =>
              preferences.setLanguage(event.target.value as "en" | "th")
            }
          >
            <option value="en">{labels.english}</option>
            <option value="th">{labels.thai}</option>
          </select>
        </label>
      </div>

      <header className="calculator-display" aria-live="polite">
        <div className="expression" data-testid="expression">
          {calculator.expression || "0"}
        </div>
        <output className="result" data-testid="result" aria-label="Result">
          {calculator.result || "\u00A0"}
        </output>
        <button
          type="button"
          className="copy-result"
          onClick={copyResult}
          disabled={!calculator.result}
        >
          {copyStatus || labels.copy}
        </button>
        {calculator.error && (
          <div className="calculator-error" role="alert">
            {calculator.error}
          </div>
        )}
      </header>

      <div className="memory-row" aria-label="Memory controls">
        <CalculatorButton label="MC" onClick={calculator.memoryClear} />
        <CalculatorButton label="MR" onClick={calculator.memoryRecall} />
        <CalculatorButton label="M+" onClick={calculator.memoryAdd} />
        <CalculatorButton label="M-" onClick={calculator.memorySubtract} />
        <CalculatorButton label="MS" onClick={calculator.memoryStore} />
        <span className="memory-indicator" aria-label="Stored memory">
          {calculator.memoryValue !== 0 ? "M" : ""}
        </span>
      </div>

      <div className="calculator-keypad">
        <CalculatorButton
          label="CE"
          className="utility"
          onClick={calculator.clearEntry}
        />
        <CalculatorButton
          label="C"
          className="utility"
          onClick={calculator.clearAll}
        />
        <CalculatorButton
          label="⌫"
          ariaLabel="Backspace"
          className="utility"
          onClick={calculator.backspace}
        />
        <CalculatorButton
          label="/"
          className="operator"
          onClick={() => calculator.insertOperator("/")}
        />

        <CalculatorButton
          label="sqrt"
          ariaLabel="Square root"
          onClick={() => calculator.append("sqrt(")}
        />
        <CalculatorButton
          label="x²"
          ariaLabel="Square"
          onClick={() => calculator.append("^2")}
        />
        <CalculatorButton
          label="mod"
          onClick={() => calculator.insertOperator("mod")}
        />
        <CalculatorButton
          label="*"
          ariaLabel="Multiply"
          className="operator"
          onClick={() => calculator.insertOperator("*")}
        />

        <CalculatorButton label="7" onClick={() => calculator.append("7")} />
        <CalculatorButton label="8" onClick={() => calculator.append("8")} />
        <CalculatorButton label="9" onClick={() => calculator.append("9")} />
        <CalculatorButton
          label="-"
          className="operator"
          onClick={() => calculator.insertOperator("-")}
        />

        <CalculatorButton label="4" onClick={() => calculator.append("4")} />
        <CalculatorButton label="5" onClick={() => calculator.append("5")} />
        <CalculatorButton label="6" onClick={() => calculator.append("6")} />
        <CalculatorButton
          label="+"
          className="operator"
          onClick={() => calculator.insertOperator("+")}
        />

        <CalculatorButton label="1" onClick={() => calculator.append("1")} />
        <CalculatorButton label="2" onClick={() => calculator.append("2")} />
        <CalculatorButton label="3" onClick={() => calculator.append("3")} />
        <CalculatorButton
          label="±"
          ariaLabel="Toggle sign"
          onClick={calculator.toggleSign}
        />

        <CalculatorButton
          label="("
          ariaLabel="Open parenthesis"
          onClick={() => calculator.append("(")}
        />
        <CalculatorButton label="0" onClick={() => calculator.append("0")} />
        <CalculatorButton
          label="."
          ariaLabel="Decimal point"
          onClick={() => calculator.append(".")}
        />
        <CalculatorButton label="%" onClick={() => calculator.append("%")} />

        <CalculatorButton
          label="="
          ariaLabel="Equals"
          className="equals"
          onClick={calculator.evaluate}
        />
      </div>

      <aside className="history-panel" aria-label={labels.history}>
        <div className="history-header">
          <h2>{labels.history}</h2>
          <button
            type="button"
            disabled={history.records.length === 0}
            onClick={history.clear}
          >
            {labels.clearHistory}
          </button>
        </div>
        {history.records.length === 0 ? (
          <p className="history-empty">-</p>
        ) : (
          <ul className="history-list">
            {history.records.map((record) => (
              <li key={record.id}>
                <button
                  type="button"
                  className="history-record"
                  aria-label={`${labels.reuse}: ${record.expression}`}
                  onClick={() =>
                    calculator.replaceExpression(record.expression)
                  }
                >
                  <span>{record.expression}</span>
                  <strong>{record.result}</strong>
                </button>
                <button
                  type="button"
                  className="history-delete"
                  aria-label={labels.deleteRecord}
                  onClick={() => history.remove(record.id)}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </section>
  );
}
