import MetaTrader5 as mt5

def connect():
    if not mt5.initialize():
        print("initialize() failed, error code =", mt5.last_error())
        return False
    print("MT5 initialized successfully")
    return True

def show_account_info():
    account_info = mt5.account_info()
    if account_info is None:
        print("Failed to get account info, error code =", mt5.last_error())
        return
    print("Login:", account_info.login)
    print("Server:", account_info.server)
    print("Balance:", account_info.balance)
    print("Currency:", account_info.currency)

    return True

def select_symbol(symbol="XAUUSD"):
    if not mt5.symbol_select(symbol, True):
        print(f"Failed to select {symbol}, error code =", mt5.last_error())
        return False
    print(f"{symbol} selected successfully")
    return True

def get_live_price(symbol="XAUUSD"):
    tick = mt5.symbol_info_tick(symbol)
    if tick is None:
        print(f"Failed to get tick for {symbol}, error code =", mt5.last_error())
        return None
    print(f"{symbol} bid: {tick.bid}  ask: {tick.ask}")
    return tick

def disconnect():
    mt5.shutdown()
    print("MT5 disconnected")

if __name__ == "__main__":
    try:
        if connect():
            show_account_info()
            if select_symbol("XAUUSD"):
                get_live_price("XAUUSD")
    finally:
        disconnect()
        

