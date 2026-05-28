import pyodbc

def get_connection():
    conn = pyodbc.connect(
        "DRIVER={MariaDB ODBC 3.2 Driver};"
        "SERVER=db-server;"
        "PORT=3306;"
        "DATABASE=sistema_municipal;"
        "UID=root;"
        "PWD=rootpassword;"
    )
    return conn