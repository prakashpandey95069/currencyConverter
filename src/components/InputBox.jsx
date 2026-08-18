import { useId } from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
  className = "",
}) {
  const amountInputId = useId();

  const getCurrencyName = (currency) => {
    try {
      return new Intl.DisplayNames(["en"], {
        type: "currency",
      }).of(currency.toUpperCase());
    } catch {
      return currency.toUpperCase();
    }
  };

  const getCurrencySymbol = (currency) => {
    try {
      return new Intl.NumberFormat("en", {
        style: "currency",
        currency: currency.toUpperCase(),
        currencyDisplay: "narrowSymbol",
      })
        .formatToParts(0)
        .find((part) => part.type === "currency")?.value;
    } catch {
      return currency.toUpperCase();
    }
  };

  return (
    <div
      className={`bg-white border border-gray-200 rounded-2xl p-4
            shadow-sm hover:shadow-md transition-all duration-200
            focus-within:border-blue-500 focus-within:ring-4
            focus-within:ring-blue-500/10 ${className}`}
    >
      <div className="flex items-center justify-between gap-4">
        {/* Amount Section */}
        <div className="flex-1 min-w-0">
          <label
            htmlFor={amountInputId}
            className="block text-xs font-semibold uppercase
                        tracking-wider text-gray-400 mb-2"
          >
            {label}
          </label>

          <div className="flex items-center min-w-0">
            <span className="text-2xl font-semibold text-gray-300 mr-2 shrink-0">
              {getCurrencySymbol(selectCurrency)}
            </span>

            <input
              id={amountInputId}
              type="number"
              value={amount}
              onChange={(e) => onAmountChange && onAmountChange(e.target.value)}
              placeholder="0.00"
              disabled={amountDisable}
              className="w-full min-w-0 bg-transparent outline-none
                            text-2xl font-bold text-gray-800
                            placeholder:text-gray-300
                            disabled:cursor-not-allowed
                            disabled:text-gray-400"
            />
          </div>
        </div>

        <div className="w-[120px] shrink-0">
          <p
            className="text-xs font-semibold uppercase
                    tracking-wider text-gray-400 mb-2"
          >
            Currency
          </p>

          <div className="relative">
            <select
              value={selectCurrency}
              onChange={(e) =>
                onCurrencyChange && onCurrencyChange(e.target.value)
              }
              disabled={currencyDisable}
              className="w-full appearance-none
                            bg-gray-100 hover:bg-gray-200
                            border border-gray-200
                            rounded-xl px-4 py-3 pr-9
                            font-semibold text-gray-700
                            cursor-pointer outline-none
                            transition-all duration-200
                            focus:ring-2 focus:ring-blue-500/20
                            disabled:cursor-not-allowed
                            disabled:opacity-60"
            >
              {currencyOptions.map((currency) => (
                <option key={currency} value={currency}>
                  {currency.toUpperCase()}
                </option>
              ))}
            </select>

            <span
              className="pointer-events-none absolute
                            right-3 top-1/2 -translate-y-1/2
                            text-gray-400"
            >
              ▼
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InputBox;
