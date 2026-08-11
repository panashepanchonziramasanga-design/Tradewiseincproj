import MetaTrader5 as mt5
import pandas as pd
import mt5_bridge


def get_candles(symbol="XAUUSD", timeframe=mt5.TIMEFRAME_M1, count=10):
    rates = mt5.copy_rates_from_pos(symbol, timeframe, 0, count)
    if rates is None:
        print(f"Failed to get candles for {symbol}, error code =", mt5.last_error())
        return None
    return rates

    df = pd.DataFrame(rates)
    df['time'] = pd.to_datetime(df['time'], unit='s')
    return df
 


TIMEFRAMES = {
    "M1": mt5.TIMEFRAME_M1,
    "M5": mt5.TIMEFRAME_M5,
    "M15": mt5.TIMEFRAME_M15,
    "M30": mt5.TIMEFRAME_M30,
    "H1": mt5.TIMEFRAME_H1,
    "H4": mt5.TIMEFRAME_H4,
    "D1": mt5.TIMEFRAME_D1,
    "W1": mt5.TIMEFRAME_W1,
    "MN": mt5.TIMEFRAME_MN1,
}


if __name__ == "__main__":
    try:
        if mt5_bridge.connect():
            for name, tf in TIMEFRAMES.items():
                candles = get_candles(symbol="XAUUSD", timeframe=tf, count=3)
                if candles is not None:
                    print(f"--- {name} ---")
                    print(candles)
    finally:
        mt5_bridge.disconnect()
        