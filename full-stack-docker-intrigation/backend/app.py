from flask import Flask

app = Flask(__name__)

@app.route('/')
def hello_world():
    
    return 'Hello naman this  is  devops learning project backed running'

if __name__ == '__main__':

      app.run(port=8000 , debug=True)