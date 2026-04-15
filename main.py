'''coderadi &bull; Main file for the Project.'''

# ? IMPORTING LIBRARIES
from flask import Flask, render_template
from flask_socketio import SocketIO, emit
import pyautogui as pg

# ! CONSTANT DEFINITION
BASIC_DURATION = 1

# ! INITIALIZING SERVER
server = Flask(__name__)
socket = SocketIO(server)

# & BASE ROUTE TO OPEN THE CONTROLLER
@server.route('/')
def controller():
    return render_template('controller.html')

# | SOCKET LISTENER TO SCROLL THE SCREEN
@socket.on("scroll")
def scrollHorizontal(json):
    pass

# | SOCKET LISTENER TO MOVE THE MOUSE
@socket.on("mouseMove")
def moveMouse(json):
    x = json.get('x')
    y = json.get('y')
    pg.moveRel(xOffset=x, yOffset=y)

# ! RUN ON DEV SERVER
if (__name__ == "__main__"):
    socket.run(server, host="0.0.0.0", allow_unsafe_werkzeug=True)
